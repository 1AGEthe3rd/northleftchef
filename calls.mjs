export const calls = {
  rain: { title:'Rain Check', client:'Portland coffee cart', color:'#1bfd9c', ink:'#051c1b',
    seconds:15, bpm:'76–86', budget:250,
    brief:'Score a rainy morning coffee reel. Start with a warm chord, leave room for the espresso hiss and land the last note on the cup reveal.' },
  night: { title:'Last Round', client:'Boxing gym', color:'#ff62d9', ink:'#1c082d',
    seconds:30, bpm:'94–106', budget:500,
    brief:'Build an instrumental for a training reel. Open with a sharp hit, drop the drums halfway for a spoken line and bring them back for the final combination.' }
};

export function drawPoster(canvas,id,entry=calls[id]){
  const {title,color,ink,seconds,bpm}=entry;
  canvas.width=600;
  canvas.height=800;
  const g=canvas.getContext('2d');
  g.fillStyle=color;
  g.fillRect(0,0,600,800);
  g.fillStyle=ink;
  function line(text,size,y){
    g.font='bold '+size+'px sans-serif';
    g.fillText(text,36,y,528);
  }
  line('NLC   /   MUSIC CALL     •     DEMO',28,60);
  line(title.toUpperCase(),86,157);
  g.fillRect(36,190,528,460);
  g.strokeStyle=color;
  g.lineWidth=6;
  const motif=entry.motif||'vinyl';
  if(motif==='vinyl')for(let i=0;i<18;i++){
    g.beginPath();
    g.arc(300,420,20+i*11,0,Math.PI*2);
    g.stroke();
  }
  g.fillStyle=color;
  if(motif==='orbit'){
    g.strokeStyle=color;
    for(let i=0;i<8;i++){g.beginPath();g.ellipse(300,420,240,70,i*Math.PI/8,0,Math.PI*2);g.stroke()}
  }
  if(motif==='grid'){
    g.strokeStyle=color;
    for(let i=0;i<9;i++){g.beginPath();g.moveTo(36+i*66,190);g.lineTo(564-i*66,650);g.stroke()}
    for(let i=0;i<8;i++)g.strokeRect(60+i*24,215+i*24,480-i*48,410-i*48);
  }
  if(motif==='vinyl'||motif==='wave')for(let i=0;i<24;i++){
    const h=18+Math.abs(Math.sin(i*1.6)*Math.cos(i*.34))*150;
    g.fillRect(48+i*21,420-h/2,11,h);
  }
  g.fillStyle=ink;
  line(seconds+' SEC    /    '+bpm+' BPM',40,712);
  line(entry.tagline||'OPEN BRIEF   ↗',28,765);
}

export function split(budget){
  const fee=Math.round(budget*20)/100;
  return 'Client $'+budget+' / Artist $'+(budget-fee).toFixed(2)+' / NLC $'+fee.toFixed(2)+' (20%)';
}

export function readCalls(){
  try{
    const drafts=JSON.parse(localStorage.getItem('nlc.briefs.v1')||'{}');
    return {...drafts,...calls};
  }catch{return {...calls}}
}

export function deskDB(){
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('nlc-auditions',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('tracks',{keyPath:'id'});
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
  });
}

export async function tracks(method,...args){
  const db=await deskDB();
  try{
    return await new Promise((resolve,reject)=>{
      const tx=db.transaction('tracks',method==='getAll'?'readonly':'readwrite');
      const request=tx.objectStore('tracks')[method](...args);
      tx.oncomplete=()=>resolve(request.result);
      tx.onabort=()=>reject(tx.error);
    });
  }finally{db.close()}
}
