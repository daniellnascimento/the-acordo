/* ---------- render ---------- */
const cv=$('c'), R=new THREE.WebGLRenderer({canvas:cv,antialias:true}); R.setPixelRatio(Math.min(devicePixelRatio||1,2));
const LOWH=300; let rt;
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x07080a);
const post=new THREE.Scene(), pcam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const pmat=new THREE.ShaderMaterial({uniforms:{t:{value:null},res:{value:new THREE.Vector2()}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position,1.);}',
 fragmentShader:'uniform sampler2D t;uniform vec2 res;varying vec2 v;float b(vec2 p){int x=int(mod(p.x,4.)),y=int(mod(p.y,4.));int i=x+y*4;float m[16];m[0]=0.;m[1]=8.;m[2]=2.;m[3]=10.;m[4]=12.;m[5]=4.;m[6]=14.;m[7]=6.;m[8]=3.;m[9]=11.;m[10]=1.;m[11]=9.;m[12]=15.;m[13]=7.;m[14]=13.;m[15]=5.;for(int k=0;k<16;k++){if(k==i)return m[k]/16.;}return 0.;}void main(){vec3 c=texture2D(t,v).rgb;c+=(b(v*res)-.5)/28.;c=floor(c*28.)/28.;gl_FragColor=vec4(c,1.);}'});
post.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),pmat));
let VIEW=11.5, ZOOM=1; const camT=new THREE.Vector3(0,0,-.5), CAMOFF=new THREE.Vector3(14,13,14), cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,100); cam.position.set(14,13,14); cam.lookAt(0,0,-.5);
function resize(){ const w=innerWidth,h=innerHeight,a=w/h, VIEW0=VIEW; VIEW=11.5*ZOOM; R.setSize(w,h,false); const lw=Math.round(LOWH*a); rt?.dispose(); rt=new THREE.WebGLRenderTarget(lw,LOWH,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter}); pmat.uniforms.t.value=rt.texture; pmat.uniforms.res.value.set(lw,LOWH);
  PORTRAIT=a<1; const v=PORTRAIT?11*ZOOM/a:a<1.5?VIEW*1.1:VIEW; cam.left=-v*a/2;cam.right=v*a/2;cam.top=v/2;cam.bottom=-v/2;cam.updateProjectionMatrix(); VIEW=VIEW0; }
let PORTRAIT=false;
function M(color,emissive=0,ei=1){ return new THREE.MeshLambertMaterial({color,emissive,emissiveIntensity:ei,flatShading:true}); }
function box(w,h,d,mat,x,y,z,parent=scene){ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat); m.position.set(x,y,z); parent.add(m); return m; }
function cyl(r,h,mat,x,y,z,seg=8){ const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,seg),mat); m.position.set(x,y,z); scene.add(m); return m; }

