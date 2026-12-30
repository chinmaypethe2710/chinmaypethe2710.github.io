// The endless room: a computer whose screen shows the room it stands in. Picking a tape moves the camera through the screen into that project's room; picking an earlier one pulls it back out.
(()=>{
const sec=document.getElementById('projects');if(!sec||!sec.classList.contains('dive'))return;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const stage=sec.querySelector('.stage'),canvas=sec.querySelector('canvas'),caps=[...sec.querySelectorAll('.cap')],tapes=[...sec.querySelectorAll('.shelf button')];
const N=caps.length,plain=()=>{sec.classList.remove('dive');canvas.remove()};
import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js').then(T=>{
const BG='#f7fafa',INK='#2b1118',W=.76,H=.57,SC=new T.Vector3(0,1.67,.3),S=W/H;
const gl=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
gl.toneMapping=T.NoToneMapping;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;
const world=new T.Scene();world.background=new T.Color(BG);
{ // soft studio light, made from a few glowing panels
  const e=new T.Scene();e.background=new T.Color(.62,.64,.65);
  const p=(x,y,z,w,h,k)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(k,k,k),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
  p(0,6,0,9,9,1.7);p(-7,3,4,5,6,1.4);p(7,2,2,3,6,.9);const g=new T.PMREMGenerator(gl);world.environment=g.fromScene(e,.03).texture;world.environmentIntensity=.8}
const sun=new T.DirectionalLight('#fff6ee',1.25);sun.position.set(-3.2,6,4);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.radius=7;sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;
Object.assign(sun.shadow.camera,{left:-3.4,right:3.4,top:3.6,bottom:-3,near:1,far:14});world.add(sun);
const mats={},M=(c,r=.7,m=0)=>mats[c+r+m]??=new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const mesh=(g,m,x=0,y=0,z=0,to=world)=>{const o=new T.Mesh(g,typeof m==='string'?M(m):m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;to.add(o);return o};
const shape=(w,h,r)=>{const p=[];[[1,-1,-.5],[1,1,0],[-1,1,.5],[-1,-1,1]].forEach(([x,y,a])=>{for(let i=0;i<=8;i++){const q=(a+i/16)*Math.PI;p.push(new T.Vector2(x*(w/2-r)+Math.cos(q)*r,y*(h/2-r)+Math.sin(q)*r))}});return new T.Shape(p)};
const ext=(s,d,b)=>{const g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:4,curveSegments:8});g.translate(0,0,-d/2+b);return g};
const box=(w,h,d,r=.03)=>{r=Math.min(r,w*.49,h*.49,d*.49);const g=new T.BoxGeometry(1,1,1,7,7,7).toNonIndexed(),p=g.attributes.position,n=g.attributes.normal,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const a=[Math.sign(v.x),Math.sign(v.y),Math.sign(v.z)];v.normalize();n.setXYZ(i,v.x,v.y,v.z);p.setXYZ(i,a[0]*(w/2-r)+v.x*r,a[1]*(h/2-r)+v.y*r,a[2]*(d/2-r)+v.z*r)}return g};
const slab=(w,h,d,r)=>box(w,h,d,r);
const cyl=(a,b,h,n=36)=>new T.CylinderGeometry(a,b,h,n),ball=(r,n=36)=>new T.SphereGeometry(r,n,n*.7|0);
const rod=(a,b,r,m,to)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),o=mesh(cyl(r,r,A.distanceTo(B),14),m,0,0,0,to);o.position.lerpVectors(A,B,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());return o};
const group=(x=0,y=0,z=0,to=world)=>{const g=new T.Group();g.position.set(x,y,z);to.add(g);return g};
const draw=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const noShade=o=>{o.castShadow=o.receiveShadow=false;return o};

