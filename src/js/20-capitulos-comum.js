/* ================= capítulos 3, 4 e 5 · infraestrutura comum ================= */
Object.assign(ITEMS,{
  gravacao:{n:'Gravação da câmera 03',img:'art/re_gravacao.jpg',d:'Sexta, 14/03, 21h46. Alguém entra na sala de reunião depois do Victor. Manga de blazer caramelo. Uma bolsa no ombro.'},
  proposta:{n:'Proposta comercial',img:'art/re_proposta.jpg',d:'Licenças e consultoria. Na margem, a lápis, letra redonda: "Se o Projeto Eclipse for descoberto, ninguém estará protegido."'},
  servidor:{n:'Registros originais',img:'art/re_servidor.jpg',d:'Do servidor secundário da Elisa. Às 3h08 não foi ela: "acesso remoto · dispositivo não cadastrado · rede da Vértice".'},
  eclipse:{n:'Projeto Eclipse',img:'art/re_eclipse.jpg',d:'Dossiê do Victor. A transferência de R$ 8,7 milhões dividida em três autorizações: a exceção do Victor, o acordo do Caio e uma credencial usada às 3h12.'},
  procuracao:{n:'Procuração da Vértice',img:'art/re_procuracao.jpg',d:'Vértice Participações S.A. Assinada por B. Ferraz em 02/02/2026.'}});
setTimeout(()=>{ ['gravacao','proposta','servidor','eclipse','procuracao'].forEach(k=>{ const im=new Image(); im.src=ITEMS[k].img; ITEM_CACHE.push(im); }); ['cut_monitores','cut_victor','piano_lado','end_verdade','end_continua','end_cumplice'].forEach(k=>{ const im=new Image(); im.src='art/'+k+'.jpg'; ITEM_CACHE.push(im); }); },4000);
PIC['Victor']=PIC['Victor']||'art/f_gustavo.jpg'; PIC['Victor (áudio)']=PIC['Victor']; PIC['Victor (vídeo)']=PIC['Victor'];
const SC={}; let baseHidden=false; const LOUNGE_OBJ=[];
function showLounge(){ LOUNGE_OBJ.forEach(o=>o.visible=true); }
function enterScene(key,build){
  if(!baseHidden){ baseHidden=true; sitLara(false); const keep=new Set([caio.g,lara.g,beacon,laraArrow,OF]); extras.forEach(e=>keep.add(e.g)); const glSet=new Set(Object.values(GL)); scene.children.forEach(o=>{ if(!keep.has(o)&&!o.isLight&&o.visible){ o.visible=false; if(!glSet.has(o)&&!(o.userData&&o.userData.hs))LOUNGE_OBJ.push(o); } }); }
  OF.visible=false; for(const k in SC)SC[k].g.visible=false; for(const k in ARROW2)ARROW2[k].visible=false;
  if(!SC[key]){ colliders.length=0; const g=new THREE.Group(); scene.add(g); SC[key]={g,doors:{}}; build(g,SC[key]); SC[key].coll=colliders.slice(); }
  SC[key].g.visible=true; resetColl(key);
  extras.forEach(e=>e.g.visible=false); sitLara(false); lara.g.position.set(60,0,60); lara.g.visible=false;
  for(const k in HS)delete HS[k]; PROX.length=0; for(const k in GL){ GL[k].visible=false; delete GL[k]; }
  return SC[key]; }