/* ---------- o lounge, sem teto, visto de cima ---------- */
const W=16,D=10,H=3, colliders=[], solid=(x,z,w,d,n)=>colliders.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,n});
box(W,.2,D,M(0x3a3d42),0,-.1,0);
for(let i=-7;i<=7;i+=2)box(.03,.01,D,M(0x2c2f33),i,.01,0);
for(let j=-4;j<=4;j+=2)box(W,.01,.03,M(0x2c2f33),0,.01,j);
box(W,H,.25,M(0x2b2e33),0,H/2,-D/2-.12); box(.25,H,D+.25,M(0x34373c),-W/2-.12,H/2,-.12);
box(W,.12,.28,M(0xe8358a,0xe8358a,.8),0,H-.06,-D/2-.05);                  // faixa rosa no topo da parede
box(W,.1,.1,M(0x8a1c1c),0,H-.35,-D/2+.08); box(.1,.1,D,M(0x8a1c1c),-W/2+.08,H-.35,0); // tubulação vermelha
box(.08,1.9,5.6,M(0x10161e),-W/2+.03,1.6,0); box(.06,1.7,5.4,M(0x1d4fa0,0x0b2a66,.35),-W/2+.07,1.6,0);   // quadro de avisos
{const cs=[0xffe066,0xfba0b1,0x7fe3da,0xffffff,0xffb36b]; let sd=7; const rnd=()=>{sd=(sd*9301+49297)%233280;return sd/233280;}; for(let k=0;k<54;k++){const pol=k%9===0, n=box(.02,pol?.36:.2,pol?.3:.2,M(pol?0xf4f1ea:cs[k%5],pol?0:cs[k%5],.15),-W/2+.12,.9+rnd()*1.35,-2.5+rnd()*5); n.rotation.x=(rnd()-.5)*.4;} }
// porta automática de vidro, aberta, dando pro hall do elevador (saída)
box(3.7,2.45,.04,M(0x2a2e34,0x0a0c0e,.3),6,1.22,-D/2+.03);                 // parede do hall
const steel=M(0x9aa3ad,0x20262c,.6); box(1.5,2.1,.03,steel,6,1.05,-D/2+.06); box(.02,2.1,.04,M(0x30363c),6,1.05,-D/2+.075);   // portas do elevador
box(1.7,.08,.04,steel,6,2.15,-D/2+.06); box(.08,2.1,.04,steel,5.21,1.05,-D/2+.06); box(.08,2.1,.04,steel,6.79,1.05,-D/2+.06);
box(.34,.1,.03,new THREE.MeshBasicMaterial({color:0xff7f3a}),6,2.32,-D/2+.06);        // mostrador do andar
const elevBtn=box(.07,.07,.03,new THREE.MeshBasicMaterial({color:0x7fffe8}),7.05,1.15,-D/2+.06); box(.12,.22,.02,M(0x555c64),7.05,1.15,-D/2+.05);
const alu=M(0x8a929c,0x1a1f24,.5); box(3.9,.26,.16,alu,6,2.55,-D/2+.1); box(.1,2.5,.16,alu,4.1,1.25,-D/2+.1); box(.1,2.5,.16,alu,7.9,1.25,-D/2+.1); box(3.9,.05,.16,alu,6,.02,-D/2+.1);
const glassM=new THREE.MeshLambertMaterial({color:0x9fe8e2,emissive:0x0b3f3c,emissiveIntensity:.5,transparent:true,opacity:.3,flatShading:true});
const doorL=box(1.84,2.38,.04,glassM,5.07,1.21,-D/2+.12), doorR=box(1.84,2.38,.04,glassM,6.93,1.21,-D/2+.12);
[doorL,doorR].forEach((d,i)=>{ const e=new THREE.Mesh(new THREE.BoxGeometry(.04,2.38,.06),alu); e.position.x=i?-.9:.9; d.add(e); const s=new THREE.Mesh(new THREE.BoxGeometry(1.7,.05,.05),new THREE.MeshBasicMaterial({color:0xcfffff,transparent:true,opacity:.25})); s.position.y=.2; d.add(s); });
box(.14,.06,.04,new THREE.MeshBasicMaterial({color:0x2aff8a}),6,2.55,-D/2+.19);
let doorOpen=.55;
{ const cv=document.createElement('canvas'); cv.width=256; cv.height=64; const g=cv.getContext('2d'); g.fillStyle='#0a3d22'; g.fillRect(0,0,256,64); g.fillStyle='#3dff8f'; g.font='600 34px "Rethink Sans",sans-serif'; g.textBaseline='middle'; g.fillText('Saída',62,33);
  g.beginPath(); g.moveTo(200,20); g.lineTo(228,32); g.lineTo(200,44); g.closePath(); g.fill(); g.fillRect(176,28,26,8);
  g.strokeStyle='#3dff8f'; g.lineWidth=3; g.strokeRect(14,14,34,36); g.beginPath(); g.moveTo(31,14); g.lineTo(31,50); g.stroke(); g.beginPath(); g.moveTo(22,26); g.lineTo(26,22); g.lineTo(30,26); g.moveTo(32,38); g.lineTo(36,42); g.lineTo(40,38); g.stroke();
  const t=new THREE.CanvasTexture(cv); t.magFilter=THREE.NearestFilter; const s=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.3),new THREE.MeshBasicMaterial({map:t})); s.position.set(6,2.86,-D/2+.12); scene.add(s); }
const exitFloor=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.1),new THREE.MeshBasicMaterial({color:0xe8358a,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false})); exitFloor.rotation.x=-Math.PI/2; exitFloor.position.set(6,.02,-4.2); scene.add(exitFloor);