// ---- things every room has
const floor=noShade(mesh(new T.PlaneGeometry(40,40),new T.ShadowMaterial({color:INK,opacity:.13})));floor.receiveShadow=true;floor.rotation.x=-Math.PI/2;
const pool=noShade(mesh(new T.PlaneGeometry(5.4,3.4),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:draw(256,256,(c)=>{const g=c.createRadialGradient(128,128,8,128,128,128);g.addColorStop(0,'rgba(43,17,24,.2)');g.addColorStop(.5,'rgba(43,17,24,.07)');g.addColorStop(1,'rgba(43,17,24,0)');c.fillStyle=g;c.fillRect(0,0,256,256)})}),0,.004,0));pool.rotation.x=-Math.PI/2;
mesh(slab(2.7,.07,1.25,.05),M('#4a262b',.45),0,.965,0);
for(const x of[-1.2,1.2])for(const z of[-.5,.5])mesh(cyl(.026,.02,.93,16),M('#c9d0d0',.3,.6),x,.465,z);
mesh(box(.62,.5,.95,.03),'#eef2f2',.82,.66,0);for(const y of[.79,.55]){mesh(box(.54,.2,.03,.02),'#fbfdfd',.82,y,.48);mesh(cyl(.018,.018,.05,16),M('#c5432a',.4),.82,y,.51).rotation.x=Math.PI/2}
const shell=M('#e6e9e6',.55),dark=M('#2b1118',.5);
mesh(box(1.12,.2,.86,.035),shell,0,1.1,-.06);
const deckLabel=new T.MeshStandardMaterial({roughness:.7});
mesh(box(.46,.11,.02,.02),dark,-.22,1.1,.375);mesh(box(.36,.065,.02,.015),deckLabel,-.22,1.1,.382);
for(let i=0;i<4;i++)mesh(box(.055,.05,.03,.01),i?'#cdd4d3':'#c5432a',.17+i*.075,1.1,.38);
mesh(cyl(.2,.26,.06,40),shell,0,1.225,-.05);
{ const s=shape(1.04,.86,.07),h=shape(W+.03,H+.03,.03);s.holes.push(new T.Path(h.getPoints().reverse()));mesh(ext(s,.12,.02),shell,0,1.65,.29);
  mesh(box(.98,.8,.4,.06),shell,0,1.65,.02);mesh(box(.74,.62,.36,.08),shell,0,1.63,-.3);
  noShade(mesh(new T.PlaneGeometry(W+.05,H+.05),new T.MeshBasicMaterial({color:INK}),0,SC.y,SC.z-.012));
  mesh(cyl(.016,.016,.03,20),M('#c5432a',.4),.42,1.285,.355).rotation.x=Math.PI/2;
  for(let i=0;i<5;i++)mesh(box(.03,.008,.01,.003),dark,-.43+i*.045,1.285,.352)}
const screenMat=new T.MeshBasicMaterial(),screen=noShade(mesh(new T.PlaneGeometry(W,H),screenMat,...SC));
const glass=noShade(mesh(new T.PlaneGeometry(W,H),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:draw(512,384,(c,w,h)=>{c.fillStyle='rgba(70,140,135,.16)';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=6){c.fillStyle='rgba(20,60,58,.07)';c.fillRect(0,y,w,3)}const g=c.createRadialGradient(w/2,h/2,h*.35,w/2,h/2,w*.62);g.addColorStop(0,'rgba(20,50,50,0)');g.addColorStop(1,'rgba(20,50,50,.34)');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.moveTo(0,0);c.lineTo(w*.36,0);c.lineTo(w*.12,h);c.lineTo(0,h);c.fill()})}),SC.x,SC.y,SC.z+.004));
{ const k=group(.02,1.02,.5);k.rotation.x=.05;mesh(slab(.86,.035,.2,.02),shell,0,0,0,k);const g=slab(.05,.022,.04,.008),n=48,im=new T.InstancedMesh(g,M('#fbfdfd',.6),n),m=new T.Matrix4();for(let i=0;i<n;i++){m.setPosition(-.36+(i%12)*.0655,.026,-.065+(i/12|0)*.043);im.setMatrixAt(i,m)}k.add(im);mesh(slab(.05,.024,.04,.008),'#c5432a',.36,.028,.064,k)}
const chai=group(.86,1,.32);mesh(cyl(.075,.06,.15),'#b4d3d1',0,.075,0,chai);noShade(mesh(cyl(.066,.066,.004),'#a5714f',0,.151,0,chai));const ear=mesh(new T.TorusGeometry(.042,.012,10,24),'#b4d3d1',.085,.08,0,chai);
const cat=group(.05,2.09,.02);{const f=M('#d6a585',.95),b=mesh(ball(1),f,.02,.1,0,cat);b.scale.set(.29,.15,.2);cat.b=b;const h=mesh(ball(.115),f,-.25,.1,.1,cat);h.scale.set(1,.88,.95);for(const x of[-.31,-.19]){const e=mesh(new T.ConeGeometry(.04,.075,4),f,x,.205,.09,cat);e.rotation.y=.6}
 for(const x of[-.29,-.21]){const l=noShade(mesh(new T.TorusGeometry(.017,.0045,6,12,Math.PI),dark,x,.108,.205,cat));l.rotation.z=Math.PI}
 cat.t=mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[.24,.08,.05],[.41,.06,.09],[.525,-.05,.11],[.52,-.22,.11],[.57,-.32,.12]].map(p=>new T.Vector3(...p))),30,.034,12),f,0,0,0,cat);mesh(ball(.034),f,.57,-.32,.12,cat)}
