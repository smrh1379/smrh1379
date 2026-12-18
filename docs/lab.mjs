import {labs,trace} from './models.mjs';

const $ = selector => document.querySelector(selector);
const choices = $('#scenario');
const seek = $('#seek');
const play = $('#play');
const list = $('ol');
let id, lab, events, result, timer, cursor;

function pause() {
  clearInterval(timer);
  timer = null;
}

function paint() {
  const event = events[cursor-1];
  const done = cursor === events.length;
  if (done) pause();
  const previous = list.lastElementChild;
  while (list.children.length > cursor) list.lastElementChild.remove();
  while (list.children.length < cursor) {
    const li = document.createElement('li');
    li.textContent = events[list.children.length].message;
    list.append(li);
  }
  if (previous !== list.lastElementChild) list.scrollTop = list.scrollHeight;
  $('#count').textContent = cursor + ' / ' + events.length;
  $('#status').textContent = event ? event.message + (done ? ' ' + result : '') : 'Ready to run.';
  $('#caption').textContent = done ? 'Outcome' : 'Design rule';
  $('#result').textContent = done ? result : lab.rule;
  $('#step').disabled = done;
  seek.value = cursor;
  play.textContent = timer ? 'Pause' : done ? 'Replay' : cursor ? 'Continue' : 'Run simulation';
  for (const [index, item] of [...$('.metrics').children].entries()) {
    item.classList.toggle('active',event?.node === index);
    item.lastElementChild.textContent = event ? event.values[index] : '—';
  }
}
function reset() {
  pause();
  ({events,result} = trace(id,choices.value));
  seek.max = events.length;
  cursor = 0;
  paint();
}
function load() {
  id = location.hash.slice(1);
  if (!Object.hasOwn(labs,id)) id = 'stream';
  lab = labs[id];
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === '#' + id) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  document.documentElement.style.setProperty('--accent',lab.color);
  $('#project').textContent = lab.title;
  document.title = lab.title + ' · Systems Lab';
  $('h1').textContent = lab.question;
  $('img').src = id + '.svg';
  $('img').alt = lab.title + ' architecture diagram';
  choices.replaceChildren(...Object.entries(lab.choices).map(([key,label])=>new Option(label,key)));
  $('.metrics').replaceChildren(...lab.labels.map(label => {
    const item = document.createElement('div');
    const caption = document.createElement('span');
    caption.textContent = label;
    item.append(caption, document.createElement('strong'));
    return item;
  }));
  reset();
}
function advance() {
  cursor = Math.min(cursor+1,events.length);
  paint();
}
play.onclick = () => {
  if (timer) { pause(); paint(); return; }
  if (cursor === events.length) reset();
  timer = setInterval(advance,1200);
  advance();
};
$('#step').onclick = () => { pause(); advance(); };
$('#reset').onclick = reset;
seek.oninput = () => { pause(); cursor = Number(seek.value); paint(); };
choices.onchange = reset;
window.addEventListener('hashchange',load);
document.addEventListener('visibilitychange',()=>{if (document.hidden) { pause(); paint(); }});
load();