const teal=M(0x00b7ac,0x003a37,.4);
box(1,.45,3.2,teal,-4.4,.32,0); box(.3,.8,3.2,teal,-4.8,.75,0); box(1,.65,.3,teal,-4.4,.5,-1.55); box(1,.65,.3,teal,-4.4,.5,1.55); solid(-4.5,0,1.2,3.4,'sofá');
box(5,.02,3.4,M(0x4a4d52),-1.4,.02,-1.4);
cyl(.5,.45,M(0x2840a0),-1,.23,-1.4); solid(-1,-1.4,1,1);
cyl(.4,.45,teal,.4,.23,-.6); solid(.4,-.6,.8,.8);
cyl(.45,.45,M(0x2840a0),-2.6,.23,.1); solid(-2.6,.1,.9,.9);
const wood=M(0x5a2716), woodD=M(0x2a120a), piano=new THREE.Group(); scene.add(piano); piano.position.set(-3,0,-4.45);
box(2,1.3,.6,wood,0,.65,0,piano); box(2,.08,.75,woodD,0,1.32,.08,piano); box(1.8,.06,.25,M(0xeeeeee),0,.95,.36,piano);
for(let i=0;i<14;i++)box(.04,.04,.14,M(0x111111),-.8+i*.125,.99,.3,piano);
box(.5,.45,.4,woodD,0,.22,.9,piano); solid(-3,-4.3,2.1,.9,'piano'); solid(-3,-3.5,.6,.5);
const pianoSpot=new THREE.Vector3(-3,0,-3.3);
const glow=new THREE.Mesh(new THREE.TorusGeometry(1.1,.04,4,24),new THREE.MeshBasicMaterial({color:0x00b7ac,transparent:true,opacity:.6})); glow.rotation.x=Math.PI/2; glow.position.set(-3,.05,-3.6); scene.add(glow);
cyl(.35,.6,teal,-6.9,.3,-4.2,6); for(let i=0;i<7;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.12,1.2,4),M(0x2f9a4a));c.position.set(-6.9+Math.sin(i)*.25,1.1,-4.2+Math.cos(i)*.25);c.rotation.z=Math.sin(i*2)*.5;scene.add(c);} solid(-6.9,-4.2,.8,.8);
box(2.6,1,1,M(0xd9d6cf),5,.5,2.4); box(2.8,.06,1.2,M(0xf2efe8),5,1.02,2.4); solid(5,2.4,2.8,1.2,'cozinha');
const STEAM=[]; // vapor da máquina de café (animado no loop)
{ const K=scene, st=M(0xe2e6ec,0x6a707a,.45), blk=M(0x141518), F=2.64;
  box(.62,.03,.46,M(0x5a6068),4.75,1.065,2.4); box(.5,.02,.34,M(0x2a2e33),4.75,1.07,2.4); cyl(.03,.32,st,4.75,1.22,2.2,8); box(.04,.04,.2,st,4.75,1.37,2.28);
  box(.52,.32,.38,M(0xe9e6df),3.98,1.21,2.4); box(.34,.24,.02,M(0x10151a,0x00b7ac,.3),3.92,1.21,2.6); box(.06,.2,.02,M(0x2a2d32),4.18,1.21,2.6);
  // máquina de café espresso, de frente pra câmera
  box(.62,.72,.44,st,5.8,1.41,2.4); box(.66,.07,.48,blk,5.8,1.8,2.4); box(.6,.08,.18,blk,5.8,1.1,F-.05);
  box(.4,.12,.02,new THREE.MeshBasicMaterial({color:0x00b7ac}),5.8,1.66,F-.01); box(.06,.06,.02,new THREE.MeshBasicMaterial({color:0xe8358a}),5.56,1.66,F-.01); box(.06,.06,.02,new THREE.MeshBasicMaterial({color:0xe8358a}),6.04,1.66,F-.01);
  cyl(.09,.1,blk,5.8,1.5,F+.04,12); box(.32,.06,.06,blk,5.8,1.47,F+.12); box(.07,.07,.12,M(0xe8358a),5.97,1.47,F+.2);
  cyl(.08,.12,M(0xe8358a,0x3a0a1e,.3),5.8,1.2,F+.04,12); box(.03,.07,.05,M(0xe8358a),5.9,1.21,F+.04);
  box(.03,.22,.03,st,6.15,1.35,F+.05); 
  for(let i=0;i<4;i++){ cyl(.055,.09,M([0xe8358a,0xf2efe8,0x00b7ac,0xe8a43a][i]),5.55+i*.17,1.89,2.4,8); }
  box(.2,.28,.12,M(0x6a4a2a),6.3,1.21,2.45); box(.14,.06,.13,M(0xe8a43a),6.3,1.28,2.45);
  STEAM.length=0; for(let i=0;i<4;i++){ const m=new THREE.Mesh(new THREE.BoxGeometry(.06,.06,.06),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false})); m.position.set(5.8,1.3,F+.04); K.add(m); STEAM.push(m); }
  box(.82,2.1,.72,M(0xdfe3e8,0x111111,.05),7.25,1.05,2.4); box(.8,.02,.02,M(0x9aa0a8),7.25,1.4,2.77); box(.04,.5,.04,M(0x8a9098),6.95,1.7,2.78); box(.04,.4,.04,M(0x8a9098),6.95,.95,2.78); solid(7.25,2.4,.9,.8,'geladeira');
}
for(let i=0;i<3;i++){box(.35,.7,.35,M(0x222428),4.1+i*.9,.35,3.4);}
scene.add(new THREE.AmbientLight(0x8090a0,2.2)); scene.add(new THREE.HemisphereLight(0xbfefff,0x302830,1.4));
const PL=(c,i,x,y,z)=>{const l=new THREE.PointLight(c,i,0,1);l.position.set(x,y,z);scene.add(l);};
PL(0xd8fff8,14,0,3,0); PL(0xd8fff8,10,-4,3,-2); PL(0xe8358a,12,6,2,-3); PL(0x00b7ac,10,-6,1.5,0); PL(0xffb060,9,-3,2.9,-2.2); PL(0xe8f0ff,8,5,2.6,2.2);
const beacon=new THREE.Mesh(new THREE.ConeGeometry(.25,.5,4),new THREE.MeshBasicMaterial({color:0xe8358a})); beacon.rotation.x=Math.PI; scene.add(beacon); beacon.visible=false;
cyl(.22,.5,M(0x2a2d32),3.4,.25,3.9,8); solid(3.4,3.9,.5,.5);                                   // lixeira
const laraArrow=new THREE.Mesh(new THREE.ConeGeometry(.16,.36,4),new THREE.MeshBasicMaterial({color:0xe8358a,transparent:true})); laraArrow.rotation.x=Math.PI; scene.add(laraArrow);
const marks=new THREE.Group(); for(let i=0;i<4;i++){const m=box(1.1,.012,.05,M(0xb8b2a6),-1.45,.015,-4.05+i*.12,marks);m.rotation.y=.08*i;} scene.add(marks); marks.visible=false;