const seat=new T.MeshStandardMaterial({roughness:.6}),chair=group();{const st=M('#c9d0d0',.3,.6);mesh(slab(.52,.09,.5,.1),seat,0,.5,0,chair);const b=mesh(box(.46,.42,.08,.1),seat,0,.93,-.25,chair);b.rotation.x=-.12;rod([0,.5,-.22],[0,.8,-.27],.02,st,chair);rod([0,.12,0],[0,.48,0],.03,st,chair);for(let i=0;i<5;i++){const a=i/5*Math.PI*2,x=Math.sin(a)*.27,z=Math.cos(a)*.27;rod([0,.13,0],[x,.07,z],.016,st,chair);mesh(ball(.034,16),dark,x,.034,z,chair)}}

// ---- the odd thing in each room. Each entry: colour, build(group) -> optional animate(t)
const paper='#fbfdfd';
const X={
ads(g){mesh(box(.52,.2,.42,.04),shell,-.95,1.1,0,g);mesh(box(.4,.02,.05,.008),dark,-.95,1.2,.02,g);
  const tx=['#e5a08c','#b4d3d1','#ead08a'].map((k,i)=>draw(180,240,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle=k;c.fillRect(0,h*.8,w,h*.2);c.fillRect(w*.5,h*.3,w*.38,h*.5);c.fillStyle=INK;c.fillRect(14,18,120-i*18,16);c.fillRect(14,42,80,10);c.fillRect(14,h*.86,70,9);c.fillStyle='#fff';for(let a=0;a<4;a++)for(let b=0;b<3;b++)c.fillRect(w*.55+b*20,h*.36+a*24,11,14)}));
  const n=15,p=Array.from({length:n},(_,i)=>mesh(new T.PlaneGeometry(.27,.36),new T.MeshStandardMaterial({map:tx[i%3],side:2,roughness:.8}),0,0,0,g));
  return t=>p.forEach((o,i)=>{const u=(t*.035+i/n)%1,a=u*7+.4,r=.04+u*.95;o.position.set(-.95+Math.sin(a)*r*.6,1.2+u*2.3,-.02+Math.cos(a)*r*.35-u*.5);o.rotation.set(-.2+Math.sin(a)*u*1.1,u*2.2*Math.sin(i),Math.sin(a*1.3)*u*.7);o.scale.setScalar(Math.min(1,u*9)*Math.min(1,(1-u)*7))})},
schools(g){const pot=group(-.92,1,.05,g);mesh(cyl(.2,.14,.26),'#e5a08c',0,.13,0,pot);mesh(cyl(.225,.225,.05),'#e5a08c',0,.26,0,pot);noShade(mesh(cyl(.185,.185,.01),'#4a262b',0,.283,0,pot));
  const leaf=M('#8fb39c',.8),house=(s,x,y,z,r)=>{const h=group(x,y,z,pot);h.scale.setScalar(s);h.rotation.z=r;mesh(box(.5,.3,.3,.012),paper,0,.17,0,h);const roof=new T.Shape([[-.3,0],[.3,0],[0,.2]].map(p=>new T.Vector2(...p)));const rg=ext(roof,.36,.008);mesh(rg,'#c5432a',0,.32,0,h);mesh(box(.09,.16,.02,.006),dark,0,.1,.155,h);for(const q of[-.17,.17])mesh(box(.08,.09,.02,.006),'#b4d3d1',q,.19,.155,h);mesh(cyl(.012,.012,.2,8),dark,0,.6,0,h);mesh(box(.12,.07,.01,.004),'#ead08a',.065,.66,0,h);return h};
  const stem=(...p)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q))),30,.018,10),leaf,0,0,0,pot);
  stem([0,.26,0],[-.05,.5,0],[.04,.75,0],[0,1.02,0]);stem([-.03,.45,0],[-.2,.6,.05],[-.3,.78,.06]);stem([.02,.6,0],[.16,.68,-.04],[.24,.86,-.05]);
  for(const [x,y,z,a]of[[.12,.45,.05,.5],[-.14,.72,0,-.6],[.12,.93,.03,.4],[-.1,.36,.08,-.4]]){const l=mesh(ball(1,20),leaf,x,y,z,pot);l.scale.set(.12,.018,.055);l.rotation.z=a}
  const a=house(1,0,1.02,0,-.03),b=house(.4,-.3,.78,.06,.2),c=house(.3,.24,.86,-.05,-.2);
  return t=>{const s=Math.sin(t*.9);a.rotation.z=-.03+s*.04;b.rotation.z=.2+Math.sin(t*1.1+1)*.08;c.rotation.z=-.2+Math.sin(t*1.3+2)*.08;b.scale.setScalar(.38+Math.sin(t*.7)*.04);c.scale.setScalar(.28+Math.cos(t*.6)*.05)}},
