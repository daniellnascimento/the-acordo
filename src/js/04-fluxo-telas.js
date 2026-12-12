/* ---------- fluxo ---------- */
function toTitle(){ if(S.state!=='splash')return; S.state='title'; audio(); A.resume&&A.resume(); menuMusic(); $('splash').classList.add('hide'); $('title').classList.remove('hide'); const any=[1,2,3].some(n=>readSlot(n)); $('bCont').classList.toggle('hide',!any); $('bNew').classList.remove('hide'); }
/* ---------- salvamento automático ---------- */
// Três espaços de salvamento, cada um com um nome. SLOT é o espaço da partida atual.
const SAVE_VER='4'; let SLOT=1; const slotKey=n=>'theacordo.save.'+n;
// versão nova dos saves: apaga tudo que era do jogo antigo (todo mundo começa do zero)
try{ if(localStorage.getItem('theacordo.v')!==SAVE_VER){ Object.keys(localStorage).filter(k=>k.startsWith('theacordo.')||k.startsWith('acordo.')).forEach(k=>localStorage.removeItem(k)); localStorage.setItem('theacordo.v',SAVE_VER); } }catch(e){}
const readSlot=n=>{ try{ return JSON.parse(localStorage.getItem(slotKey(n))||'null'); }catch(e){ return null; } };
const SAVE_FIELDS=['safeTries','safeOpen','scans','cap','c2','c3','c4','c5','piano','d3','talked','ssd','marks','bonus','board','badge','key','obj','d1','d2','integ','lAsked','left','choice'];
let lastSig='';
function saveSig(){ return JSON.stringify(SAVE_FIELDS.map(k=>S[k]))+INV.join(','); }
function saveGame(extra){ try{ const d={v:1,cap:S.cap||1,t:Date.now(),name:S.saveName||('Jogo '+SLOT),inv:INV.slice(),pos:[caio.g.position.x,caio.g.position.z]}; SAVE_FIELDS.forEach(k=>d[k]=S[k]); Object.assign(d,extra||{}); localStorage.setItem(slotKey(SLOT),JSON.stringify(d)); lastSig=saveSig(); const el=$('saveT'); el.classList.add('on'); clearTimeout(el._t); el._t=setTimeout(()=>el.classList.remove('on'),2200); }catch(e){} }
function loadSave(){ return readSlot(SLOT); }
setInterval(()=>autosave(),1500);
function autosave(){ if(S.state==='play'&&!S.busy&&saveSig()!==lastSig)saveGame(); }
// Capítulo fechado não volta: o save aponta pro próximo capítulo, que começa do zero.
function continueGame(d){ if(d.fresh&&START[d.cap]){ SAVE_FIELDS.forEach(k=>{ if(d[k]!==undefined)S[k]=d[k]; }); S.c2=d.c2||{}; INV.length=0; (d.inv||['msg']).forEach(i=>INV.push(i)); lastSig=saveSig(); START[d.cap](); return; }
  if(d.cap>=2){ SAVE_FIELDS.forEach(k=>{ if(d[k]!==undefined)S[k]=d[k]; }); S.c2=d.c2||{}; INV.length=0; (d.inv||['msg']).forEach(i=>INV.push(i)); if(d.pos)caio.g.position.set(d.pos[0],0,d.pos[1]); lastSig=saveSig(); START[d.cap](true,d); return; } SAVE_FIELDS.forEach(k=>{ if(d[k]!==undefined)S[k]=d[k]; }); INV.length=0; (d.inv||['msg']).forEach(i=>INV.push(i)); if(d.pos)caio.g.position.set(d.pos[0],0,d.pos[1]); lastSig=saveSig();
  gameMusic(); ['mm','chap','invB'].forEach(i=>$(i).classList.remove('hide')); S.state='play'; S.busy=false;
  if(d.done){ endProto(); return; } say([{t:'Você volta de onde parou. O lounge continua em silêncio.',th:1}]); }