/* ---------- personagens, proporção estilo Habbo ---------- */
function person(c,parent=scene){ const g=new THREE.Group(),legs=[],arms=[], ww=c.w||.5;
  for(const s of[-1,1]){const l=new THREE.Group();l.position.set(.12*s,.62,0);box(.19,.62,.22,M(c.pants),0,-.31,0,l);box(.21,.1,.32,M(c.shoes),0,-.62,.05,l);g.add(l);legs.push(l);}
  box(ww,.58,.3,M(c.shirt),0,.92,0,g);
  if(c.cardigan){box(ww+.04,.56,.32,M(c.cardigan),0,.92,-.01,g);box(.16,.52,.04,M(c.shirt),0,.94,.16,g);}
  for(const s of[-1,1]){const a=new THREE.Group();a.position.set((ww/2+.07)*s,1.17,0);box(.13,.3,.15,M(c.cardigan||c.shirt),0,-.15,0,a);box(.11,.26,.13,M(c.skin),0,-.42,0,a);g.add(a);arms.push(a);}
  box(.44,.46,.42,M(c.skin),0,1.48,0,g);
  box(.47,.09,.45,M(c.hair),0,1.745,-.01,g);
  // homem: nuca curta, ombros largos e queixo marcado; mulher de cabelo longo: mechas dos lados do rosto
  if(c.male){ box(.47,.18,.1,M(c.hair),0,1.66,-.2,g); for(const s of[-1,1])box(.05,.14,.08,M(c.hair),.225*s,1.62,-.02,g); box(ww+.12,.12,.32,M(c.cardigan||c.shirt),0,1.16,0,g); if(c.stubble){ box(.4,.05,.03,M(c.stubble),0,1.28,.215,g); for(const s of[-1,1])box(.05,.12,.03,M(c.stubble),.19*s,1.33,.212,g); } }
  else { box(.47,c.long?.62:.26,.1,M(c.hair),0,c.long?1.36:1.6,-.2,g); if(c.long)for(const s of[-1,1])box(.08,.5,.16,M(c.hair),.25*s,1.42,-.02,g); }
  for(const s of[-1,1]){box(.07,.08,.02,M(0xffffff),.1*s,1.52,.215,g);box(.04,.05,.02,M(0x111111),.1*s,1.51,.225,g);}
  box(.12,.03,.02,M(c.lips||0x8a4a3a),0,1.36,.215,g);
  // óculos: só a armação, pra os olhos aparecerem
  if(c.glasses){ const fr=M(0x2a1a10); for(const s of[-1,1]){ box(.16,.022,.02,fr,.1*s,1.575,.235,g); box(.16,.022,.02,fr,.1*s,1.465,.235,g); box(.022,.11,.02,fr,.1*s-.08,1.52,.235,g); box(.022,.11,.02,fr,.1*s+.08,1.52,.235,g); } box(.05,.02,.02,fr,0,1.55,.235,g); }
  if(c.headset)box(.46,.05,.06,M(0x111111),0,1.25,.1,g);
  if(c.hoops)for(const s of[-1,1])box(.05,.1,.05,M(0xd4a63a,0x6a4a10,.6),.23*s,1.36,0,g);
  if(c.cap){box(.5,.13,.48,M(c.cap),0,1.79,0,g);box(.5,.04,.26,M(c.cap),0,1.73,.32,g);}
  if(c.beard){box(.42,.07,.05,M(c.hair),0,1.27,.21,g);box(.06,.18,.05,M(c.hair),-.19,1.36,.2,g);box(.06,.18,.05,M(c.hair),.19,1.36,.2,g);}
  if(c.messy)for(let i=0;i<7;i++)box(.13,.13,.13,M(c.hair),-.18+(i%4)*.12,1.86+(i%2)*.05,-.12+((i*7)%3)*.1,g).rotation.set(i,i*2,i);
  if(c.bob){box(.5,.36,.46,M(c.hair),0,1.56,-.03,g);box(.5,.1,.1,M(c.hair),0,1.72,.2,g);}
  // cabelos: cada um com o seu
  if(c.wavy){box(.49,.07,.46,M(c.hair),0,1.83,0,g);box(.38,.08,.06,M(c.hair),.05,1.72,.22,g);box(.1,.08,.1,M(c.hair),-.16,1.86,.12,g).rotation.y=.5;}
  if(c.bun){box(.22,.2,.22,M(c.hair),0,1.98,-.1,g);for(const s of[-1,1])box(.08,.26,.12,M(c.hair),.24*s,1.55,.05,g);}
  if(c.slick){box(.48,.07,.46,M(c.hair),.02,1.84,-.02,g);box(.06,.05,.44,M(c.hair),-.12,1.88,-.02,g);}
  if(c.pixie){box(.46,.08,.12,M(c.hair),.05,1.79,.19,g).rotation.z=-.15;box(.48,.12,.44,M(c.hair),0,1.81,-.02,g);}
  if(c.curls)for(let i=0;i<6;i++)box(.12,.12,.12,M(c.hair),(i%2?.24:-.24),1.66-i*.1,.04-(i%3)*.06,g).rotation.set(i,i,0);
  // roupa e corpo
  if(c.belly)box(ww-.06,.32,.08,M(c.shirt),0,.84,.17,g);
  if(c.collar){box(.34,.07,.08,M(c.collar),0,1.2,.13,g);box(.06,.16,.02,M(c.collar),0,1.1,.16,g);}
  if(c.lanyard){box(.03,.3,.02,M(c.lanyard),-.06,1.02,.16,g);box(.03,.3,.02,M(c.lanyard),.06,1.02,.16,g);box(.12,.16,.02,M(0xf2f2f2),0,.82,.17,g);}
  if(c.bomber){box(ww+.06,.1,.34,M(c.bomber),0,.66,0,g);box(.3,.07,.34,M(0x111111),0,1.2,0,g);}
  if(c.badge)box(.1,.14,.02,M(0xffffff),.12,.82,.17,g);
  if(c.gecko)box(.08,.05,.02,M(0x2fbf4a),.14,1.06,.16,g);
  g.scale.set(1.35,1.35*(c.h||1),1.35); parent.add(g); return {g,legs,arms}; }