score(g){const pos=[];for(let i=0;i<10;i++){const a=2.5+i*.36,x=-.55+Math.cos(a)*.95,z=-.35-Math.sin(a)*.62+.55,y=1.12+i*.17,m=draw(128,96,(c,w,h)=>{c.fillStyle=i===9?'#c5432a':paper;c.fillRect(0,0,w,h);c.fillStyle=i===9?'#fff':INK;c.font='600 66px "Zilla Slab",serif';c.textAlign='center';c.fillText(i+1,w/2,71)});
   const o=mesh(box(.3,.14,.3,.02),i===9?'#c5432a':paper,x,y,z,g);const f=noShade(mesh(new T.PlaneGeometry(.17,.125),new T.MeshStandardMaterial({map:m,roughness:.8}),0,0,.152,o));pos.push(o.position)}
  const b=mesh(ball(.07),M('#ead08a',.35),0,0,0,g);return t=>{const u=(t*.85)%10,i=u|0,f=u-i,p=pos[i],q=pos[(i+1)%10];if(i===9){b.position.set(p.x,p.y+.14+f*2.2,p.z);b.scale.setScalar(Math.max(.001,1-f*1.2))}else{b.position.lerpVectors(p,q,f);b.position.y+=.14+Math.sin(f*Math.PI)*.26;b.scale.setScalar(i?1:Math.min(1,f*4+.05))}}},
places(g){const p=group(-.82,.55,.05,g),r=M('#c5432a',.35),q=new T.LatheGeometry(new T.SplineCurve([[0,0],[.05,.14],[.12,.42],[.22,.85],[.36,1.2],[.43,1.5],[.42,1.72],[.33,1.92],[.18,2.04],[.001,2.08]].map(v=>new T.Vector2(...v))).getPoints(60),72);mesh(q,r,0,0,0,p);mesh(ball(.17),paper,0,1.55,.31,p);p.rotation.z=.1;
  const ln=new T.MeshBasicMaterial({color:'#b4d3d1',transparent:true,opacity:.75});for(let i=-5;i<=5;i++){const a=noShade(mesh(new T.PlaneGeometry(.018,8),ln,i*.75,.006,0,g));a.rotation.x=-Math.PI/2;const b=noShade(mesh(new T.PlaneGeometry(8,.018),ln,0,.007,i*.75,g));b.rotation.x=-Math.PI/2}
  const rings=[0,1,2].map(i=>{const o=noShade(mesh(new T.RingGeometry(.96,1,64),new T.MeshBasicMaterial({color:'#c5432a',transparent:true,depthWrite:false}),-.88,1.004,.05,g));o.rotation.x=-Math.PI/2;return o});
  for(let i=0;i<7;i++){const a=i*.9,c=mesh(box(.07,.03,.05,.006),'#4a262b',-.88+Math.cos(a)*.22,1.06+(i%3)*.07,.05+Math.sin(a)*.22,g);c.rotation.set(a,a*2,a)}
  return t=>{p.position.y=.55+Math.sin(t*.8)*.025;rings.forEach((o,i)=>{const u=(t*.22+i/3)%1;o.scale.setScalar(.12+u*.3);o.material.opacity=(1-u)*.6})}},
