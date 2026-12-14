// @ts-nocheck
import * as T from 'three';
import {cubicInOut} from './hyperframes-motion';
export const clamp=(x)=>Math.max(0,Math.min(1,x));
export const smooth=(x)=>{x=clamp(x);return x*x*(3-2*x)};
const R=(t,a,b)=>smooth((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const rnd=(i)=>{const x=Math.sin(i*127.1+81.7)*43758.5453;return x-Math.floor(x)};
const v=(x,y,z)=>new T.Vector3(x,y,z);
const material=(c,ex={})=>new T.MeshStandardMaterial({color:c,roughness:.65,metalness:.08,...ex});
const G=(p)=>{const g=new T.Group();p?.add(g);return g};
const mesh=(p,geo,mat,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);p.add(m);return m};
const ell=(p,pos,scale,mat)=>{const m=mesh(p,new T.SphereGeometry(1,24,16),mat,...pos);m.scale.set(...scale);return m};
function line(p,a,b,r,mat){const av=v(...a),bv=v(...b),d=bv.clone().sub(av);const m=mesh(p,new T.CylinderGeometry(r*.7,r,d.length(),8),mat);m.position.copy(av.add(bv).multiplyScalar(.5));m.quaternion.setFromUnitVectors(v(0,1,0),d.normalize());return m}
function fin(p,pts,col){const sh=new T.Shape();sh.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)sh.lineTo(...pts[i]);sh.closePath();return mesh(p,new T.ShapeGeometry(sh),material(col,{side:T.DoubleSide,transparent:true,opacity:.86,depthWrite:false}));}
function fish(parent,kind='piranha'){
 const root=G(parent),rig=G(root);const silver=material(kind==='other'?0x9aa875:0xa9b6b4),dark=material(0x253c40),red=material(0xab3925),bone=material(0xeae4c9);
 const geom=new T.SphereGeometry(1,40,24);const pos=geom.attributes.position,base=new Float32Array(pos.array);const colors=new Float32Array(pos.count*3);
 for(let i=0;i<pos.count;i++){const x=base[i*3],y=base[i*3+1],z=base[i*3+2];pos.setXYZ(i,x*1.18,y*.83,z*.33)}
 const rest=new Float32Array(pos.array);geom.setAttribute('color',new T.BufferAttribute(colors,3));silver.vertexColors=true;silver.color.set(0xffffff);const body=mesh(rig,geom,silver);
 const muzzle=ell(rig,[1.00,.00,0],[.22,.18,.24],material(0x8c9e9a));
 const mouth=G(rig);mouth.position.set(1.05,-.14,0);ell(mouth,[.08,0,0],[.20,.035,.20],dark);
 const jaw=G(rig);jaw.position.set(.9,-.25,0);ell(jaw,[.14,-.015,0],[.23,.065,.22],material(0x718681));
 if(kind!=='other'){for(const s of[-1,1])for(let j=0;j<5;j++){const t=mesh(jaw,new T.ConeGeometry(.035,.095,3),bone,.05+j*.065,.07,s*.19);t.rotation.z=.18;}}
 for(const s of[-1,1]){ell(rig,[.77,.22,s*.242],[.15,.15,.055],material(0xca934b));ell(rig,[.80,.23,s*.286],[.087,.095,.025],material(0x061f27));ell(rig,[.826,.267,s*.307],[.022,.024,.008],bone);const gill=fin(rig,[[.5,.45],[.31,.12],[.34,-.3],[.45,-.48]],0x526d6b);gill.position.z=s*.302;}
 const dorsal=fin(rig,[[-.6,.61],[-.43,1.22],[.17,.87],[.48,.63]],0x324c4c);
 const anal=fin(rig,[[-.87,-.48],[-.55,-1.03],[.4,-.58]],kind==='other'?0x626b42:0x9b4933);
 const tail=G(rig);tail.position.x=-1.12;const tf=fin(tail,[[0,0],[-.4,.18],[-.94,.66],[-.75,.05],[-.94,-.6],[-.4,-.16]],kind==='other'?0x7b864c:0x3a4c4b);
 // Fin rays, built once, moving together with each fin.
 for(let i=0;i<7;i++)line(tail,[-.2,0,.007],[-.80,.5-i*.17,.007],.006,material(0x6c8781));
 const pec=[];for(const s of[-1,1]){const q=G(rig);q.position.set(.25,-.32,s*.25);const f=fin(q,[[0,0],[-.45,-.28],[-.24,-.48]],0x9f5335);q.rotation.x=s*.8;pec.push(q)}
 const spots=G(rig);for(let i=0;i<47;i++){const x=(rnd(i+72)*2-1)*.86,y=(rnd(i+303)*2-1)*.62,inside=1-(x/1.18)**2-(y/.83)**2;if(inside<=.08)continue;for(const s of[-1,1])ell(spots,[x,y,s*(Math.sqrt(inside)*.33+.007)],[.025+rnd(i)*.025,.035+rnd(i+2)*.03,.008],material(0x263f3f,{transparent:true,opacity:1,depthWrite:false}));}
 const flecks=G(rig);for(let i=0;i<65;i++){const x=(rnd(i+702)*2-1)*.95,y=(rnd(i+903)*2-1)*.66,inside=1-(x/1.18)**2-(y/.83)**2;if(inside>.07)for(const s of[-1,1])ell(flecks,[x,y,s*(Math.sqrt(inside)*.33+.01)],[.009,.012,.003],material(0xd5dccc));}
 root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 const c1=new T.Color(),top=new T.Color(kind==='other'?0x506a58:0x556e72),mid=new T.Color(kind==='other'?0xa5ac78:0xa2b4b2),belly=new T.Color(0xc0442b);
 return{root,rig,tail,jaw,spots,update(t,stage=1,bite=0,boost=0){
  const phase=t*(4.3+boost*2.7);rig.rotation.z=.025*Math.sin(phase*.5);rig.rotation.y=.04*Math.sin(phase);tail.rotation.y=.40*Math.sin(phase-1.1);tail.rotation.z=.035*Math.sin(phase-1);
  pec.forEach((q,i)=>{q.rotation.y=(i?1:-1)*(.4+.28*Math.sin(phase-.6-i*.4));q.rotation.z=.10*Math.sin(phase-.4)});dorsal.rotation.x=.08*Math.sin(phase-1);anal.rotation.x=.08*Math.sin(phase-.8);jaw.rotation.z=-bite*.48;mouth.visible=bite>.1; 
  const gray=clamp(1-stage);spots.visible=kind!=='other'&&gray>.025;spots.children.forEach(o=>o.material.opacity=gray*.95);
  for(let i=0;i<pos.count;i++){const x=rest[i*3],y=rest[i*3+1],z=rest[i*3+2];const flex=Math.max(0,-x)*.12*Math.sin(phase+x*1.4);pos.setXYZ(i,x,y,z+flex);c1.copy(mid).lerp(top,clamp((y+.1)/.95));if(y<-.05&&kind!=='other')c1.lerp(belly,stage*clamp((-y-.05)/.50));colors[i*3]=c1.r;colors[i*3+1]=c1.g;colors[i*3+2]=c1.b;}
  pos.needsUpdate=true;geom.attributes.color.needsUpdate=true;geom.computeVertexNormals();
  const scale=kind==='other'?1:mix(.18,.78,smooth(stage));if(kind!=='other')root.scale.setScalar(scale);
 }};
}
export function createRiver(){
 const world=new T.Group();const groundMat=material(0x617462);const mud=material(0x687364);const wood=material(0x4a5445);const leaf=material(0x466e47);
 const floor=mesh(world,new T.PlaneGeometry(180,180,1,1),groundMat,0,-.06,0);floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;
 // Caustic light patches on the river bed, animated by the frame clock.
 const causticMat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{time:{value:0}},vertexShader:`varying vec2 uvv;void main(){uvv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float time;varying vec2 uvv;void main(){vec2 p=uvv*40.;float a=sin(p.x*2.+sin(p.y*2.+time*.7))+sin(p.y*2.3+sin(p.x+time*.8));float c=pow(max(0.,1.-abs(a)*2.),5.);gl_FragColor=vec4(.53,.83,.72,c*.14);}`});
 const caustic=mesh(world,new T.PlaneGeometry(50,50),causticMat,0,-.045,0);caustic.rotation.x=-Math.PI/2;
 const plants=G(world),tree=G(world),wetmarks=G(world);const reeds=[];
 for(let i=0;i<75;i++){const x=(rnd(i+111)*2-1)*18,z=(rnd(i+222)*2-1)*16;if(Math.abs(x)<3&&Math.abs(z)<2)continue;const q=G(plants);q.position.set(x,0,z);for(let j=0;j<3;j++){const h=.6+rnd(i*4+j)*1.4;const f=fin(q,[[j*.15,0],[j*.15+.1,h*.8],[j*.15+.04,h],[j*.15-.08,h*.5]],0x3d7556);f.rotation.y=j*.8;}reeds.push(q)}
 for(let i=0;i<16;i++){const x=(i%2?1:-1)*(4+rnd(i+45)*12),z=-3-rnd(i+67)*20,h=9+rnd(i)*5;line(tree,[x,0,z],[x-.4,h,z],.2+rnd(i+1)*.16,wood);mesh(wetmarks,new T.CylinderGeometry(.24,.24,.12,10),material(0x2f5850),x-.4*4.05/h,4.05,z);for(let j=0;j<4;j++){const a=j*1.57+i;line(tree,[x,2,z],[x+Math.cos(a)*1.8,.05,z+Math.sin(a)*1.8],.12,wood);}for(let j=0;j<5;j++){const a=j*1.256;ell(tree,[x+Math.cos(a)*1.6,h-1+j*.12,z+Math.sin(a)*1.1],[2.2,.55,1.6],leaf)}}
 // Foreground roots and distant wood define depth, no platform or frame around the habitat.
 for(let i=0;i<10;i++){const x=(i%2?1:-1)*(3.6+rnd(i+44)*4),z=-1-rnd(i+90)*9;line(world,[x,0,z],[x+(i%2?-.7:.7),3.4,z-.6],.15,wood)}
 const nest=G(world);ell(nest,[0,.0,0],[1.1,.15,.8],mud);for(let i=0;i<18;i++){const a=i*Math.PI*2/18;line(nest,[Math.cos(a)*.7,.14,Math.sin(a)*.5],[Math.cos(a)*1.0,.17,Math.sin(a)*.75],.025,leaf)}
 const eggs=[];const eggMat=material(0xe6d5a0,{roughness:.24});for(let i=0;i<42;i++){const x=(rnd(i+4)*2-1)*.62,z=(rnd(i+10)*2-1)*.42;const q=ell(nest,[x,.18+rnd(i)*.06,z],[.065,.078,.065],eggMat.clone());ell(q,[.1,.05,.7],[.32,.33,.32],material(0x8b8f55));eggs.push(q)}
 const hero=fish(world),father=fish(world),intruder=fish(world,'other'),large=fish(world,'other'),ghost=fish(world);
 ghost.root.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.4;o.material.depthWrite=false}});const small=fish(world);const fruit=G(world);const fruitSkin=material(0xd9a33f),pulp=material(0xf2cc85);ell(fruit,[0,0,0],[.26,.29,.26],fruitSkin);line(fruit,[0,.2,0],[.04,.48,0],.025,wood);fin(fruit,[[0,.36],[.28,.46],[.2,.32]],0x56844c);
 const fruits=[];for(let i=0;i<3;i++){const o=fruit.clone();world.add(o);fruits.push(o)}
 const surfaceMat=material(0x86c3b3,{transparent:true,opacity:.17,depthWrite:false,side:T.DoubleSide,roughness:.25});const surface=mesh(world,new T.PlaneGeometry(90,90),surfaceMat,0,4,0);surface.rotation.x=-Math.PI/2;
 const bubbles=[];for(let i=0;i<65;i++)bubbles.push(ell(world,[0,0,0],[.018,.018,.018],material(0xc0e2c8,{transparent:true,opacity:.34,depthWrite:false,roughness:.15})));
 const motes=[];for(let i=0;i<80;i++)motes.push(ell(world,[(rnd(i+400)*2-1)*10,rnd(i+56)*6,(rnd(i+700)*2-1)*8],[.007,.007,.007],material(0xc4d1a6,{transparent:true,opacity:.4,depthWrite:false})));
 const rings=[];for(let i=0;i<7;i++){const o=mesh(world,new T.TorusGeometry(.3,.008,4,48),material(0xb0d4b2,{transparent:true,opacity:.3,depthWrite:false}));o.rotation.x=-Math.PI/2;rings.push(o)}
 const drops=[];for(let i=0;i<40;i++)drops.push(ell(world,[0,0,0],[.018,.045,.018],material(0xb3d9c5,{transparent:true,opacity:.6,depthWrite:false})));
 const rain=[];for(let i=0;i<65;i++)rain.push(line(world,[0,0,0],[.03,-.16,0],.005,material(0xc4dfd7,{transparent:true,opacity:.5,depthWrite:false})));
 const foods=G(world);const insect=G(foods);ell(insect,[0,0,0],[.055,.09,.045],material(0x3a3327));for(let j=0;j<6;j++)line(insect,[0,0,0],[(j%2?1:-1)*.14,(j-3)*.025,0],.006,wood);const shrimp=G(foods);for(let i=0;i<5;i++)ell(shrimp,[-i*.04,Math.sin(i*.4)*.04,0],[.05,.055,.04],material(0xbca477));
 const fragment=fin(world,[[0,0],[.24,.15],[.16,-.15]],0xa2a474);
 const shield=G(world);const sf=fin(shield,[[-.35,.4],[.35,.4],[.28,-.15],[0,-.45],[-.28,-.15]],0x77bb9c);sf.material.opacity=.9;
 const rayMat=new T.MeshBasicMaterial({color:0xa2d8aa,transparent:true,opacity:.025,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending});
 for(let i=0;i<6;i++){const ray=mesh(world,new T.ConeGeometry(.85,10,3,1,true),rayMat,-5+i*2.2,5,-4-i);ray.rotation.z=-.25;}
 function cam(camera,pos,at){camera.position.set(...pos);camera.lookAt(...at);camera.fov=40;camera.updateProjectionMatrix();}
 function shot(t,a,b,p0,p1,l0,l1){const u=cubicInOut(clamp((t-a)/(b-a)));return{p:p0.map((x,i)=>mix(x,p1[i],u)),l:l0.map((x,i)=>mix(x,l1[i],u))}}
 function update(t,camera){
  let stage=.28,bite=0,boost=0,S,level=4;
  wetmarks.visible=t>=58.25&&t<68.2;hero.root.visible=true;hero.root.position.set(0,2,0);hero.root.rotation.set(0,-.12,0);father.root.visible=false;intruder.root.visible=false;large.root.visible=false;ghost.root.visible=false;small.root.visible=false;nest.visible=false;foods.visible=false;fragment.visible=false;shield.visible=false;fruit.visible=false;fruit.rotation.set(0,0,0);fruits.forEach(o=>o.visible=false);
  if(t<2.5){stage=1;hero.root.position.x=mix(-.65,0,R(t,0,1.5));hero.root.rotation.y=mix(-.35,.15,R(t,.7,2.5));S=shot(t,0,2.5,[3,3,11],[-1,3,10.5],[0,2.1,0],[0,2.1,0]);}
  else if(t<8.85){stage=1;nest.visible=true;father.root.visible=true;hero.root.position.set(-1.8,2.5,0);S=shot(t,2.5,8.85,[-1,3,10.5],[1.4,2.1,7.2],[0,2.1,0],[0,.9,0]);hero.root.visible=t<6.2;}
  else if(t<13.4){hero.root.visible=false;nest.visible=true;intruder.root.visible=true;intruder.root.position.set(mix(1.35,.8,R(t,10.4,13.4)),.7,-.2);intruder.root.rotation.y=Math.PI;intruder.root.scale.setScalar(.35);S=shot(t,8.85,13.4,[1.4,2.1,7.2],[-.8,1.6,6],[0,.9,0],[.1,.5,0]);}
  else if(t<19.85){hero.root.visible=false;nest.visible=true;father.root.visible=true;intruder.root.visible=true;const u=R(t,13.5,15.3);father.root.position.set(mix(-1.2,.7,u),1,-.1);intruder.root.position.set(mix(1.1,3.4,R(t,14.5,16)),.7,-.2);intruder.root.rotation.y=0;intruder.root.scale.setScalar(.35);shield.visible=t>=17.7;shield.position.set(.5,2.15,.4);shield.scale.setScalar(mix(.7,1,R(t,17.7,18.2)));S=shot(t,13.4,19.85,[-.8,2.1,9.5],[1.2,2.3,10],[.1,.7,0],[.4,1,0]);}
  else if(t<25.55){nest.visible=true;stage=mix(0,.28,R(t,20,22.1));hero.root.position.set(mix(0,.4,R(t,20.1,23)),mix(.3,1.5,R(t,20.1,23)),.4);S=shot(t,19.85,25.55,[1.2,2.3,10],[.6,2.1,5.4],[.4,1,0],[.3,1.4,0]);}
  else if(t<30.45){large.root.visible=true;large.root.position.set(2.3,2,-1.3);large.root.scale.setScalar(1.1);hero.root.position.x=-.6+.5*R(t,25.55,27.3)-.8*R(t,28,30);S=shot(t,25.55,30.45,[.6,2.1,6.3],[3.3,3.1,14],[.3,1.4,0],[.4,2,0]);}
  else if(t<37.1){foods.visible=true;boost=1;const u=R(t,30.6,32);hero.root.position.set(mix(-1,0,u),2+.12*Math.sin(t*2),0);insect.position.set(.35,2.1,0);insect.visible=t<32.2;shrimp.position.set(.45,2.1,0);shrimp.visible=t>=32.2&&t<34.5;large.root.visible=t>=34.3;large.root.position.set(2.1,2,-.2);large.root.scale.setScalar(.7);bite=Math.sin(Math.PI*R(t,31.4,31.95))*.8+Math.sin(Math.PI*R(t,33.4,34))*.8+Math.sin(Math.PI*R(t,35.4,36))*.8;hero.root.position.x=t<34.4?mix(-.7,.05,R(t,30.6,31.8)):mix(0,.30,R(t,34.4,35.6));S=shot(t,30.45,37.1,[1.5,2.7,6.3],[-.5,2.6,5.5],[.2,2,0],[.3,2,0]);}
  else if(t<39.25){boost=1;hero.root.position.x=mix(-.4,1,R(t,37.1,39));fragment.visible=true;fragment.position.set(hero.root.position.x+.42,2,0);S=shot(t,37.1,39.25,[-.5,2.6,5.5],[2.2,2.7,6.7],[.3,2,0],[.9,2,0]);}
  else if(t<44.9){level=mix(2.6,4,R(t,39.4,44.5));hero.root.position.y=level-.65;S=shot(t,39.25,44.9,[3.2,2.8,10],[5.5,6.8,16],[1,2,0],[0,2.8,0]);}
  else if(t<47.5){fruit.visible=true;fruit.position.set(.3,5.8,0);fruit.rotation.z=.18*Math.sin(t*4);hero.root.position.set(0,2.9,0);S=shot(t,44.9,47.5,[5.5,6.8,16],[1,6.7,10],[0,2.8,0],[.3,4.7,0]);}
  else if(t<50.85){fruit.visible=true;const u=R(t,47.6,49.0);fruit.position.set(.3,mix(5.8,4,u*u)+.04*Math.sin(t*4)*u,0);fruit.rotation.z=t*.9;hero.root.position.set(-.5,2.9,0);S=shot(t,47.5,50.85,[1,6.7,10],[1.3,3.8,6.3],[.3,4.7,0],[.2,3.4,0]);}
  else if(t<55.6){fruit.visible=true;fruit.position.set(.6,3.8,0);hero.root.position.set(mix(-.5,.15,R(t,51.5,53.8)),3.65,0);bite=Math.sin(Math.PI*R(t,53,53.8));S=shot(t,50.85,55.6,[1.3,3.8,6.3],[-1.1,4.2,5.1],[.2,3.4,0],[.3,3.6,0]);}
  else if(t<58.25){hero.root.position.set(0,3.2,0);fruits.forEach((o,i)=>{o.visible=true;o.position.set(-.7+i*.8,3.9+.04*Math.sin(t*2+i),-.3+i*.25);o.scale.setScalar(.7+i*.1)});S=shot(t,55.6,58.25,[-1.1,4.2,5.1],[2.3,4.8,9],[.4,3.6,0],[0,3.6,0]);}
  else if(t<63.45){level=mix(4,2.3,R(t,58.4,63));hero.root.position.set(.2,level-.7,0);fruit.visible=true;fruit.position.set(1.1,4.1,0);S=shot(t,58.25,63.45,[2.3,4.8,9],[-2.8,4.3,14],[0,3.6,0],[0,2,0]);}
  else if(t<68.2){level=2.3;foods.visible=true;insect.visible=true;shrimp.visible=true;insect.position.set(.9,1.7,0);shrimp.position.set(-.7,1.2,0);hero.root.position.set(mix(0,.45,R(t,64,66)),1.55,0);hero.root.rotation.y=.2*Math.sin(t*2);bite=Math.sin(Math.PI*R(t,65.7,66.2));S=shot(t,63.45,68.2,[-2.8,4.3,14],[1,2.5,5.8],[0,2,0],[.3,1.6,0]);}
  else if(t<73.2){level=3.3;stage=mix(.28,1,R(t,68.5,72.8));hero.root.position.y=2;hero.root.rotation.y=mix(-.22,.2,R(t,68.2,73.2));S=shot(t,68.2,73.2,[1,2.5,5.8],[-1.5,3.2,9],[.3,1.6,0],[0,2,0]);}
  else if(t<78.1){stage=1;hero.root.position.set(.6,2,0);ghost.root.visible=true;ghost.root.position.set(-1.05,2,.2);ghost.root.rotation.y=-.1;S=shot(t,73.2,78.1,[-1.5,3.2,11],[1.8,3,13],[0,2,0],[0,2,0]);}
  else if(t<80.75){hero.root.visible=false;nest.visible=true;father.root.visible=true;father.root.position.set(.3,1.1,0);S=shot(t,78.1,80.75,[1.8,3,10],[.5,2.3,8],[0,1,0],[0,1,0]);}
  else if(t<85.4){const u=R(t,80.75,85.4);stage=t<82.5?.28:1;hero.root.position.set(mix(-.5,.2,u),2.5,0);fragment.visible=t<82.5;fragment.position.set(hero.root.position.x+.42,2.5,0);fruit.visible=t>=82.5;fruit.position.set(.8,2.55,0);bite=Math.sin(Math.PI*R(t,83.6,84.4));S=shot(t,80.75,85.4,[.5,2.3,10],[2.3,3.6,11],[0,2,0],[.3,2.4,0]);}
  else{stage=1;hero.root.rotation.y=mix(.25,-.15,R(t,85.4,88.13));hero.root.position.set(0,2.2,0);S=shot(t,85.4,88.14,[2.3,3.6,11],[-1.8,3.3,11],[.3,2.4,0],[0,2.2,0]);}
  if(!(t>=30.45&&t<37.1)&&!(t>=50.85&&t<55.6)&&!(t>=63.45&&t<68.2))hero.root.position.x+=.08*Math.sin(t*1.5);hero.update(t,stage,Math.max(0,bite),boost);if(father.root.visible)father.update(t+.4,1,0,t>=13.4&&t<16?1:0);if(intruder.root.visible)intruder.update(t+.8,1);if(large.root.visible)large.update(t+.6,1);if(ghost.root.visible)ghost.update(t,.28);
  if(t<13.4||t>=19.85&&t<25.55)father.root.position.set(-1.25,1,-.5);
  // Eggs hatch on the spoken birth; fragments lift then fade by shrinking, no random simulation.
  eggs.forEach((o,i)=>{const u=R(t,20+i*.012,21+i*.012);o.scale.set(.065*(1-u),.078*(1-u),.065*(1-u));});
  if(t>=78.1&&t<80.75)eggs.forEach(o=>o.scale.set(.065,.078,.065));
  foods.children.forEach((o,i)=>o.rotation.z=.12*Math.sin(t*3+i));
  causticMat.uniforms.time.value=t;reeds.forEach((o,i)=>o.rotation.z=.05*Math.sin(t*1.3+i));
  surface.position.y=level;surface.visible=camera.position.y>level+.3&&t>=39.25&&t<50.85;surfaceMat.opacity=.34;
  const rainOn=t>=39.42&&t<44.9;rain.forEach((o,i)=>{o.visible=rainOn;const u=(t*1.3+i/65)%1;o.position.set((rnd(i+51)-.5)*9,level+.5+(1-u)*5,(rnd(i+161)-.5)*5);});
  const splash=t>=48.7&&t<50.5;drops.forEach((o,i)=>{o.visible=splash;const age=Math.max(0,t-48.8-i*.007),a=i*2.4;o.position.set(.3+Math.cos(a)*age*.8,4+age*1.4-age*age*1.9,Math.sin(a)*age*.8);o.scale.set(.018,.045,.018)});
  rings.forEach((o,i)=>{o.visible=t>=48.8&&t<51.5;const u=clamp((t-48.8-i*.13)/1.8);o.position.set(.3,4.02,0);o.scale.setScalar(.25+u*3);o.material.opacity=(1-u)*.45});
  bubbles.forEach((o,i)=>{const u=(t*.35+i/65)%1;o.visible=(t>=19.85&&t<23)||(boost>0)||(t>=48.8&&t<54);o.position.set((rnd(i+331)-.5)*3,Math.max(.25,hero.root.position.y-1)+u*1.8,(rnd(i+881)-.5)*2);o.scale.setScalar(.012+rnd(i+27)*.014)});
  motes.forEach((o,i)=>o.position.x=(rnd(i+400)*2-1)*10+.3*Math.sin(t*.2+i));
  cam(camera,S.p,S.l);surface.visible=camera.position.y>level+.3&&t>=39.25&&t<50.85;
  return{level,stage};
 }
 return{world,update};
}
