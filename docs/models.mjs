// Small deterministic models of failure boundaries, with synthetic IDs and logical time.
function stream(fault, emit) {
  const wallet = new Set();
  const key = 'req-42';
  let attempts = 0;
  let client = 'Connected';
  const record = (node, text) => emit(node, text, [client, attempts, wallet.size]);
  record(1, 'The gateway accepts req-42 and assigns a stable settlement key.');
  record(0, 'The client receives the first streamed tokens.');
  if (fault !== 'normal') {
    client = 'Offline';
    record(0, 'The stream disconnects. The provider still has a usage record.');
  }
  record(1, 'The gateway records the usage receipt in a durable journal.');
  let pending = true;
  while (pending) {
    attempts++;
    const duplicate = wallet.has(key);
    wallet.add(key);
    record(2, duplicate ? 'The wallet recognizes req-42 and returns the existing receipt.' :
      'The wallet commits one debit under req-42.');
    if (fault === 'lost' && attempts === 1) {
      record(1, 'The acknowledgment is lost. The journal still shows a pending settlement.');
      record(1, 'A recovery worker replays the same key after restart.');
    } else pending = false;
  }
  record(1, 'The journal records the receipt and closes the settlement.');
  return attempts + (attempts === 1 ? ' attempt' : ' attempts') + ', one debit. The wallet deduplicates by request ID.';
}

function cloud(fault, emit) {
  const jobs = new Map();
  const id = 'job-17';
  let verified = false;
  let state = 'Queued';
  const record = (node, text) => emit(node, text, [jobs.size, verified ? 'Verified' : 'Pending', state]);
  function submit() {
    if (jobs.has(id)) return record(0, 'The retry reuses job-17. No second job is created.');
    jobs.set(id, 'running');
    record(0, 'The provisioner submits job-17 with an idempotency key.');
  }
  function callback(job, signed) {
    if (!signed || job !== id) return record(2, 'The callback belongs to another job. Verification fails.');
    verified = true;
    state = 'Ready';
    record(2, 'The signed callback matches job-17 and includes the access details.');
  }
  submit();
  state = 'Starting';
  record(1, 'The compute worker starts provisioning a workspace.');
  if (fault !== 'normal') submit();
  jobs.set(id, 'complete');
  record(1, 'The provider reports completion. The workspace still needs verified access details.');
  if (fault === 'missing') {
    state = 'Waiting';
    record(0, 'Reconciliation finds the completed job, but no signed callback.');
    return 'One job, no verified callback. The workspace stays unavailable until valid access details arrive.';
  }
  if (fault === 'mismatch') callback('job-16', true);
  callback(id, true);
  return 'One job, one verified workspace. A provider status alone cannot grant access.';
}

function vision(fault, emit) {
  const period = {normal: 1, slow: 3, stalled: 6}[fault];
  let pending = null, replaced = 0, displayed = 0;
  const record = (node, text) => emit(node, text, [pending ?? 'Empty', replaced, displayed || 'None']);
  for (let i = 1; i <= 6; i++) {
    record(0, 'Inference produces frame ' + i + '.');
    const previous = pending;
    pending = i;
    if (previous) replaced++;
    record(1, previous ? 'Frame ' + i + ' replaces waiting frame ' + previous + '.' :
      'Frame ' + i + ' enters the preview slot.');
    if (i % period === 0) {
      displayed = pending;
      pending = null;
      record(2, 'The publisher sends frame ' + displayed + ' to the live preview.');
    }
  }
  return 'Frame ' + displayed + ' is current. ' + replaced + ' stale previews were skipped. Only one frame ever waited in the queue.';
}

export const labs = {
  stream: {
    title: 'Hooshafarin Platform', question: 'Can a lost acknowledgment charge a customer twice?',
    choices: {lost:'Disconnect + lost acknowledgment', disconnect:'Client disconnect', normal:'Normal stream'},
    labels:['Client','Debit attempts','Charges'], color:'#f2c888', run:stream,
    rule:'A request may reach the wallet more than once. Each settlement key can produce only one debit.'
  },
  cloud: {
    title: 'Hoosh Cloud', question: 'When is a cloud workspace actually ready?',
    choices:{missing:'Missing callback', mismatch:'Wrong job, then valid callback', normal:'Verified callback'},
    labels:['Jobs','Callback','Workspace'], color:'#8fe0ca', run:cloud,
    rule:'Retrying an order must reuse its job. Access requires a verified callback for that exact job.'
  },
  vision: {
    title: 'Hoosh-Eye', question: 'What should a slow preview worker skip?',
    choices:{slow:'Publish every third frame', stalled:'Publish only after six frames', normal:'Publish every frame'},
    labels:['Waiting frame','Replaced','Displayed frame'], color:'#acbfff', run:vision,
    rule:'For a live preview, the newest frame wins. The waiting slot holds one frame per camera.'
  }
};

export function trace(id, mode) {
  const lab = labs[id];
  if (!lab || !Object.hasOwn(lab.choices, mode)) throw Error('Unknown experiment');
  const events = [];
  const result = lab.run(mode, (node,message,values) => events.push({node,message,values}));
  return {events,result};
}
