export const calls = {
  rain: { title:'Rain Check', client:'Portland coffee cart', color:'#aff5d3', ink:'#143846',
    seconds:15, bpm:'76–86', budget:250,
    brief:'Score a rainy morning coffee reel. Start with a warm chord, leave room for the espresso hiss and land the last note on the cup reveal.' },
  night: { title:'Last Round', client:'Boxing gym', color:'#ffaf70', ink:'#372041',
    seconds:30, bpm:'94–106', budget:500,
    brief:'Build an instrumental for a training reel. Open with a sharp hit, drop the drums halfway for a spoken line and bring them back for the final combination.' }
};

export function drawPoster(canvas,id){
  const {title,color,ink,seconds,bpm}=calls[id];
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
  for(let i=0;i<18;i++){
    g.beginPath();
    g.arc(300,420,20+i*11,0,Math.PI*2);
    g.stroke();
  }
  g.fillStyle=color;
  for(let i=0;i<24;i++){
    const h=18+Math.abs(Math.sin(i*1.6)*Math.cos(i*.34))*150;
    g.fillRect(48+i*21,420-h/2,11,h);
  }
  g.fillStyle=ink;
  line(seconds+' SEC    /    '+bpm+' BPM',40,712);
  line('OPEN BRIEF   ↗',28,765);
}