$('splash').onclick=()=>startTrailer();
/* ---------- retratos ---------- */
const CH={caio:{shirt:0x00b7ac,pants:0x1a2240,shoes:0xeeeeee,skin:0xc99a74,hair:0x4a2e1c,wavy:1,belly:1,male:1,h:.98,w:.66},
 lara:{shirt:0xf2f2ee,cardigan:0x5f7a2a,pants:0x2b2f38,shoes:0xeeeeee,skin:0xc98d62,hair:0x5a341c,bun:1,curls:1,glasses:1,headset:1,hoops:1,lips:0xb02a2a,w:.56,belly:1},
 bia:{shirt:0xf3efe6,cardigan:0xc8902c,pants:0x1c1c20,shoes:0x111111,skin:0xd9a07a,hair:0x2e2220,bob:1,lips:0x9a3030,h:1.03,w:.5},
 julia:{shirt:0x161616,cardigan:0x9c1d4a,bomber:0x9c1d4a,pants:0x2a3550,shoes:0xeeeeee,skin:0xecc0a0,hair:0xb5421c,long:1,curls:1,glasses:1,lips:0xa03040,h:.97,w:.5},
 raissa:{shirt:0x3f6f6a,cardigan:0xc4561c,pants:0x222428,shoes:0x333333,skin:0xb07a58,hair:0x1c120c,pixie:1,lanyard:0x222222,w:.5,h:.95},
 victor:{male:1,shirt:0x151515,pants:0x3a3a3e,shoes:0x111111,skin:0x8d5a3b,hair:0x140c08,cap:0x1f8f8a,beard:1,h:1.07,w:.58},
 ivan:{shirt:0x14544f,pants:0x3a3f48,shoes:0x2a2a2a,skin:0xe8bea0,hair:0x7a3018,messy:1,male:1,stubble:0xb08060,h:1.1,w:.54},
 ceo:{male:1,stubble:0x6a5040,shirt:0xb3245a,collar:0x8e1c48,pants:0xc8b48a,shoes:0x5a3a20,skin:0xd2a07c,hair:0x30241c,slick:1,belly:1,h:.96,w:.76,gecko:1}};

 


/* ---------- trailer: elenco no cenário ---------- */
const extras=[]; function extra(c,x,z,ry){ const p=person(c); p.g.position.set(x,0,z); p.g.rotation.y=ry; p.g.visible=false; extras.push(p); return p; }
const ivanP=extra(CH.ivan,-3,-3.35,Math.PI), ceoP=extra(CH.ceo,5.2,3.4,Math.PI*.95), biaP=extra(CH.bia,-1.6,1.6,-2.2), juliaP=extra(CH.julia,-.6,2.4,2.7), raiP=extra(CH.raissa,-2.4,2.6,.9), vicP=extra(CH.victor,6.8,-3.2,-.4);
ivanP.arms.forEach(a=>a.rotation.x=-1.2);
/* ---------- trailer estilo GTA ---------- */
let tcam=new THREE.PerspectiveCamera(38,1,.1,100), TS=null, trG=null;
const SHOTS=[{d:3.6,art:'art/e1.jpg'},{d:3,art:'art/e2.jpg'},{d:3,art:'art/piano_det.jpg'},{d:3,art:'art/e3.jpg'},
 ...['k1','k2','k8','k9','k12','k5','k10','k3','k4'].map(k=>({d:2.9,art:'art/'+k+'.jpg'})),
 {d:5,art:'art/k11.jpg',t:'',s:''}];