let curScene=null;
function resetColl(key){ curScene=key; colliders.length=0; SC[key].coll.forEach(c=>{ if(!c.off)colliders.push(c); }); for(const k in HS){ const h=HS[k]; if(h.npc&&h.npc.g.visible){ const p=h.npc.g.position; solid(p.x,p.z,.55,.55,k); } } }
function openDoor(key,name){ const s=SC[key], d=s.doors[name]; if(!d||d.open)return; d.open=true; d.c.off=true; d.t0=performance.now(); tone(880,0,.08,'square',.05); tone(1320,.09,.12,'square',.05); resetColl(key); }
// placa com texto na parede (andar, nome da sala)
function wallSign(P,txt,x,y,z,w,rot,col){ const c=document.createElement('canvas'); c.width=512; c.height=128; const g=c.getContext('2d'); g.fillStyle='#0b0d10'; g.fillRect(0,0,512,128); g.font='600 56px "Rethink Sans",sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.shadowColor=col||'#00b7ac'; g.shadowBlur=18; g.fillStyle=col||'#7fffe9'; g.fillText(txt,256,66); const t=new THREE.CanvasTexture(c); const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w/4),new THREE.MeshBasicMaterial({map:t})); m.position.set(x,y,z); m.rotation.y=rot||0; P.add(m); return m; }
function shell(P,floor){ box(W,.2,D,M(floor||0x30333a),0,-.1,0,P); for(let i=-7;i<=7;i+=2)box(.03,.01,D,M(0x26292e),i,.01,0,P); for(let j=-4;j<=4;j+=2)box(W,.01,.03,M(0x26292e),0,.01,j,P);
  box(W,H,.25,M(0x2b2e33),0,H/2,-D/2-.12,P); box(.25,H,D+.25,M(0x34373c),-W/2-.12,H/2,-.12,P); box(W,.12,.28,M(0xe8358a,0xe8358a,.8),0,H-.06,-D/2-.05,P); }
function deskAt(P,x,z,col,top){ box(1.8,.06,.8,M(top||0xe9e6df),x,.76,z,P); [-.82,.82].forEach(dx=>box(.05,.74,.7,alu,x+dx,.37,z,P)); box(.7,.44,.04,M(0x111111),x,1.07,z-.28,P); box(.64,.38,.02,M(0x0f2a33,col||0x00b7ac,.5),x,1.07,z-.25,P); box(.5,.5,.5,M(0x1d1f24),x,.25,z+.75,P); solid(x,z,1.9,.9); }
function glassRoom(P,s,x0,x1,z0,z1,doorX0,doorX1,name){ // vidro no lado leste/oeste interno e na frente (z1), porta deslizante na frente
  const side=x0<0?x1:x0; box(.05,2.4,z1-z0,glassM,side,1.2,(z0+z1)/2,P); box(.08,.08,z1-z0,alu,side,2.42,(z0+z1)/2,P); solid(side,(z0+z1)/2,.12,z1-z0);
  const segA=[x0,doorX0],segB=[doorX1,x1]; [segA,segB].forEach(([a,b])=>{ if(b-a<.05)return; box(b-a,2.4,.05,glassM,(a+b)/2,1.2,z1,P); solid((a+b)/2,z1,b-a,.12); });
  box(x1-x0,.08,.08,alu,(x0+x1)/2,2.42,z1,P);
  const door=box(doorX1-doorX0,2.3,.06,M(0x9fb7c0,0x103038,.3),(doorX0+doorX1)/2,1.15,z1,P); door.material=door.material.clone(); door.material.transparent=true; door.material.opacity=.55;
  const lockL=box(.1,.16,.04,new THREE.MeshBasicMaterial({color:0xff3355}),doorX1+.15,1.2,z1+.04,P);
  solid((doorX0+doorX1)/2,z1,doorX1-doorX0,.12,name); s.doors[name]={mesh:door,lock:lockL,c:colliders[colliders.length-1],x:(doorX0+doorX1)/2,w:doorX1-doorX0,open:false}; }
function addHS(k,h,prox){ HS[k]=h; if(prox){ const [w,hh,d,y,px,pz]=prox; const m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),new THREE.MeshBasicMaterial({visible:false})); m.position.set(px??h.at.x,y,pz??h.at.z); m.userData.hs=k; SC[curScene].g.add(m); PROX.push(m); }
  if(h.glint!==false&&!h.npc){ const g=new THREE.Mesh(new THREE.ConeGeometry(.13,.3,4),new THREE.MeshBasicMaterial({color:0xff5fa8,transparent:true,opacity:0})); g.rotation.x=Math.PI; const halo=new THREE.Mesh(new THREE.ConeGeometry(.24,.5,4),new THREE.MeshBasicMaterial({color:0xe8358a,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false})); g.add(halo); g.userData.halo=halo; g.position.copy(h.at).setY(h.y||1.5); SC[curScene].g.add(g); GL[k]=g; } }
