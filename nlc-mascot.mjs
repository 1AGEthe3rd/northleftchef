export function createMascot(THREE,scene){
 const root=new THREE.Group();scene.add(root);
 const sphere=new THREE.SphereGeometry(1,24,16);
 const orange=new THREE.MeshStandardMaterial({color:0xf39e36,roughness:.55});
 const purple=new THREE.MeshStandardMaterial({color:0x8515ef,roughness:.65});
 const black=new THREE.MeshStandardMaterial({color:0x080609});
 function oval(parent,material,x,y,z,sx,sy,sz){const m=new THREE.Mesh(sphere,material);m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);return m;}
 oval(root,purple,0,.91,0,.31,.42,.24);
 oval(root,orange,0,1.49,0,.36,.36,.34);
 for(const x of [-.125,.125])oval(root,black,x,1.53,-.303,.065,.085,.045);
 const limbs=[];
 for(const side of [-1,1]){
  const arm=new THREE.Group();arm.position.set(side*.34,1.15,0);root.add(arm);
  oval(arm,orange,0,-.19,0,.105,.25,.105);
  const leg=new THREE.Group();leg.position.set(side*.16,.64,0);root.add(leg);
  oval(leg,purple,0,-.24,0,.13,.28,.13);
  oval(leg,black,0,-.52,-.075,.14,.10,.22);
  limbs.push({arm,leg,side});
 }
 let phase=0,weight=0;
 return {root,update(dt,speed,yaw){
  weight+=(Math.min(1,speed/4.2)-weight)*(1-Math.exp(-12*dt));
  phase+=dt*speed*3.2;
  root.rotation.y=yaw;
  for(const {arm,leg,side} of limbs){const swing=Math.sin(phase)*side*weight;arm.rotation.x=-swing*.55;leg.rotation.x=swing*.65;}
 }};
}