function trailerMusic(){ trG=A.createGain(); trG.gain.value=1; trG.connect(mus); const t0=A.currentTime+.05, BPM=84, B=60/BPM, END=t0+SHOTS.reduce((a,s)=>a+s.d,0)-.2;
  const T=(f,t,d,type,v,sl,cut)=>{const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(sl)o.frequency.exponentialRampToValueAtTime(sl,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);let n=o;if(cut){const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=cut;o.connect(lp);n=lp;}n.connect(g);g.connect(trG);o.start(t);o.stop(t+d+.05);};
  const N=(t,d,v,hp)=>{const b=A.createBuffer(1,A.sampleRate*d,A.sampleRate),c=b.getChannelData(0);for(let j=0;j<c.length;j++)c[j]=(Math.random()*2-1)*Math.pow(1-j/c.length,2);const s=A.createBufferSource();s.buffer=b;const f=A.createBiquadFilter();f.type='highpass';f.frequency.value=hp;const g=A.createGain();g.gain.value=v;s.connect(f);f.connect(g);g.connect(trG);s.start(t);};
  // drone grave desafinado, filtro abrindo devagar
  [36.7,36.9,55,77.8].forEach((f,i)=>{const o=A.createOscillator(),g=A.createGain(),lp=A.createBiquadFilter();o.type='sawtooth';o.frequency.value=f;lp.type='lowpass';lp.frequency.setValueAtTime(140,t0);lp.frequency.linearRampToValueAtTime(900,END-2);lp.Q.value=6;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(i===3?.025:.05,t0+3);g.gain.linearRampToValueAtTime(0,END+.3);o.connect(lp);lp.connect(g);g.connect(trG);o.start(t0);o.stop(END+.5);});
  const arp=[220,233.1,261.6,233.1,220,174.6,164.8,174.6]; // lá frígio
  for(let i=0;i*B<END-t0-1;i++){ const t=t0+i*B;
    T(49,t,.5,'sine',.5,30);                         // pulso grave, tipo coração
    if(i%2===1)T(49,t+B*.28,.35,'sine',.28,32);
    if(i>=8&&i%4===2)N(t,.18,.12,1500);              // caixa seca e metálica
    if(i>=4){ for(let q=0;q<2;q++){const k=(i*2+q)%8; T(arp[k],t+q*B/2,.28,'sawtooth',.035,0,1400+i*40);} }
    if(i>=16)N(t+B/2,.05,.05,7000);                  // chimbal
  }
  // mais tensão: cama de sintetizador desafinada, abrindo devagar
  [[110,-7],[110,7],[116.5,0],[164.8,-5],[174.6,5],[220,0]].forEach(([f,dt],i)=>{const o=A.createOscillator(),g=A.createGain(),lp=A.createBiquadFilter(),lf=A.createOscillator(),lg=A.createGain();o.type='sawtooth';o.frequency.value=f;o.detune.value=dt;lp.type='lowpass';lp.Q.value=3;lp.frequency.setValueAtTime(260,t0);lp.frequency.linearRampToValueAtTime(2300,END-.3);lf.frequency.value=.13+i*.02;lg.gain.value=180;lf.connect(lg);lg.connect(lp.frequency);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.016,t0+6);g.gain.linearRampToValueAtTime(.026,END-1);g.gain.linearRampToValueAtTime(0,END+.2);o.connect(lp);lp.connect(g);g.connect(trG);o.start(t0);o.stop(END+.4);lf.start(t0);lf.stop(END+.4);});
  // agudos dissonantes tremendo, entram na metade
  [[880,0],[932.3,.6]].forEach(([f,p])=>{const o=A.createOscillator(),g=A.createGain(),tr=A.createOscillator(),tg=A.createGain(),ts=t0+(END-t0)*.45;o.type='sine';o.frequency.value=f;tr.frequency.value=7.5;tg.gain.value=.5;tr.connect(tg);const vg=A.createGain();vg.gain.value=.5;tg.connect(vg.gain);g.gain.setValueAtTime(0,ts);g.gain.linearRampToValueAtTime(.022,END-.4);g.gain.linearRampToValueAtTime(0,END);o.connect(vg);vg.connect(g);g.connect(trG);o.start(ts);o.stop(END+.1);tr.start(ts);tr.stop(END+.1);});
  // relógio e arpejo agudo com eco na segunda metade
  for(let i=8;i*B<END-t0-.4;i++){ const t=t0+i*B; N(t,.03,.05,6000); N(t+B/2,.025,.03,7500);
    if(i>=24){ const k=(i*2)%8; T(arp[k]*2,t+B/4,.2,'square',.012,0,2600); T(arp[(k+3)%8]*2,t+B*.75,.2,'square',.009,0,2600); } }
  // subida de ruído antes da logo
  { const d=4, b=A.createBuffer(1,A.sampleRate*d,A.sampleRate), c=b.getChannelData(0); for(let j=0;j<c.length;j++)c[j]=Math.random()*2-1; const s=A.createBufferSource(); s.buffer=b; const bp=A.createBiquadFilter(); bp.type='bandpass'; bp.Q.value=4; bp.frequency.setValueAtTime(300,END-d); bp.frequency.exponentialRampToValueAtTime(6000,END); const g=A.createGain(); g.gain.setValueAtTime(0,END-d); g.gain.linearRampToValueAtTime(.12,END-.08); g.gain.linearRampToValueAtTime(0,END); s.connect(bp); bp.connect(g); g.connect(trG); s.start(END-d); }
  // impactos nos cortes
  // riser e pancada final
  const rs=A.createOscillator(),rg=A.createGain();rs.type='sawtooth';rs.frequency.setValueAtTime(200,END-3);rs.frequency.exponentialRampToValueAtTime(1800,END);rg.gain.setValueAtTime(0,END-3);rg.gain.linearRampToValueAtTime(.05,END-.05);rg.gain.linearRampToValueAtTime(0,END);rs.connect(rg);rg.connect(trG);rs.start(END-3);rs.stop(END+.1);
  T(41.2,END,4,'sawtooth',.25,30,400); T(41.2,END,4,'sine',.6); T(61.7,END,3.5,'sawtooth',.14,40,600); T(82.4,END,3,'sawtooth',.1,55,700); N(END,1.2,.18,80); N(END,.4,.12,2500); }