stories(g){const b=group(-.9,1.02,.08,g);b.rotation.y=.28;mesh(slab(.86,.02,.62,.02),'#7f9f9d',0,0,0,b);for(const s of[-1,1]){const p=mesh(slab(.4,.055,.57,.015),paper,s*.205,.045,0,b);p.rotation.z=s*.06;for(let i=0;i<7;i++)noShade(mesh(new T.PlaneGeometry(i%3===2?.18:.29,.01),new T.MeshBasicMaterial({color:'#cdbfc3'}),s*.21,.081+Math.abs(.0)+.004,.06+i*.032-.02,b)).rotation.set(-Math.PI/2,s*.06,0)}
  const d=group(0,.08,-.1,b);for(const x of[-.22,.22])mesh(box(.05,.92,.07,.01),paper,x,.46,0,d);mesh(box(.49,.05,.07,.01),paper,0,.93,0,d);const gl2=noShade(mesh(new T.PlaneGeometry(.4,.9),new T.MeshBasicMaterial({color:'#f6dc93'}),0,.46,-.01,d));
  const h=group(-.195,.01,.03,d);mesh(box(.39,.89,.03,.01),'#c5432a',.195,.45,0,h);for(const y of[.25,.64])mesh(box(.26,.28,.012,.01),'#b23a23',.195,y,.02,h);mesh(ball(.022,16),M('#ead08a',.3,.4),.34,.44,.035,h);
  const l=['a','b','c','?','k','e','m'].map((s,i)=>{const o=noShade(mesh(new T.PlaneGeometry(.15,.15),new T.MeshBasicMaterial({transparent:true,side:2,depthWrite:false,map:draw(96,96,c=>{c.fillStyle=INK;c.font='600 80px "Zilla Slab",serif';c.textAlign='center';c.fillText(s,48,70)})}),0,0,0,d));return o});
  return t=>{h.rotation.y=-.95+Math.sin(t*.5)*.35;l.forEach((o,i)=>{const u=(t*.07+i/7)%1;o.position.set(Math.sin(i*2.1+u*3)*.32*u-.02,.4+u*1.15,.1+u*.35);o.rotation.set(0,Math.sin(t+i)*.5,Math.sin(t*.6+i)*.5);o.material.opacity=Math.sin(u*Math.PI)})}},
news(g){const m=group(-.86,2.05,.05,g),s=draw(1024,512,(c,w,h)=>{c.fillStyle='#f4e6bd';c.fillRect(0,0,w,h);let r=7;const q=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<70;i++){const x=q()*w,y=h*.15+q()*h*.7,k=8+q()*q()*52;c.fillStyle=`rgba(190,164,112,${.16+q()*.25})`;c.beginPath();c.arc(x,y,k,0,7);c.fill();c.fillStyle='rgba(255,250,228,.35)';c.beginPath();c.arc(x+k*.14,y+k*.16,k*.8,0,7);c.fill()}});
  const o=mesh(ball(.6,56),new T.MeshStandardMaterial({map:s,bumpMap:s,bumpScale:3,roughness:.95,emissive:'#f3dfa6',emissiveIntensity:.22}),0,0,0,m);noShade(rod([0,.58,0],[0,4,0],.007,dark,m));mesh(cyl(.05,.07,.08),dark,0,.62,0,m);
  const stars=Array.from({length:9},(_,i)=>{const a=i*2.4,k=mesh(new T.OctahedronGeometry(.035+(i%3)*.013),M('#ead08a',.35),0,0,0,g);k.a=a;return k});
  for(let i=0;i<5;i++){const n=mesh(slab(.4,.014,.28,.01),i%2?paper:'#e4e9e8',-.85+(i%2)*.015,1.01+i*.016,.08,g);n.rotation.y=i*.13-.2}
  return t=>{o.rotation.y=t*.08;m.rotation.z=Math.sin(t*.55)*.05;stars.forEach((k,i)=>{const a=k.a+t*.12;k.position.set(-.86+Math.cos(a)*(.85+(i%3)*.13),2+Math.sin(i*1.7)*.55,.05+Math.sin(a)*.6);k.rotation.y=t+i})}},
watchdog(g,ctx){const d=group(-.95,1.0,.12,g),f=M('#d8dedd',.6);d.rotation.y=.35;const b=mesh(new T.CapsuleGeometry(.15,.3,10,24),f,-.03,.42,-.08,d);b.rotation.x=1.0;for(const x of[-.1,.1]){rod([x,.42,.1],[x,.03,.14],.045,f,d);mesh(ball(.06,18),f,x,.045,.16,d).scale.y=.7;mesh(ball(.12,20),f,x*1.2,.17,-.16,d);mesh(ball(.06,18),f,x*1.3,.045,-.02,d).scale.y=.7}
  const tail=group(0,.2,-.26,d);rod([0,0,0],[0,.25,-.16],.024,f,tail);mesh(ball(.036,14),'#c5432a',0,.25,-.16,tail);
  const c=mesh(new T.TorusGeometry(.12,.022,12,32),'#c5432a',0,.6,.06,d);c.rotation.x=1.2;const h=group(0,.86,.12,d);mesh(box(.5,.4,.32,.06),shell,0,0,0,h);mesh(box(.42,.31,.03,.05),dark,0,0,.16,h);const e=[-.09,.09].map(x=>{const o=noShade(mesh(new T.CircleGeometry(.05,28),new T.MeshBasicMaterial({color:'#bfe3dc'}),x,.03,.18,h));return o});const n=noShade(mesh(new T.PlaneGeometry(.09,.018),new T.MeshBasicMaterial({color:'#bfe3dc'}),0,-.075,.18,h));
  for(const s of[-1,1]){rod([s*.08,.2,0],[s*.2,.42,0],.009,dark,h);mesh(ball(.024,14),'#c5432a',s*.2,.42,0,h)}
  return t=>{h.rotation.y=ctx.x*.6-.1;h.rotation.x=ctx.y*.28;h.rotation.z=Math.sin(t*.5)*.06;tail.rotation.z=Math.sin(t*7)*.45*(.5+.5*Math.sin(t*.6));const k=(t%4.2)<.13?.08:1;e.forEach((o,i)=>{o.scale.y=k;o.position.x=[-.09,.09][i]+ctx.x*.03;o.position.y=.03-ctx.y*.02})}},