function npcHS(k,p,label,act,dx,dz,on){ HS[k]={npc:p,get at(){return p.g.position;},get spot(){const q=p.g.position;return V(q.x+(dx||0),q.z+(dz??.95));},r:1.3,label,on:on||(()=>p.g.visible),act}; }
const ARROWS={}; function npcArrow(k){ if(ARROWS[k])return ARROWS[k]; const a=new THREE.Mesh(new THREE.ConeGeometry(.16,.36,4),new THREE.MeshBasicMaterial({color:0xe8358a,transparent:true})); a.rotation.x=Math.PI; a.visible=false; scene.add(a); ARROWS[k]=a; return a; }
const WALKS=[]; function walkTo(p,x,z,dur,cb){ const a=p.g.position.clone(); WALKS.push({p,a,b:V(x,z),t0:performance.now(),dur,cb}); }
function mood(amb,hemi,dir,col){ scene.traverse(o=>{ if(o.isAmbientLight){ o.userData.i0??=o.intensity; o.intensity=o.userData.i0*amb; } else if(o.isHemisphereLight){ o.userData.i0??=o.intensity; o.intensity=o.userData.i0*hemi; } else if(o.isDirectionalLight){ o.userData.i0??=o.intensity; o.intensity=o.userData.i0*dir; if(col)o.color.setHex(col); } else if(o.isPointLight&&o.parent===scene){ o.userData.i0??=o.intensity; o.intensity=o.userData.i0*Math.min(1,amb); } }); }
function npcHit(r){ for(const k in HS){ const h=HS[k]; if(h.npc&&h.on()&&r.intersectObject(h.npc.g,true).length)return k; } return null; }
let FLASH=null;
function capFrame(now){
  if(S.cap===2){ cap2Frame(now); return; }
  laraArrow.visible=false;
  for(let i=WALKS.length-1;i>=0;i--){ const w=WALKS[i], k=Math.min(1,(now-w.t0)/w.dur); w.p.g.position.lerpVectors(w.a,w.b,k); w.p.g.rotation.y=Math.atan2(w.b.x-w.a.x,w.b.z-w.a.z); w.p.legs.forEach((l,j)=>l.rotation.x=k<1?Math.sin(now/110+j*Math.PI)*.5:0); if(k>=1){ WALKS.splice(i,1); w.cb&&w.cb(); } }
  const s=SC[curScene]; if(s)for(const n in s.doors){ const d=s.doors[n]; if(d.open&&d.mesh.scale.x>.05){ d.mesh.scale.x=Math.max(.04,d.mesh.scale.x-.04); d.mesh.position.x=d.x-(1-d.mesh.scale.x)*d.w/2; d.lock.material.color.setHex(0x2aff8a); } }
  for(const k in HS){ const h=HS[k]; if(!h.npc)continue; const a=npcArrow(k), f=!!(h.fresh&&h.fresh()); a.visible=S.state==='play'&&h.npc.g.visible&&h.on()&&(f||!!h.show); if(a.visible){ const p=h.npc.g.position; a.position.set(p.x,2.75+Math.sin(now/(f?160:400))*(f?.14:.05),p.z); a.material.color.setHex(f?0xe8358a:0x00b7ac); a.material.opacity=f?1:.4; a.rotation.y=now/500; }
    if(S.state==='play'&&!WALKS.some(w=>w.p===h.npc)){ const p=h.npc.g, d=p.position.distanceTo(caio.g.position); if(d<3){ const ty=Math.atan2(caio.g.position.x-p.position.x,caio.g.position.z-p.position.z); p.rotation.y+=(ty-p.rotation.y)*.05; } } }
  for(const k in ARROWS)if(!HS[k])ARROWS[k].visible=false;
  if(S.cap===3)cap3Frame(now); if(S.cap===5&&FLASH){ const c=caio.g; FLASH.position.set(c.position.x,1.7,c.position.z); FLASH.target.position.set(c.position.x+Math.sin(c.rotation.y)*3,0,c.position.z+Math.cos(c.rotation.y)*3); } }