const SS={get:k=>{try{return sessionStorage.getItem(k);}catch(_){return null;}},set:(k,v)=>{try{sessionStorage.setItem(k,v);}catch(_){}},del:k=>{try{sessionStorage.removeItem(k);}catch(_){}}};
function startTrailer(){ if(S.state!=='splash')return; audio(); A.resume&&A.resume(); if(SS.get('theacordo.visto')){ toTitle(); return; } $('splash').classList.add('hide'); S.state='trailer'; caio.g.visible=lara.g.visible=false;
  const el=$('trailer'); el.classList.remove('hide'); $('ldIcon').classList.remove('hide'); showTips(); trailerMusic(); let at=0;
  scene.fog=new THREE.FogExp2(0x07080a,.06);
  el.innerHTML=SHOTS.map((s,i)=>!s.t?`<div class="shot${s.art?' art':''}" data-i="${i}" ${s.art?`style="background-image:url(${s.art})"`:''}></div>`:`<div class="shot${s.art?' art':''}" data-i="${i}" ${s.art?`style="background-image:url(${s.art})"`:''}><div><div class="big">${s.t}</div>${s.s?`<div class="sub">${s.s}</div>`:''}</div></div>`).join('');
  TS={i:-1,t0:performance.now(),starts:SHOTS.map(s=>{const a=at;at+=s.d;return a;}),total:at+3.2}; }