const caio=person({shirt:0x00b7ac,pants:0x1a2240,shoes:0xeeeeee,skin:0xc99a74,hair:0x4a2e1c,wavy:1,belly:1,male:1,h:.98,w:.66});
caio.g.position.set(-4.5,0,2.6); caio.g.rotation.y=Math.PI*.8;
const lara=person({shirt:0xf2f2ee,cardigan:0x5f7a2a,pants:0x2b2f38,shoes:0xeeeeee,skin:0xc98d62,hair:0x5a341c,bun:1,curls:1,glasses:1,headset:1,hoops:1,lips:0xb02a2a,w:.56,belly:1});
{ const ch=M(0xe8358a,0x3a0a1e,.25), chD=M(0xa02060); box(.9,.42,.8,ch,2.9,.21,-4.05); box(.9,.85,.22,chD,2.9,.62,-4.42); box(.16,.6,.8,chD,2.43,.38,-4.05); box(.16,.6,.8,chD,3.37,.38,-4.05); solid(2.9,-4.1,1.1,1); }
lara.g.position.set(2.9,0,-3.98);
function sitLara(on){ lara.seated=on; lara.g.position.y=on?-.17:0; lara.g.rotation.y=0; lara.legs.forEach(l=>l.rotation.x=on?-Math.PI/2.15:0); lara.arms.forEach(a=>a.rotation.x=on?-.95:0);
  if(!lara.lap){ const g=new THREE.Group(); box(.44,.03,.3,M(0x2a2d32),0,0,0,g); const sc=box(.44,.3,.02,M(0x0b2a2c,0x00b7ac,.55),0,.15,.16,g); sc.rotation.x=-.25; g.position.set(0,.86,.42); lara.g.add(g); lara.lap=g; } lara.lap.visible=on; }
