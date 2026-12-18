import test from 'node:test';
import assert from 'node:assert/strict';
import {labs, trace} from '../docs/models.mjs';

for (const [id,lab] of Object.entries(labs)) {
  for (const mode of Object.keys(lab.choices)) {
    test(id + ' / ' + mode, () => {
      const {events,result} = trace(id,mode);
      assert.deepEqual(trace(id,mode),{events,result});
      const final = events.at(-1).values;
      for (const {node,values} of events) {
        assert.ok(lab.labels[node] && values.length === 3);
        if (id === 'stream') assert.ok(values[2] <= 1);
        if (id === 'cloud') {
          assert.equal(values[0],1);
          if (values[2] === 'Ready') assert.equal(values[1],'Verified');
        }
        if (id === 'vision') assert.ok(values[0] === 'Empty' || Number.isInteger(values[0]));
      }
      if (id === 'stream') {
        assert.deepEqual(final,[mode === 'normal' ? 'Connected' : 'Offline', mode === 'lost' ? 2 : 1,1]);
      } else if (id === 'cloud') {
        assert.deepEqual(final,mode === 'missing' ? [1,'Pending','Waiting'] : [1,'Verified','Ready']);
        if (mode === 'mismatch') assert.equal(events.at(-2).values[1],'Pending');
      } else {
        assert.deepEqual(final,['Empty',{normal:0,slow:4,stalled:5}[mode],6]);
        assert.deepEqual(events.filter(e=>e.node===2).map(e=>e.values[2]),
          {normal:[1,2,3,4,5,6],slow:[3,6],stalled:[6]}[mode]);
      }
    });
  }
}