reels(g){const pts=[];for(let i=0;i<14;i++){const a=i/14*Math.PI*2;pts.push(new T.Vector3(Math.cos(a)*1.28-.08,1.95-Math.sin(a)*.68+Math.sin(a*3)*.12,-.02+Math.sin(a)*.98))}
  const cv=new T.CatmullRomCurve3(pts,true),n=260,v=[],uv=[],ix=[],up=new T.Vector3();for(let i=0;i<=n;i++){const u=i/n,p=cv.getPointAt(u%1),q=cv.getTangentAt(u%1),k=u*Math.PI*2;up.set(Math.sin(k)*.5,1,Math.cos(k)*.35).cross(q).normalize().cross(q).normalize();const w=.11;v.push(p.x+up.x*w,p.y+up.y*w,p.z+up.z*w,p.x-up.x*w,p.y-up.y*w,p.z-up.z*w);uv.push(u*22,1,u*22,0);if(i<n){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}
  const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setAttribute('uv',new T.Float32BufferAttribute(uv,2));ge.setIndex(ix);ge.computeVertexNormals();
  const tx=draw(192,160,(c,w,h)=>{c.fillStyle=INK;c.fillRect(0,0,w,h);c.fillStyle='#f7fafa';for(let i=0;i<6;i++){c.fillRect(8+i*32,9,16,14);c.fillRect(8+i*32,h-23,16,14)}c.fillStyle='#e6c3cf';c.fillRect(10,34,w-20,h-68);c.fillStyle='#c5432a';c.beginPath();c.arc(66,78,20,0,7);c.fill();c.fillStyle=INK;c.fillRect(112,62,38,64);c.fillStyle='#ead08a';for(let i=0;i<6;i++)c.fillRect(119+(i%2)*14,69+(i/2|0)*17,9,10)});tx.wrapS=T.RepeatWrapping;
  mesh(ge,new T.MeshStandardMaterial({map:tx,side:2,roughness:.45}),0,0,0,g);
  const r=group(-.98,1.27,0,g);for(const z of[-.05,.05]){const s=new T.Shape();s.absarc(0,0,.25,0,Math.PI*2);for(let i=0;i<5;i++){const a=i/5*6.283,p=new T.Path();p.absarc(Math.cos(a)*.145,Math.sin(a)*.145,.055,0,Math.PI*2,true);s.holes.push(p)}mesh(ext(s,.014,.004),M('#c9d0d0',.3,.5),0,0,z,r)}const w=mesh(cyl(.17,.17,.08),dark,0,0,0,r);w.rotation.x=Math.PI/2;
  return t=>{tx.offset.x=-t*.35;r.rotation.z=-t*.7}},
recipes(g){const e=group(-.86,1.005,.36,g),w=M('#ffffff',.25),top=mesh(ball(1),w,0,.02,-.02,e);top.scale.set(.43,.045,.3);const t2=mesh(ball(1),w,.2,.015,-.16,e);t2.scale.set(.24,.035,.18);
  const lip=mesh(new T.CapsuleGeometry(.045,.56,10,24),w,0,.0,.268,e);lip.rotation.z=Math.PI/2;const dr=[[-.26,.16,.05],[-.13,.42,.062],[.0,.24,.05],[.12,.6,.066],[.25,.2,.048]].map(([x,l,r],i)=>{const k=group(x,0,.285,e),c=mesh(cyl(r*1.05,r*.8,1,24),w,0,-.5,0,k),b=mesh(ball(r,24),w,0,0,0,k);b.scale.set(1.02,1.3,1.02);return{k,c,b,l,i}});
  const y=mesh(ball(1),M('#eeb850',.18),.02,.05,.06,e);y.scale.set(.155,.095,.15);
  const p=group(-1.0,2.15,-.1,g);mesh(new T.LatheGeometry([[0,0],[.28,0],[.34,.07],[.35,.07],[.29,-.02],[0,-.02]].map(v=>new T.Vector2(...v)),48),M('#3a2a2e',.35,.4),0,0,0,p);p.children[0].material.side=2;const hn=mesh(new T.CapsuleGeometry(.03,.42,8,16),'#c5432a',-.55,.07,0,p);hn.rotation.z=Math.PI/2-.1;
  return t=>{dr.forEach(({k,c,b,l,i})=>{const q=l*(1+Math.sin(t*.5+i*1.7)*.18);c.scale.y=q;c.position.y=-q/2;b.position.y=-q});y.position.y=.05+Math.sin(t*.9)*.006;p.position.y=2.15+Math.sin(t*.7)*.06;p.rotation.set(.75+Math.sin(t*.4)*.08,.4,.35)}}
};
const ctx={x:0,y:0};
const rooms=caps.map((c,i)=>{const id=c.dataset.id,g=group();const an=X[id]?.(g,ctx);return{id,g,an,colour:new T.Color(c.dataset.c||'#c5432a'),az:(i%2?-1:1)*(i?.5:.42)}});
const pose=(i,t)=>{ // the chair obeys gravity only in the first room
  if(!i){chair.position.set(innerWidth<=860?.95:.35,0,innerWidth<=860?1.05:1.25);chair.rotation.set(0,Math.PI+.5,0);return}
  const s=i%2?1:-1;chair.position.set(1.6,1.75+Math.sin(t*.5+i)*.09,-.35);chair.rotation.set(2.5+i*.7+Math.sin(t*.23)*.25,t*.12+i,.5*s+Math.sin(t*.31)*.2)};

