// Original HQ1 NorthLeftChef actor geometry, reused inside the studio.
export function createMascot(THREE,scene){
    const root=new THREE.Group();root.name='NorthLeftChef mascot';root.visible=false;scene.add(root);
    const body=new THREE.Group();root.add(body);
    const paint=(color,emissive=0)=>new THREE.MeshStandardMaterial({color,roughness:.67,emissive:color,emissiveIntensity:emissive});
    const orange=paint('#ff9000',.25),purple=paint('#8500ff',.26),pink=paint('#ff1493',.22),mint=paint('#1bfd9c',.18),white=paint('#f9edf4',.20),black=paint('#101017');
    const ballGeo=new THREE.SphereGeometry(1,20,14),boxGeo=new THREE.BoxGeometry(1,1,1);
    function mesh(parent,geometry,material,x,y,z,sx=1,sy=sx,sz=sx){
      const part=new THREE.Mesh(geometry,material);part.position.set(x,y,z);part.scale.set(sx,sy,sz);parent.add(part);return part;
    }
    function ball(parent,material,x,y,z,sx,sy=sx,sz=sx){return mesh(parent,ballGeo,material,x,y,z,sx,sy,sz);}
    function block(parent,material,x,y,z,sx,sy,sz){return mesh(parent,boxGeo,material,x,y,z,sx,sy,sz);}
    // One circular orange head/body with two black eyes; local +Z is the front.
    ball(body,orange,0,1.14,0,.46,.46,.33);
    for(const side of [-1,1])ball(body,black,side*.155,1.28,.312,.075,.075,.033);
    // The mint diagonal is a curved surface accent on the back, not an eye obstruction.
    const stripeCurve=new THREE.CatmullRomCurve3([
      new THREE.Vector3(-.30,.87,-.155),new THREE.Vector3(-.19,1.01,-.293),
      new THREE.Vector3(0,1.17,-.337),new THREE.Vector3(.20,1.33,-.255),new THREE.Vector3(.30,1.41,-.13)
    ]);
    const stripe=new THREE.Mesh(new THREE.TubeGeometry(stripeCurve,16,.033,6,false),mint);body.add(stripe);
    // Arc headband and padded purple earcups.
    const arch=new THREE.Mesh(new THREE.TorusGeometry(.47,.043,8,28,Math.PI),purple);
    arch.position.set(0,1.20,0);body.add(arch);
    for(const side of [-1,1]){
      ball(body,purple,side*.46,1.16,0,.092,.175,.135);
      ball(body,pink,side*.525,1.16,0,.039,.112,.101);
      ball(body,mint,side*.546,1.16,0,.018,.040,.040);
    }
    const arms=[],legs=[];
    for(const side of [-1,1]){
      const arm=new THREE.Group();arm.position.set(side*.46,1.04,0);body.add(arm);arms.push(arm);
      const upper=ball(arm,black,side*.025,-.16,0,.067,.20,.065);upper.rotation.z=side*.06;
      ball(arm,white,side*.035,-.36,.025,.119,.121,.105);
      ball(arm,white,-side*.025,-.33,.085,.064,.066,.065);
      const leg=new THREE.Group();leg.position.set(side*.17,.75,0);root.add(leg);legs.push(leg);
      ball(leg,black,0,-.25,0,.067,.27,.072);
      ball(leg,purple,0,-.62,.075,.14,.115,.225);
      ball(leg,white,0,-.678,.075,.141,.04,.226);
      block(leg,mint,0,-.555,.14,.13,.025,.07);
    }

 let phase=0,stepMix=0;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 return {root,update(dt,speed,yaw){
  root.rotation.y=yaw+Math.PI;
  stepMix+=(Math.min(1,speed/2)-stepMix)*(1-Math.exp(-12*dt));
  if(speed>.035)phase+=dt*Math.min(15,4+speed*1.65);
  const swing=reduced.matches?0:Math.sin(phase)*.34*stepMix;
  body.position.y=reduced.matches?0:Math.abs(Math.sin(phase))*.043*stepMix;
  arms[0].rotation.x=-swing;arms[1].rotation.x=swing;
  legs[0].rotation.x=swing;legs[1].rotation.x=-swing;
 }};
}