function trailerFrame(now){ const el=Math.max(0,(now-TS.t0)/1000); if(el>=TS.total){endTrailer();return false;}
  if(el>=TS.total-3.2){ $('tfade').style.opacity=1; $('ttitle').style.opacity=1; document.querySelectorAll('#trailer .shot').forEach(s=>s.classList.remove('on')); return false; }
  let i=TS.starts.findLastIndex(s=>el>=s); if(i!==TS.i){ const old=TS.i; TS.i=i; document.querySelectorAll('#trailer .shot').forEach(s=>{ const n=+s.dataset.i; s.classList.toggle('on',n===i); if(n===old&&SHOTS[old]&&SHOTS[old].art&&SHOTS[i].art){ s.classList.add('prev'); setTimeout(()=>s.classList.remove('prev'),1600); } }); }
  const s=SHOTS[i], k=Math.min(1,(el-TS.starts[i])/s.d); if(s.art){ $('tfade').style.opacity=0; return false; } const nx=SHOTS[i+1]; $('tfade').style.opacity=(k<.12&&i>0)?Math.max(0,1-k/.12)*.9:(k>.88&&nx&&!nx.art)?(k-.88)/.12*.9:0;
   tcam.position.set(...s.a.map((v,j)=>v+(s.b[j]-v)*k)); tcam.lookAt(...s.l); tcam.aspect=innerWidth/innerHeight; tcam.updateProjectionMatrix(); return true; }
function endTrailer(){ if(S.state!=='trailer')return; SS.set('theacordo.visto','1'); stopOpening(); if(trG){trG.gain.setTargetAtTime(0,A.currentTime,.3);} scene.fog=null; caio.g.visible=lara.g.visible=true; $('tfade').style.opacity=0; $('ttitle').style.opacity=0; $('trailer').classList.add('hide'); $('ldIcon').classList.add('hide'); hideTips(); S.state='splash'; toTitle(); }

/* ---------- tela de carregamento ---------- */

 
const TIPS=['Procure por pistas. Elas estão em todo lugar, até onde ninguém olha.','Cuidado com as suas decisões. Algumas não têm volta.','O que você deixar pra trás pode fazer falta lá na frente.','Nem todo mundo mente. Nem todo mundo fala a verdade.','Quando o tempo estiver correndo, hesitar também é uma escolha.','Preste atenção nos detalhes. Um som estranho pode esconder alguma coisa.','Confie com cuidado. Alguém aqui já sabia.'];

let tipIv=null, tipN=0;
function showTips(){ const p=$('tipPill'), s=$('tipTxt'); p.classList.remove('hide'); const nx=()=>{ s.style.opacity=0; setTimeout(()=>{ s.textContent=TIPS[tipN++%TIPS.length]; s.style.opacity=1; },450); }; clearInterval(tipIv); s.textContent=TIPS[tipN++%TIPS.length]; s.style.opacity=1; tipIv=setInterval(nx,5200); }
function hideTips(){ clearInterval(tipIv); $('tipPill').classList.add('hide'); }
// Carregamento: completo (todo o elenco) só na primeira vez; entre capítulos é rápido.
function loading(cb,quick){ S.state='load'; S.loadReady=false; const L=$('lart'); L.querySelectorAll('img').forEach(i=>i.remove());
  (quick?['k11']:['k1','k2','k8','k9','k12','k5','k10','k3','k4','k11']).map(k=>'art/'+k+'.jpg').forEach(src=>{const im=new Image();im.src=src;if(src.endsWith('k11.jpg'))im.className='grp';L.insertBefore(im,L.firstChild);}); $('load').classList.remove('hide'); $('ldIcon').classList.remove('hide'); showTips(); $('lart').querySelector('.spin').innerHTML='<i></i>Carregando';
  const ims=[...L.querySelectorAll('img')].reverse(); let n=0; const show=()=>{ims.forEach(im=>{ if(!im.classList.contains('on'))im.classList.remove('prev'); }); ims.forEach((im,j)=>{ const was=im.classList.contains('on'), now=j===n%ims.length; im.classList.toggle('on',now); if(was&&!now){ im.classList.add('prev'); clearTimeout(im._pv); im._pv=setTimeout(()=>im.classList.remove('prev'),1000); } }); $('ltip').textContent=TIPS[n%TIPS.length]; n++;};
  show(); const iv=setInterval(show,quick?1200:1400); drone([36.7,55],260,.05);
  const fin=()=>{ clearInterval(iv); S.loadDone=null; $('ldIcon').classList.add('hide'); hideTips(); const L2=$('load');
    try{ cb(); }catch(err){ console.error(err); } try{ R.compile(scene,cam); }catch(_){}
    requestAnimationFrame(()=>requestAnimationFrame(()=>{ L2.style.transition='opacity .5s ease-in-out'; L2.style.opacity=0; setTimeout(()=>{ L2.classList.add('hide'); L2.style.opacity=1; },500); })); }; S.loadDone=fin;
  setTimeout(()=>{ if(S.loadDone===fin)fin(); },quick?1200:4200); }