// ---- cameras
const cam=new T.PerspectiveCamera(30,1,.02,40),tc=new T.PerspectiveCamera(30,S,.02,40),V=()=>new T.Vector3();
let tanV=Math.tan(Math.PI/12),tanH=1;const start=(i)=>{const r=rooms[i],tall=innerWidth<=860,D=Math.max(7,(!tall?2.25:tanH<.2?1.8:2.5)/tanH),a=r.az+ctx.x*.13,e=.2+ctx.y*.06;return{d:D,dir:V().set(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)),look:V().set(-.02,!tall?1.02:tanH<.2?.42:tanH>.4?1.3:1.12,0).addScaledVector(V().set(Math.cos(a),0,-Math.sin(a)),!tall?.42:tanH>.4?-.95:0)}};
const place=(c,i,e)=>{const s=start(i),d1=W/2/tanH<H/2/tanV?W/2/tanH:H/2/tanV,k=e,dir=s.dir.lerp(V().set(0,0,1),k*k*(3-2*k)).normalize(),d=Math.exp(Math.log(s.d)*(1-k)+Math.log(d1)*k),f=Math.min(1,k*1.35),g=f*f*(3-2*f);c.position.copy(SC).addScaledVector(dir,d);c.lookAt(s.look.lerp(SC,g))};
const RT=(n,m)=>{const r=new T.WebGLRenderTarget(n,Math.round(n/S),{type:T.HalfFloatType,samples:4,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});r.texture.anisotropy=8;return r};
const rt=[RT(1024),RT(640),RT(256),RT(640)],main=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4});
const flat=new T.Scene(),flatCam=new T.OrthographicCamera(-1,1,1,-1,0,1);flat.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:main.texture,depthTest:false})));
const size=()=>{const w=stage.clientWidth,h=stage.clientHeight;gl.setPixelRatio(Math.min(devicePixelRatio,1.75));gl.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();tanH=tanV*cam.aspect;main.setSize(canvas.width,canvas.height);
  const v=cam.aspect>S?tanH/S:tanV;tc.fov=2*Math.atan(v)*180/Math.PI;tc.updateProjectionMatrix();const n=Math.min(2048,Math.round((cam.aspect>S?w:h*S)*gl.getPixelRatio()));rt[0].setSize(n,Math.round(n/S))};
