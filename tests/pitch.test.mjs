import test from 'node:test';
import assert from 'node:assert/strict';
import {pitchPlan,finishCut} from '../studio-007/pitch.mjs';
test('pitch length uses sample frames, independent of tempo and bar boundaries',()=>{
  assert.deepEqual(pitchPlan(15,82,0,44100),{frames:661500,steps:82});
  assert.deepEqual(pitchPlan(30,95,16,44100),{frames:1323000,steps:190});
});
test('too-short songs and invalid duration are rejected',()=>{
  assert.throws(()=>pitchPlan(30,120,8,44100),/too short/);
  assert.throws(()=>pitchPlan(0,120,0,44100));
});
test('fade ends at zero on both channels and silent cuts are rejected',()=>{
  const channels=[new Float32Array(1000),new Float32Array(1000)];
  const buffer={numberOfChannels:2,sampleRate:1000,getChannelData:i=>channels[i]};
  assert.throws(()=>finishCut(buffer),/silent/);
  channels.forEach(c=>c.fill(.5));
  finishCut(buffer);
  channels.forEach(c=>{assert.equal(c[919],.5);assert.equal(c[999],0)});
});