/* ---------- itens e inventário ---------- */
const ITEMS={msg:{n:'Mensagem anônima',img:'art/re_msg.jpg',d:'Chegou às 8h41, assim que eu pisei no lounge. Número desconhecido: "Um de vocês já sabia."'},
 ssd:{n:'SSD externo',img:'art/re_ssd.jpg',d:'Estava preso com fita atrás do piano do Bruno. Na fita, uma lua desenhada à caneta. Ainda não dá pra ver o que tem dentro.'},
 cracha:{n:'Crachá do Victor',img:'art/re_cracha.jpg',d:'Achado entre as almofadas do sofá. Última passagem na catraca: 2h14 da madrugada.'},
 chave:{n:'Chave do armário 3',img:'art/re_chave.jpg',d:'Estava enterrada no vaso do lounge. De quem é o armário 3?'},
 papel:{n:'Papel com 14 · 03',img:'art/re_papel.jpg',d:'Saiu de dentro da tecla desafinada do piano. Catorze de março? Ou uma senha?'},
 bilhete:{n:'Bilhete assinado por B.',img:'art/re_bilhete.jpg',d:'Atrás da foto da festa: "V., não assina a exceção sem falar comigo antes. — B."'}};
const INV=[]; let PK=null;
const ITEM_CACHE=[]; setTimeout(()=>{ for(const k in ITEMS){ const im=new Image(); im.src=ITEMS[k].img; ITEM_CACHE.push(im); } },1500);
function pickup(id,cb){ clue(); const it=ITEMS[id]; PK={id,cb,busy:S.busy,state:S.state}; S.busy=true; S.picking=true; document.body.classList.add('blur');
  { const pi=$('pImg'); pi.style.transition='none'; pi.style.opacity=0; pi.style.animation='none'; pi.removeAttribute('src'); const show=()=>{ void pi.offsetWidth; pi.style.animation=''; pi.style.transition='opacity .35s'; pi.style.opacity=1; }; pi.onload=show; pi.src=it.img; if(pi.complete&&pi.naturalWidth)show(); } $('pObj').textContent=(OBJ[S.obj]&&OBJ[S.obj].t)?'Objetivo · '+OBJ[S.obj].t:''; $('pName').textContent=it.n; { const pd=$('pDesc'), txt=it.d; pd.textContent=''; clearInterval(pd._iv); let ci=0; setTimeout(()=>{ pd._iv=setInterval(()=>{ ci+=1; pd.textContent=txt.slice(0,ci); if(txt[ci-1]&&txt[ci-1]!==' ')key(); if(ci>=txt.length)clearInterval(pd._iv); },24); },650); } $('pick').classList.remove('hide'); clue(); tone(1046,.15,1.2,'sine',.05,sfx); }
function closePick(){ if(!PK)return; const p=PK; PK=null; S.picking=false; $('pick').classList.add('hide'); document.body.classList.remove('blur'); if(!INV.includes(p.id))INV.push(p.id); S.busy=p.busy; S.state=p.state;
  const b=$('invB'); b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); integToast('Guardado no inventário'); p.cb&&p.cb(); }