sitLara(true);
resize(); addEventListener('resize',resize);
let pinch0=0, zoom0=1;
cv.addEventListener('touchstart',e=>{ if(e.touches.length===2){ pinch0=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY); zoom0=ZOOM; } },{passive:true});
cv.addEventListener('touchmove',e=>{ if(S.state!=='play'||e.touches.length!==2||!pinch0)return; e.preventDefault(); const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY); ZOOM=Math.min(1.25,Math.max(.55,zoom0*pinch0/d)); resize(); },{passive:false});
cv.addEventListener('touchend',()=>{ pinch0=0; });
cv.addEventListener('wheel',e=>{ if(S.state!=='play')return; e.preventDefault(); ZOOM=Math.min(1.25,Math.max(.55,ZOOM*(1+Math.sign(e.deltaY)*.08))); resize(); },{passive:false});
function camFollow(){ const p=caio.g.position, k=PORTRAIT?1:Math.max(0,Math.min(1,(1-ZOOM)/.45)); const tx=p.x*k, tz=(p.z*k)+(-.5)*(1-k); camT.x+=(tx-camT.x)*.08; camT.z+=(tz-camT.z)*.08; cam.position.copy(camT).add(CAMOFF); cam.lookAt(camT); }
const LOUNGE_COLL=colliders.filter(c=>c.n!=='lara'); // o lounge volta no capítulo 5
wallSign(scene,'8º andar · Lounge',-.4,2.45,-D/2+.1,1.5,0,'#ff9ad0');
