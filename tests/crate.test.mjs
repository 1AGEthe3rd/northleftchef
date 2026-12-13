import test from 'node:test';
import assert from 'node:assert/strict';
import {bins,suggestedTempo} from '../crate.mjs';
import {collection} from '../records/collection-001.mjs';
import {calls} from '../calls.mjs';

test('every groove is in one physical crate',()=>{
  assert.deepEqual([...bins.cafe,...bins.studio],collection);
});
test('tempo matching keeps an eligible groove and moves others to the nearest limit',()=>{
  assert.equal(suggestedTempo(82,calls.rain.bpm),82);
  assert.equal(suggestedTempo(90,calls.rain.bpm),86);
  assert.equal(suggestedTempo(90,calls.night.bpm),94);
  assert.equal(suggestedTempo(68,'103'),103);
});
