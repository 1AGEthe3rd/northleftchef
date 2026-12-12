import {readCalls,tracks,split} from '../calls.mjs';

export function pitchPlan(seconds,bpm,songBars,rate){
  if(!Number.isInteger(seconds)||seconds<5||seconds>300)throw Error('Choose a brief between 5 and 300 seconds.');
  if(songBars && songBars*240/bpm<seconds)throw Error('This song is too short. Add bars or switch to loop mode.');
  return {frames:seconds*rate,steps:Math.ceil(seconds*bpm/15)};
}

export function finishCut(buffer){
  const fade=Math.round(buffer.sampleRate*.08);
  let peak=0;
  for(let channel=0;channel<buffer.numberOfChannels;channel++){
    const data=buffer.getChannelData(channel);
    for(let i=0;i<fade;i++)data[data.length-1-i]*=i/fade;
    for(const value of data)peak=Math.max(peak,Math.abs(value));
  }
  if(!(peak>.00001))throw Error('This cut is silent. Check your patterns, levels and mutes.');
}

export function mountPitch(render,stop){
  const dialog=document.createElement('dialog');
  dialog.id='pitch';
  dialog.setAttribute('aria-label','Studio practice pitch');
  dialog.innerHTML=`
    <header><strong>STUDIO 007</strong><button id="dismiss">Close</button></header>
    <h2>Practice pitch</h2>
    <label>Music call<select id="choice"></select></label>
    <p id="direction"></p><small id="quote"></small>
    <p id="method"></p>
    <button id="bounce"></button>
    <form hidden>
      <audio controls></audio>
      <label>Artist<input required maxlength="48" name="artist" pattern=".*\\S.*"></label>
      <label>Track title<input required maxlength="70" name="song" pattern=".*\\S.*"></label>
      <button id="store">Save to portfolio</button>
    </form>
    <p role="status"></p>
    <footer>Saved in this browser only. No upload or payment. <a href="../desk.html#portfolio" target="_blank" rel="noopener">Open portfolio ↗</a></footer>`;
  document.body.append(dialog);
  const q=s=>dialog.querySelector(s);
  const choice=q('select'),audio=q('audio'),form=q('form'),bounce=q('#bounce'),message=q('[role=status]');
  const trigger=document.createElement('button');
  trigger.id='pitchButton';
  trigger.textContent='Pitch beat';
  document.getElementById('export').before(trigger);
  let calls,cut,busy=false;
  function clear(){
    audio.pause();
    if(audio.src)URL.revokeObjectURL(audio.src);
    audio.removeAttribute('src');
    audio.load();
    form.hidden=true;
    cut=null;
    message.textContent='';
  }
  function describe(){
    clear();
    const c=calls[choice.value];
    q('#direction').textContent=c.brief;
    q('#quote').textContent=split(c.budget);
    q('#method').textContent=render.mode()==='song'?'First '+c.seconds+' seconds of your song, including active recordings.':'Repeat the current pattern for '+c.seconds+' seconds. Switch to song mode to include recordings.';
    bounce.textContent='Render '+c.seconds+'s preview';
  }
  function lock(value){
    busy=value;
    choice.disabled=bounce.disabled=q('#dismiss').disabled=q('#store').disabled=value;
  }
  dialog.oncancel=e=>{if(busy)e.preventDefault()};
  q('#dismiss').onclick=()=>dialog.close();
  dialog.onclose=clear;
  trigger.onclick=()=>{
    if(!stop())return;
    const requested=choice.value||new URLSearchParams(location.search).get('call');
    calls=readCalls();
    choice.replaceChildren();
    for(const [id,c] of Object.entries(calls))choice.add(new Option(c.title+' · '+c.seconds+'s · '+c.bpm+' BPM',id));
    if(Object.hasOwn(calls,requested))choice.value=requested;
    describe();
    dialog.showModal();
  };
  choice.onchange=describe;
  bounce.onclick=async()=>{
    clear();
    lock(true);
    message.textContent='Rendering…';
    try{
      cut=await render.make(calls[choice.value].seconds);
      if(!cut)throw Error('Finish any recording, import or export first. Check browser audio support.');
      audio.src=URL.createObjectURL(cut);
      form.hidden=false;
      message.textContent='Preview ready.';
    }catch(error){message.textContent=error.message}
    finally{lock(false)}
  };
  form.onsubmit=async e=>{
    e.preventDefault();
    if(!cut||busy)return;
    lock(true);
    const c=calls[choice.value],data=new FormData(form);
    try{
      await tracks('put',{id:crypto.randomUUID(),call:choice.value,title:c.title,artist:data.get('artist').trim(),
        song:data.get('song').trim(),audio:cut,start:0,seconds:c.seconds,created:Date.now(),source:'studio007'});
      clear();
      message.textContent='Saved to your practice portfolio.';
    }catch{message.textContent='Unable to save. Check available browser storage.'}
    finally{lock(false)}
  };
}
