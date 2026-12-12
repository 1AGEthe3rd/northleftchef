export const people=[
  {name:'June',role:'Coffee cart owner',x:-7,z:-1,color:0xff9851,skin:0xac6649,
   line:'The espresso machine is loud. Give me 15 seconds of warm piano with a little silence for the steam.',call:'rain',bin:'cafe'},
  {name:'Malik',role:'Gym manager',x:7,z:-2,color:0x89b3ff,skin:0x754332,
   line:'I need a 30-second training cut. Can you drop the drums halfway through so the coach comes through clearly?',call:'night',bin:'studio'},
  {name:'Kit',role:'Producer',x:10,z:1.5,color:0xd99afe,skin:0xe8ac81,
   line:'Try Cosmic Organ from the studio crate. Match it to Last Round and move the kick just before the downbeat.',call:'night',bin:'studio'}
];
export function visitors(THREE,scene,proxy,obstacles){
  const heads=[];
  for(const [i,p] of people.entries()){
    const body=new THREE.Group(),head=new THREE.Group();
    scene.add(body);
    body.position.set(p.x,0,p.z);
    body.add(head);
    head.position.y=1.57;
    const dark=0x222035,white=0xfff5dd;
    function part(parent,color,x,y,z,w,h,d,round=false){
      const geo=round?new THREE.SphereGeometry(.5,12,9):new THREE.BoxGeometry(1,1,1);
      const mesh=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.55}));
      mesh.scale.set(w,h,d);
      mesh.position.set(x,y,z);
      parent.add(mesh);
      return mesh;
    }
    part(body,p.color,0,1.07,0,.51,.57,.33);
    part(body,white,0,1.19,.17,.26,.045,.01);
    part(body,p.skin,0,1.41,0,.17,.18,.17);
    part(head,p.skin,0,.04,0,.43,.49,.41,true);
    part(head,dark,0,.19,-.04,.49,.3,.47,true);
    part(head,p.color,0,.19,.16,.47,.055,.32);
    part(head,dark,0,-.04,.198,.085,.012,.01);
    for(const s of [-1,1]){
      part(body,dark,s*.14,.46,0,.23,.75,.27);
      part(body,white,s*.14,.09,.048,.235,.156,.37);
      part(body,p.color,s*.32,1.04,0,.15,.49,.24).rotation.z=s*.12;
      part(body,p.skin,s*.35,.76,.02,.155,.19,.18,true);
      part(head,dark,s*.078,.065,.19,.034,.047,.027,true);
      part(head,i===2?p.color:p.skin,s*.215,.02,0,.095,i===2?.23:.11,.13,true);
    }
    heads.push({body,head,p});
    proxy(p.x,1,p.z,.82,2,.54,p.name,p.line,'visitor');
    obstacles.push({x:p.x,z:p.z,w:.68,d:.5});
  }
  return (time,camera)=>{
    heads.forEach(({body,head,p},i)=>{
      body.rotation.y=Math.atan2(camera.position.x-p.x,camera.position.z-p.z);
      head.rotation.z=.045*Math.sin(time*2+i);
      head.position.y=1.57+.012*Math.sin(time*3+i);
    });
  };
}
export const goods=[['Acid Lofi vinyl',24],['Studio tee',28],['Poster print',12]];
export function subtotal(counts){
  return goods.reduce((sum,[,price],i)=>sum+price*counts[i],0);
}
export function milestones(clips,bins){
  return [['Explore both crates',bins===2],['Save a practice pitch',clips.length>0],
          ['Pitch two different briefs',new Set(clips.map(c=>c.call)).size>=2]];
}