$('pick').onclick=closePick;
function openInv(){ if(S.state!=='play'||S.busy)return; S.state='inv'; S.busy=true; $('prompt').classList.add('hide'); renderInv(); $('inv').classList.remove('hide'); }
function closeInv(){ if(S.insp)closeInsp(); $('inv').classList.add('hide'); S.state='play'; S.busy=false; }
function renderInv(sel){ $('slots').innerHTML=Array.from({length:18},(_,i)=>{const id=INV[i];return `<div data-i="${id||''}" class="${id&&id===sel?'sel':''}" style="${id?`background-image:url(${ITEMS[id].img})`:''}"></div>`;}).join('');
  if(sel){const it=ITEMS[sel]; $('idet').innerHTML=`<img src="${it.img}" alt=""><b>${it.n}</b><p>${it.d}</p>`;} }
$('slots').onclick=e=>{const d=e.target.closest('div[data-i]'); if(d&&d.dataset.i){renderInv(d.dataset.i); openInsp(d.dataset.i);}};
function openInsp(id){ const it=ITEMS[id]; if(!it)return; const o=$('insp'); o.querySelector('img').src=it.img; o.querySelector('.txt b').textContent=it.n; o.querySelector('.txt p').textContent=it.d; o.classList.remove('hide'); requestAnimationFrame(()=>o.classList.add('on')); S.insp=true; noise(.25,.04,2000); }
function closeInsp(){ const o=$('insp'); o.classList.remove('on'); S.insp=false; setTimeout(()=>{ if(!S.insp)o.classList.add('hide'); },300); }
$('insp').onclick=()=>closeInsp();
$('insp').onpointermove=e=>{ const c=$('insp').querySelector('.card'), r=c.getBoundingClientRect(); const nx=Math.max(-1,Math.min(1,(e.clientX-(r.left+r.width/2))/(r.width/2))), ny=Math.max(-1,Math.min(1,(e.clientY-(r.top+r.height/2))/(r.height/2)));
  c.style.transform=`rotateY(${nx*9}deg) rotateX(${-ny*7}deg) scale(1.02)`; c.querySelector('img').style.transform=`translate(${-nx*14}px,${-ny*10}px)`; c.style.setProperty('--gx',(50+nx*40)+'%'); c.style.setProperty('--gy',(50+ny*40)+'%'); };
$('insp').onpointerleave=()=>{ const c=$('insp').querySelector('.card'); c.style.transform=''; c.querySelector('img').style.transform=''; };
$('idet').onclick=e=>{ if(e.target.tagName==='IMG'){ const s=$('slots').querySelector('.sel'); if(s)openInsp(s.dataset.i); } };

$('inv').onclick=e=>{ if(e.target.id==='inv')closeInv(); }; $('invX').onclick=e=>{ e.stopPropagation(); closeInv(); };
$('invB').onclick=()=>{ if(S.state==='inv')closeInv(); else openInv(); };