function capDots(){ if(S.cap===2){ cap2Dots(); return; } const mm2=$('mmc').getContext('2d'), sx=200/(W+1), sz=130/(D+1); for(const k in HS){ const h=HS[k]; if(!h.npc||!h.npc.g.visible||S.state!=='play')continue; const p=h.npc.g.position; mm2.fillStyle=h.dot||'#e8a43a'; mm2.beginPath(); mm2.arc((p.x+W/2+.5)*sx,(p.z+D/2+.5)*sz,3.5,0,7); mm2.fill(); } }
/* ---------- cena com arte em tela cheia ---------- */
function cut(img,lines,cb){ const c=$('cut'); $('cutImg').src='art/'+img+'.jpg'; c.classList.remove('hide'); requestAnimationFrame(()=>c.classList.add('on')); ['mm','chap','invB','prompt'].forEach(i=>$(i).classList.add('hide'));
  say(lines,()=>{ S.busy=true; c.classList.remove('on'); setTimeout(()=>{ S.busy=false; c.classList.add('hide'); if(S.state==='play'||S.state==='cut')['mm','chap','invB'].forEach(i=>$(i).classList.remove('hide')); cb&&cb(); },700); }); }
/* ---------- painel genérico ---------- */
function panel(html,onClose){ const o=$('ovl'); $('ovlB').innerHTML=html; o.classList.remove('hide'); S.busy=true; S.state='ovl'; ['prompt'].forEach(i=>$(i).classList.add('hide'));
  o._close=()=>{ o.classList.add('hide'); S.state='play'; S.busy=false; onClose&&onClose(); }; $('ovlX').onclick=()=>{ click(); o._close(); }; }
function chapterIntro(n,title,lines,after){ const c=$('chap2'); c.querySelector('.ck').textContent='capítulo '+n; c.querySelector('.ct').textContent=title; $('c2s').textContent=''; $('c2s').style.opacity=0; c.classList.remove('hide'); S.state='chap2';
  tone(41.2,0,2.5,'sawtooth',.15,mus); tone(41.2,0,2.5,'sine',.4,mus); noise(1,.12,80,mus); setTimeout(()=>c.classList.add('on'),200);
  setTimeout(()=>{ c.classList.remove('on'); setTimeout(()=>{ c.classList.add('hide'); gameMusic(); ['mm','chap','invB'].forEach(i=>$(i).classList.remove('hide')); S.state='play'; S.busy=false;
    const L=lines.map(t=>({t:t.replace(/\*/g,''),th:1})); say(L,()=>{ after&&after(); }); },500); },1600); }
function resumeCommon(){ gameMusic(); ['mm','chap','invB'].forEach(i=>$(i).classList.remove('hide')); S.state='play'; S.busy=false; }
function chapMap(n,title,N,E,last,msg){ S.state='leaving'; S.busy=true; pend=null; dest=null; saveGame({cap:(S.cap||1)+1,fresh:true,done:false}); setTimeout(function mapGo(){ if(!freeNow())return setTimeout(mapGo,300); S.state='map'; tension=false; ['mm','chap','prompt','invB'].forEach(i=>$(i).classList.add('hide')); $('map').querySelector('.kick').textContent='capítulo '+n; $('map').querySelector('h2').textContent=title; renderMap(N,E,last,msg); },1200); }
const elisaTrust=()=>1+(S.c2&&S.c2.d7===0?1:0)+(S.c3&&S.c3.d9===0?1:0)+(S.c3&&S.c3.d8===0?0:0);
function provas(){ const c2=S.c2||{},c3=S.c3||{},c4=S.c4||{}; const p={P1:!!(c2.p1&&c4.proc),P2:!!c2.p2,P3:!!(c3.p3&&(c3.d8!==2||elisaTrust()>=3)),P4:!!(c3.p4||c4.p4),P5:c3.d7===1}; p.n=Object.values(p).filter(v=>v===true).length; return p; }