const shoot=(i,t,c,map,to,op)=>{rooms.forEach((r,j)=>r.g.visible=j===i);const r=rooms[i];r.an?.(t);seat.color.copy(r.colour);deckLabel.color.copy(r.colour);pose(i,t);screenMat.map=map;screenMat.color.set(map?'#fff':'#e8efee');screenMat.needsUpdate=true;glass.material.opacity=op;gl.setRenderTarget(to);gl.render(world,c)};
let seen=true,mx=0,my=0,here=0,peek=-1,trip=null,wait=-1,lean=0;const wrap=i=>i%N,LONG=1700;
const label=()=>{caps.forEach((c,j)=>c.classList.toggle('on',!trip&&j===here));tapes.forEach((b,j)=>j===(trip?trip.to:here)?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))};
const land=j=>{here=j;trip=null;peek=-1;lean=0;try{sessionStorage.room=j}catch{}label();if(wait>=0){const w=wait;wait=-1;go(w)}};
const go=j=>{if(trip){wait=j;return}if(j===here)return;peek=-1;if(calm){land(j);frame(0);return}
  trip=j>here?{front:here,back:j,to:j,dir:1}:{front:j,back:here,to:j,dir:-1};trip.from=trip.dir>0?lean:0;trip.t0=trip.dir>0?performance.now():0;label()};
tapes.forEach((b,j)=>{b.onclick=()=>go(j);const on=()=>{peek=j===here?-1:j;if(calm)frame(0)},no=()=>{peek=-1;if(calm)frame(0)};b.onpointerenter=on;b.onpointerleave=no;b.onfocus=on;b.onblur=no});
sec.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const j=+b.dataset.go;go(j);tapes[j].focus({preventScroll:true})});
try{const j=+sessionStorage.room;if(j>0&&j<N)here=j}catch{}label();
const frame=now=>{
  const t=calm?6:now/1000;let i=here,next=peek>=0?peek:wrap(here+1),e=0;
  // pointing at a tape leans the camera in; before climbing out, it leans back first
  lean+=((peek>=0&&!trip?.24:0)-lean)*(trip?.22:.09);if(trip&&!trip.t0&&lean<.004){lean=0;trip.t0=performance.now()}
  if(!trip||!trip.t0)e=calm?0:lean;
  else{const u=Math.min(1,Math.max(0,(performance.now()-trip.t0)/LONG)),k=u*u*u*(u*(u*6-15)+10);i=trip.front;next=trip.back;e=trip.dir>0?trip.from+(1-trip.from)*k:1-k;if(u===1){land(trip.to);i=here;next=wrap(here+1);e=0}}
  ctx.x+=(mx-ctx.x)*.05;ctx.y+=(my-ctx.y)*.05;
  cat.b.scale.y=.15+Math.sin(t*1.5)*.006;cat.t.rotation.z=Math.sin(t*.8)*.03;
  const a=next,b=wrap(next+1),c=wrap(next+2);
  // rooms deeper inside are tiny, so they are redrawn less often; the next room gets full detail only once it is close
  const id=i*99+next,fresh=id!==drawn||calm;drawn=id;tick++;const near=e>.12?rt[0]:rt[3],was=held;held=near;
  if(fresh||tick%6===0){place(tc,c,0);shoot(c,t,tc,null,rt[2],1)}
  if(fresh||tick%3===1){place(tc,b,0);shoot(b,t,tc,rt[2].texture,rt[1],1)}
  if(fresh||near!==was||e>.9||tick%2===0){place(tc,a,0);shoot(a,t,tc,rt[1].texture,near,1)}
  place(cam,i,e);shoot(i,t,cam,near.texture,main,1-e);gl.setRenderTarget(null);gl.render(flat,flatCam);ready()};
let first=1,drawn=-1,tick=0,held;const ready=()=>{if(first){first=0;canvas.classList.add('in')}};
size();const again=()=>{size();if(calm)frame(0)};new ResizeObserver(again).observe(stage);
new IntersectionObserver(x=>{seen=x[0].isIntersecting}).observe(stage);
if(matchMedia('(hover:hover)').matches&&!calm)addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
if(calm){document.fonts.ready.then(()=>frame(0))}
else document.fonts.load('600 40px "Zilla Slab"').finally(()=>gl.setAnimationLoop(n=>{if(seen)frame(n)}));
const ray=new T.Raycaster(),hit=e=>{const r=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.x)/r.width*2-1,1-(e.clientY-r.y)/r.height*2),cam);return ray.intersectObject(screen).length>0};
canvas.addEventListener('pointermove',e=>canvas.style.cursor=hit(e)?'pointer':'');
canvas.addEventListener('click',e=>{if(hit(e))go(wrap(here+1))});
canvas.addEventListener('webglcontextlost',plain);
}).catch(x=>{console.warn('3D room unavailable:',x);plain()});
})();