/* ---------- quadro de avisos ---------- */
const NOTE_C=['#ffe066','#fba0b1','#7fe3da','#ffffff','#ffb36b'];
const NOTES_B=[['Q4 fechado: 132% da meta. Orgulho desse time!','Ricardo'],['Comemoração do quarter sexta, 18h, no lounge 🎉',''],['Meta de março: 140 reuniões. Vamos bater de novo!','Victor'],['Ranking de SDRs: Lara em 1º pelo 2º mês seguido',''],['Meta do trimestre: 120 reuniões marcadas. Bora, time!','Victor'],['Quem pegou meu carregador??','Caio'],['Piano só depois das 18h, por favor','Bruno'],['Lista de leads atualizada toda segunda, 9h','Elisa'],['Café acabou DE NOVO','anônimo'],['Aniversário da Nina sexta, vaquinha com a Lara',''],['Foco total no fechamento do trimestre','Ricardo'],['Campanha de março: briefing até quarta','Nina'],['Não esquecer: catraca nova a partir do dia 10','RH'],['Reunião geral sexta 14h, sala de vidro',''],['NPS 70 ou nada',''],['Devolver o projetor da sala 2','Bianca'],['Senha do wi-fi mudou, pergunta pro Bruno',''],['Quem deixou o micro-ondas sujo?',''],['Contrato Horizonte: revisar cláusula 4','Bianca'],['Playlist do escritório: sugestões aqui →',''],['Parabéns time comercial, recorde de fevereiro!','Ricardo'],['Ligar pro cliente às 10h','Lara'],['NÃO mexer nos cabos do servidor','Bruno'],['Churras do time dia 28?','Caio'],['Backlog de marketing: priorizar landing nova','Nina'],['Treinamento de SDR: terça e quinta',''],['Lembrar de pedir reembolso do Uber','Elisa']];
const PHOTOS=[['art/p1.jpg','a caixa misteriosa do kickoff','Kickoff 2026: o que tem na caixa?'],['art/p2.jpg','a festa de fim de ano','Fim de ano: meta anual batida!'],['art/p3.jpg','a sexta no piano','Comemoração do Q4 · 132% da meta'],['art/p4.jpg','o recorde de fevereiro','Fevereiro: recorde de reuniões!']];
function buildBoard(){ const w=$('bwall'); let sd=11; const rnd=()=>{sd=(sd*9301+49297)%233280;return sd/233280;}; let html='';
  NOTES_B.forEach((n,i)=>{ const x=3+((i*37)%88)+rnd()*3, y=4+((i*53)%78)+rnd()*4; html+=`<div class="it pi" data-n="${i}" style="left:${x}%;top:${y}%;background:${NOTE_C[i%5]};transform:rotate(${(rnd()-.5)*14}deg)">${n[0]}${n[1]?'<br><b>— '+n[1]+'</b>':''}<span class="pin"></span></div>`; });
  html+=`<div class="it pi" id="hidn" style="left:46%;top:38%;width:7%;background:#ffe066;transform:rotate(-4deg);font-size:clamp(7px,.8vw,10px)">V., não assina a exceção sem falar comigo antes.<br><b>— B.</b></div>`;
  PHOTOS.forEach((p,i)=>{ const pos=[[8,50],[44,34],[24,8],[74,46]][i]; const img=`background-image:url(${p[0]})`; html+=`<div class="it po" data-p="${i}" style="left:${pos[0]}%;top:${pos[1]}%;transform:rotate(${(rnd()-.5)*10}deg)"><div style="${img}"></div><i class="cap">${p[2]}</i><span class="pin"></span></div>`; });
  w.innerHTML=html;
  w.onclick=e=>{ const it=e.target.closest('.it'); if(!it)return;
    if(it.id==='hidn'){ if(!S.board){S.board=true; pickup('bilhete');} $('btxt').innerHTML='Escondido atrás da foto da festa: <b style="color:var(--pink)">"V., não assina a exceção sem falar comigo antes. — B."</b> Quem é B.?'; return; }
    if(it.dataset.p!==undefined){ const i=+it.dataset.p; it.classList.toggle('up'); $('btxt').textContent=i===1&&it.classList.contains('up')?'Atrás da foto da festa tem um papelzinho dobrado, quase escondido.':it.classList.contains('up')?'Atrás da foto, só cortiça.':'Polaroid: '+PHOTOS[i][1]+'.'; return; }
    const n=NOTES_B[+it.dataset.n]; $('btxt').textContent='"'+n[0]+'"'+(n[1]?' — '+n[1]:''); }; }
function openBoard(){ if(!$('bwall').children.length)buildBoard(); S.state='board'; S.busy=true; document.body.classList.add('ov'); $('board').classList.remove('hide'); $('prompt').classList.add('hide'); }
$('bExit').onclick=()=>{ $('board').classList.add('hide'); document.body.classList.remove('ov'); S.state='play'; S.busy=false; };
