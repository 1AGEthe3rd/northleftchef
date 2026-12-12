import {collection} from './records/collection-001.mjs';
export const bins={cafe:collection.slice(0,2),studio:collection.slice(2)};
export function suggestedTempo(bpm,range){
  const [lo,hi=lo]=String(range).split(/[–-]/).map(Number);
  return Math.min(hi,Math.max(lo,bpm));
}

// Two bars of the editable score with lightweight synth voices.
export function audition(ctx,track,bpm){
  const step=15/bpm;
  const mix=ctx.createGain();
  mix.gain.value=.45;
  mix.connect(ctx.destination);
  const start=ctx.currentTime+.04;
  function tone(at,hz,length,level,type,drop){
    const osc=ctx.createOscillator(),env=ctx.createGain();
    osc.type=type;
    osc.frequency.setValueAtTime(hz,at);
    if(drop)osc.frequency.exponentialRampToValueAtTime(drop,at+length*.65);
    env.gain.setValueAtTime(0,at);
    env.gain.linearRampToValueAtTime(level,at+.005);
    env.gain.exponentialRampToValueAtTime(.0001,at+length);
    osc.connect(env).connect(mix);
    osc.start(at);
    osc.stop(at+length);
  }
  for(let i=0;i<32;i++){
    const j=i%16,at=start+i*step,n=track.melody[j];
    if(n>=0)tone(at,261.63*2**(track.octave-4+n/12),step*1.95,.32,'triangle');
    if(track.pattern[0][j])tone(at,145,.21,.65,'sine',42);
    if(track.pattern[1][j])tone(at,315,.11,.18,'triangle',135);
    if(track.pattern[2][j])tone(at,6100,.038,.036,'square',3000);
    if(track.pattern[3][j])tone(at,1240,.085,.055,'sawtooth',480);
  }
  return {ms:1000*(step*32+.3),stop:()=>mix.disconnect()};
}
