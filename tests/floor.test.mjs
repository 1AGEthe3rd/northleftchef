import test from 'node:test';
import assert from 'node:assert/strict';
import {people,subtotal,milestones} from '../floor.mjs';
import {calls} from '../calls.mjs';
import {bins} from '../crate.mjs';
test('visitor destinations exist',()=>{
 for(const guest of people){
  assert.ok(calls[guest.call]);
  assert.ok(bins[guest.bin].length);
 }
});
test('only distinct pitches satisfy the third goal',()=>{
 const a={call:'rain'},b={call:'night'};
 assert.deepEqual(milestones([a,a],1).map(g=>g[1]),[false,true,false]);
 assert.ok(milestones([a,b],2).every(g=>g[1]));
});
test('demo bag totals',()=>{
 assert.equal(subtotal([0,0,0]),0);
 assert.equal(subtotal([1,2,1]),92);
});
