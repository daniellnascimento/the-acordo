const TOUCH=matchMedia('(pointer:coarse)').matches;
/* ---------- controles: teclado e clique ---------- */
const keys={}; addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;onKey(e);}); addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
let dest=null, pend=null, stepAcc=0, target=null;
const hit=(x,z)=>x<-W/2+.4||x>W/2-.4||z<-D/2+.45||z>D/2-.4||colliders.some(c=>x>c.x0-.25&&x<c.x1+.25&&z>c.z0-.25&&z<c.z1+.25);
const ray=new THREE.Raycaster(), plane=new THREE.Plane(new THREE.Vector3(0,1,0),0);
const V=(x,z)=>new THREE.Vector3(x,0,z);
const HS={
 lara:{at:V(0,0),spot:null,r:1.5,label:'conversar com a Lara',on:()=>true,act:()=>talkLara()},
 piano:{at:V(-3,-4.3),spot:pianoSpot,r:1.2,y:2,label:'tocar o piano',on:()=>true,done:()=>S.bonus,lvl:'r',act:()=>openPiano()},
 marks:{at:V(-1.6,-4.3),spot:V(-1.3,-3.3),r:1.1,y:1.2,label:'olhar a lateral do piano',on:()=>true,done:()=>S.ssd,lvl:'r',act:()=>openSide()},
 sofa:{at:V(-4.4,0),spot:V(-3.4,0),r:1.2,y:1.3,label:'procurar entre as almofadas',on:()=>true,done:()=>S.badge,lvl:'r',act:()=>{ if(S.badge){say([{t:'Só almofadas. O crachá já está comigo.',th:1}]);return;} S.badge=true; say([{t:'Entre as almofadas, um crachá virado pra baixo.',th:1},{t:'Victor · coordenador de vendas. A última passagem na catraca: 2h14 da madrugada.'},{t:'O que ele fazia aqui a essa hora?',th:1}],()=>pickup('cracha'));}},
 coffee:{at:V(5.8,2.4),spot:V(5.8,1.45),r:1,y:2.15,label:'usar a máquina de café',on:()=>true,act:()=>{ S.cafe=(S.cafe||0)+1; noise(1.4,.05,700); tone(180,.2,.8,'sine',.05);
    say(S.cafe===1?[{t:'Uma máquina de café. Finalmente alguma coisa boa nesse lugar.',th:1},{t:'Nossa, eu gosto muito de café. Pensar sem café nem é pensar direito.',th:1},{t:'(o cheiro sobe e, por dois segundos, eu esqueço os oito milhões e setecentos mil)',th:1}]:S.cafe===2?[{t:'Mais um. Hoje vai ser longo.',th:1}]:[{t:'Melhor parar no terceiro... ou não.',th:1}]); }},
 kitchen:{at:V(4.4,2.4),spot:V(4.4,1.4),r:1.2,y:1.3,label:'olhar embaixo dos armários',on:()=>true,act:()=>say([{t:'Copos descartáveis, um saco de café pela metade e um pano de prato úmido.',th:1},{t:'Nada aqui.',th:1}])},
 trash:{at:V(3.4,3.9),spot:V(3.4,3.1),r:1,y:1,label:'mexer na lixeira',on:()=>true,act:()=>say([{t:'Um post-it amassado: "Bruno, ensaio sexta? não deixa ninguém mexer no piano."',th:1},{t:'Alguém sabia que aquele piano é intocável.',th:1}])},
 plant:{at:V(-6.9,-4.2),spot:V(-6.2,-3.4),r:1.1,y:2,label:'olhar o vaso',on:()=>true,done:()=>S.key,lvl:'r',act:()=>{ if(S.key){say([{t:'Terra seca. Já peguei o que tinha aqui.',th:1}]);return;} S.key=true; say([{t:'Terra seca. Ninguém rega isso há semanas.',th:1},{t:'Mas a terra de um lado está fofa, como se alguém tivesse cavado. Uma chave pequena, com etiqueta: "armário 3".'},{t:'Armário 3... de quem?',th:1}],()=>pickup('chave'));}},
 board:{at:V(-7.9,0),spot:V(-7,0),r:1.3,y:2.7,label:'examinar o quadro de avisos',on:()=>true,done:()=>S.board,act:()=>openBoard()},
 table:{at:V(5,2.4),spot:V(6.9,2.4),r:1.1,y:1.6,label:'examinar a mesa',on:()=>true,act:()=>say([{t:'Um notebook fechado com adesivo da L.A. Group e uma caneca: "melhor SDR do mês".',th:1},{t:'Embaixo da caneca, uma marca de café ainda úmida. Alguém esteve aqui faz pouco tempo.',th:1}])},
 exit:{at:V(6,-4.6),spot:V(6,-3.9),r:1.2,y:2.4,label:'pegar o elevador',on:()=>true,done:()=>false,act:()=>leaveLounge()}};
cv.addEventListener('pointerdown',e=>{ if(S.state!=='play')return; if(!$('dlg').classList.contains('hide')){next();return;} if(S.busy)return;
  const r=cv.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),cam);
  const p=new THREE.Vector3(); if(!ray.ray.intersectPlane(plane,p))return; HS.lara&&HS.lara.at.copy(lara.g.position);
  pend=null; let best=null,bd=1e9;
  const ph=ray.intersectObjects(PROX,false).find(i=>HS[i.object.userData.hs]&&HS[i.object.userData.hs].on()); const nh=S.cap>=2?npcHit(ray):null; if(nh)best=nh; else if(ray.intersectObject(lara.g,true).length)best='lara'; else if(!(S.cap>=2)&&ray.intersectObject(piano,true).length)best='piano'; else if(ph)best=ph.object.userData.hs;
  else for(const k in HS){ const hs=HS[k]; if(!hs.on()||hs.npc||k==='lara')continue; const d=p.distanceTo(hs.at); if(d<.55&&d<bd){bd=d;best=k;} }
  if(best){ pend=best; const hs=HS[best]; p.copy(hs.spot||lara.g.position.clone().add(V(.2,1.1))); }
  if(best&&!npcOk(best)){ pend=null; best=null; }
  path=findPath(caio.g.position,p)||[]; dest=path.shift()||null; S.idle=0;
  // já está em cima do ponto: interage na hora em vez de ficar parado
  if(!dest&&pend){ const t=pend; pend=null; act(t); } });
function move(dt){ if(S.state!=='play'||S.busy)return;
  let ix=(keys['arrowright']||keys['d']?1:0)-(keys['arrowleft']||keys['a']?1:0), iz=(keys['arrowdown']||keys['s']?1:0)-(keys['arrowup']||keys['w']?1:0);
  const p=caio.g.position; let dir=null;
  if(ix||iz){ dest=null;pend=null;path=[]; const f=new THREE.Vector3();cam.getWorldDirection(f);f.y=0;f.normalize(); const r=new THREE.Vector3(-f.z,0,f.x); dir=r.multiplyScalar(ix).add(f.multiplyScalar(-iz)).normalize(); }
  else if(dest){ const d=new THREE.Vector3(dest.x-p.x,0,dest.z-p.z); if(d.length()<.12){ dest=path.shift()||null; if(!dest&&pend){const t=pend;pend=null;act(t);} } else dir=d.normalize(); }
  if(dir){ const sp=2.6*dt; let moved=false; const inside=hit(p.x,p.z);
    for(const ang of [0,.6,-.6,1.2,-1.2,1.6,-1.6]){ const c=Math.cos(ang),s=Math.sin(ang), dx=dir.x*c-dir.z*s, dz=dir.x*s+dir.z*c, nx=p.x+dx*sp, nz=p.z+dz*sp;
      if(!hit(nx,nz)||inside&&Math.abs(nx)<W/2-.4&&Math.abs(nz)<D/2-.4){p.x=nx;p.z=nz;moved=true;break;} }
    // travou numa quina: encosta no ponto do caminho (que é sempre livre) e segue; longe demais, recalcula a rota
    if(!moved&&dest){ const dd=Math.hypot(dest.x-p.x,dest.z-p.z); if(dd<.45&&!hit(dest.x,dest.z)){ p.x=dest.x; p.z=dest.z; moved=true; } else { const end=path.length?path[path.length-1]:dest; const np=findPath(p,end); if(np&&np.length>1){ path=np; dest=path.shift(); } else { dest=null; if(pend){ const t=pend; pend=null; act(t); } } } }
    if(pend){ near(); if(target===pend){const t=pend;pend=null;dest=null;act(t);return;} }
    caio.g.rotation.y=Math.atan2(dir.x,dir.z); stepAcc+=dt; if(stepAcc>.34){stepAcc=0;step();} S.idle=0; }
  const t=performance.now()/1000*9; caio.legs.forEach((l,i)=>l.rotation.x=dir?Math.sin(t+i*Math.PI)*.6:0); caio.arms.forEach((a,i)=>a.rotation.x=dir?Math.sin(t+i*Math.PI+Math.PI)*.5:0);
  near(); }
function near(){ const p=caio.g.position; target=null; HS.lara&&HS.lara.at.copy(lara.g.position); let bd=1e9;
  for(const k in HS){ const hs=HS[k]; if(!hs.on()||!npcOk(k))continue; const d=p.distanceTo(hs.spot||hs.at); if(d<hs.r&&d<bd){bd=d;target=k;} }
  const pr=$('prompt'); if(target&&!S.busy){pr.textContent=(TOUCH?'Toque aqui · ':'Toque ou clique · ')+HS[target].label.charAt(0).toUpperCase()+HS[target].label.slice(1);pr.classList.remove('hide');} else pr.classList.add('hide'); }
const KEEP_GL=new Set(['exit','elevador','lounge','servidor','quadro','cofre','pasta','monitor']);
// depois do alarme (gente saindo) e durante a análise, não dá pra puxar conversa: só examinar
const npcOk=k=>{ const h=HS[k]; if(!h)return false; if(!(h.npc||k==='lara'))return true; if(S.scanOn)return false; if(S.cap===2&&S.c2&&S.c2.awayUntil>performance.now())return false; return true; };
const act=t=>{ if(S.busy||S.state!=='play'||!$('dlg').classList.contains('hide')||!HS[t]||!npcOk(t))return; S.idle=0; pend=null; if(!KEEP_GL.has(t)&&!/^d\d/.test(t)){ S.used=S.used||{}; S.used[t]=1; } HS[t].act(); };
const PROX=[]; const PSZ={board:[.6,2,5.6,1.6],sofa:[1.2,1.2,3.4,.6],kitchen:[1.6,1.1,1.3,.55],coffee:[.6,1,.6,1.4],table:[2.8,1.1,1.3,.55],trash:[.6,.6,.6,.3],plant:[1,2.2,1,1.1],marks:[.9,1.4,1,.7],exit:[3.6,2.4,.5,1.2]};
for(const k in PSZ){ const [w,hh,d,y]=PSZ[k]; const m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),new THREE.MeshBasicMaterial({visible:false})); m.position.copy(HS[k].at).setY(y); m.userData.hs=k; scene.add(m); PROX.push(m); }
const GL={}; for(const k in HS){ if(k==='lara')continue; const g=new THREE.Mesh(new THREE.ConeGeometry(.13,.3,4),new THREE.MeshBasicMaterial({color:0xff5fa8,transparent:true,opacity:0})); g.rotation.x=Math.PI; const halo=new THREE.Mesh(new THREE.ConeGeometry(.24,.5,4),new THREE.MeshBasicMaterial({color:0xe8358a,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false})); g.add(halo); g.userData.halo=halo; g.position.copy(HS[k].at).setY(HS[k].y||1.5); scene.add(g); GL[k]=g; }
const hsDone=k=>{ const h=HS[k]; if(h.done)return !!h.done(); return !!(S.used&&S.used[k])&&!h.keep; };
function glints(now){ const p=caio.g.position; for(const k in GL){ const g=GL[k],hs=HS[k]; if(!hs){ g.visible=false; continue; } const d=p.distanceTo(hs.spot||hs.at), vis=(S.state==='play'||S.state==='cut')&&hs.on()&&!hsDone(k)&&(k!=='exit'||S.obj===2), near=d<3.5; g.visible=true; const target=vis?(near?.85+.15*Math.sin(now/180):.5+.2*Math.sin(now/300+d)):0; g.material.opacity+=(target-g.material.opacity)*.12; g.userData.halo.material.opacity=g.material.opacity*.35; g.rotation.y=now/700; g.position.y=(hs.y||1.5)+.25+Math.sin(now/300)*.08; } }
const G=.25, GW=Math.round(W/G), GD=Math.round(D/G), cx=i=>-W/2+(i+.5)*G, cz=j=>-D/2+(j+.5)*G;
function findPath(from,to){ const ci=x=>Math.max(0,Math.min(GW-1,Math.floor((x+W/2)/G))), cj=z=>Math.max(0,Math.min(GD-1,Math.floor((z+D/2)/G)));
  const free=(i,j)=>!hit(cx(i),cz(j)); let gi=ci(to.x),gj=cj(to.z);
  if(!free(gi,gj)){ let best=null,bd=1e9; for(let i=0;i<GW;i++)for(let j=0;j<GD;j++)if(free(i,j)){const d=(i-gi)**2+(j-gj)**2;if(d<bd){bd=d;best=[i,j];}} if(!best)return null; [gi,gj]=best; }
  const si=ci(from.x),sj=cj(from.z), prev=new Int32Array(GW*GD).fill(-1), q=[si+sj*GW]; prev[si+sj*GW]=si+sj*GW;
  for(let h=0;h<q.length;h++){ const c=q[h],i=c%GW,j=(c/GW)|0; if(i===gi&&j===gj)break;
    for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const ni=i+di,nj=j+dj,n=ni+nj*GW; if(ni<0||nj<0||ni>=GW||nj>=GD||prev[n]!==-1||!free(ni,nj))continue; if(di&&dj&&(!free(i+di,j)||!free(i,j+dj)))continue; prev[n]=c;q.push(n);} }
  let c=gi+gj*GW; if(prev[c]===-1)return null; const pts=[]; while(c!==si+sj*GW){pts.push(new THREE.Vector3(cx(c%GW),0,cz((c/GW)|0)));c=prev[c];} return pts.reverse(); }
let path=[];

/* ---------- minimapa ---------- */
const mm=$('mmc').getContext('2d');
function drawMap(now){ const w=200,h=130,sx=w/(W+1),sz=h/(D+1),X=x=>(x+W/2+.5)*sx,Z=z=>(z+D/2+.5)*sz;
  mm.clearRect(0,0,w,h); mm.fillStyle='#1a1e24'; mm.fillRect(X(-W/2),Z(-D/2),W*sx,D*sz);
  mm.fillStyle='#2e353e'; colliders.forEach(c=>mm.fillRect(X(c.x0),Z(c.z0),(c.x1-c.x0)*sx,(c.z1-c.z0)*sz));
  mm.fillStyle='#3dbf6a'; mm.beginPath(); mm.arc(X(lara.g.position.x),Z(lara.g.position.z),4,0,7); mm.fill();
  const o=OBJ[S.obj]; if(o.p){ const q=o.p(), stalled=S.idle>50||now<S.objFlash, blink=stalled&&Math.floor(now/350)%2===0; mm.strokeStyle=stalled?'#e8358a':'#f2a33a'; mm.lineWidth=2;
    mm.beginPath(); mm.arc(X(q.x),Z(q.z),stalled?(blink?11:7):7,0,7); mm.stroke(); beacon.visible=stalled; beacon.position.set(q.x,2.6+Math.sin(now/200)*.15,q.z); beacon.material.opacity=blink?1:.4; }
  else beacon.visible=false;
  const p=caio.g.position,a=caio.g.rotation.y; mm.save(); mm.translate(X(p.x),Z(p.z)); mm.rotate(-a+Math.PI); mm.fillStyle='#00b7ac'; mm.beginPath(); mm.moveTo(0,-7);mm.lineTo(5,5);mm.lineTo(-5,5);mm.closePath(); mm.fill(); mm.restore();
  $('obj').innerHTML=o.t?'Objetivo · '+o.t+(S.idle>50?' <span>· Siga o ponto rosa</span>':''):''; $('mm').style.opacity=S.busy?0:1;
  if(S.obj!==S.lastObj){ S.lastObj=S.obj; S.objFlash=now+4000; S.hintAt=0; }
  if(S.state==='play'&&!S.busy&&S.idle>45&&now>(S.hintAt||0)){ S.hintAt=now+60000; showHint(HINTS[S.obj]); } }

const TUT=[{el:'mm',k:'minimapa',t:'Este é o minimapa. O ponto rosa mostra pra onde ir, e ele pisca quando o objetivo muda.'},
  {el:'invB',k:'inventário',t:'Aqui fica o inventário. Tudo o que você encontrar vai pra cá. Toque nele pra abrir e no X pra fechar.'},
  {el:null,k:'zoom',t:'Pra aproximar ou afastar a câmera, role a rodinha do mouse. No celular, faça o movimento de pinça com dois dedos.'},
  {el:null,k:'pistas',t:'A seta rosa marca o que dá pra examinar. Toque no chão pra andar e nas pessoas e objetos pra interagir.'},
  {el:'scanB',k:'análise',t:'Aperte espaço (ou toque aqui) pra analisar o ambiente por 4 segundos. Tudo fica preto e branco e aparecem pontos: vermelho é muito importante, amarelo é importante e azul são as pessoas. Só dá pra usar duas vezes por capítulo.'}];
function tutorial(done){ let seen=false; try{ seen=!!localStorage.getItem('theacordo.tut'); }catch(e){} if(seen){ done(); return; }
  const T=$('tut'), ring=$('tut').querySelector('.ring'); let i=0; S.busy=true; T.classList.remove('hide');
  const show=()=>{ const s=TUT[i]; $('tutK').textContent=s.k; $('tutT').textContent=s.t; click();
    if(s.el){ const r=$(s.el).getBoundingClientRect(); Object.assign(ring.style,{left:(r.left-8)+'px',top:(r.top-8)+'px',width:(r.width+16)+'px',height:(r.height+16)+'px',opacity:1,borderWidth:'2px'}); const c=$('tut').querySelector('.card'); c.style.top=(r.top>innerHeight/2?'34%':'66%'); }
    else { Object.assign(ring.style,{left:'50%',top:'50%',width:'0px',height:'0px',opacity:1,borderWidth:'0px'}); $('tut').querySelector('.card').style.top='50%'; } };
  T.onclick=()=>{ i++; if(i>=TUT.length){ T.classList.add('hide'); T.onclick=null; S.busy=false; try{ localStorage.setItem('theacordo.tut','1'); }catch(e){} done(); return; } show(); };
  show(); }
const HINTS=['A Lara está na poltrona rosa, no canto do lounge. Toque nela pra conversar.','Examine o chão perto do piano e o próprio piano. A seta rosa mostra o que dá pra examinar.','A saída é a porta de vidro no fundo do lounge, que dá pro elevador. Siga a seta rosa.',''];
function showHint(t){ if(!t)return; const el=$('hintT'); el.innerHTML='<b>Dica</b> '+t; el.classList.add('on'); tone(880,0,.25,'sine',.05); tone(1318,.12,.4,'sine',.04); clearTimeout(el._t); el._t=setTimeout(()=>el.classList.remove('on'),7000); }

/* ---------- diálogo ---------- */
let queue=[],typing=null,full='',done=null;
function say(lines,cb){ queue=lines.slice(); done=cb; S.busy=true; dest=null; pend=null; path=[]; $('prompt').classList.add('hide'); $('dlg').classList.remove('hide'); next(); }
function next(){ if(typing){clearInterval(typing);typing=null;$('dText').textContent=full;return;}
  const l=queue.shift(); if(!l){ $('dlg').classList.add('hide'); S.busy=false; S.dlgEnd=performance.now(); const d=done;done=null; d&&d(); return; }
  if(l.n==='Número desconhecido'){ $('dlg').classList.add('hide'); if(l.fx)l.fx(); phoneMsg({from:l.n,text:l.t,hora:l.hora,relogio:l.relogio},()=>{ S.busy=true; $('dlg').classList.remove('hide'); next(); }); return; }
  if(l.fx)l.fx(); if(l.fx2){ const o=l.fx2; $('dlg').classList.add('hide'); queue.unshift({...l,fx:null,fx2:null}); phoneMsg({...o,text:''},()=>{ S.busy=true; $('dlg').classList.remove('hide'); next(); }); return; }
  const pic=PIC[l.n]||(l.n&&PIC[l.n.split(' ')[0]]); $('dPic').classList.toggle('hide',!pic); if(pic)$('dPic').src=pic;
  $('dName').textContent=who(l.n); $('dText').className=l.th?'th':''; full=l.t; let i=0; $('dText').textContent='';
  typing=setInterval(()=>{ $('dText').textContent=full.slice(0,++i); if(full[i-1]&&full[i-1]!==' ')key(); if(i>=full.length){clearInterval(typing);typing=null;} },32); }
function forceFree(){ if(S.picking)closePick(); if(S.insp)closeInsp(); if(S.state==='inv')closeInv(); if(S.state==='ovl')$('ovl')._close(); if(S.state==='piano')closePiano(); if(S.state==='piano2')closeSide();
  if(S.state==='phone'){ $('phone').classList.remove('on'); $('phone').classList.add('hide'); }
  queue=[]; done=null; if(typing){clearInterval(typing);typing=null;} $('dlg').classList.add('hide'); S.decGen=(S.decGen||0)+1; S.onNum=null; $('dec').classList.add('hide'); tension=false; S.state='play'; S.busy=false; }
function typewriter(lines,cb){ const el=$('type'); let li=0,ci=0,skip=false; el.textContent='';
  const parse=s=>{ const out=[]; let hl=false; for(const ch of s){ if(ch==='*'){hl=!hl;continue;} out.push([ch,hl]); } return out; };
  let node=null, nodeHl=null;
  const put=(ch,hl)=>{ if(!node||nodeHl!==hl){ node=document.createElement('span'); if(hl)node.className='hl'; nodeHl=hl; el.appendChild(node); } node.textContent+=ch; };
  const go=()=>{ if(li>=lines.length){S.introNext=null;setTimeout(cb,500);return;} const t=parse(lines[li]);
    const iv=setInterval(()=>{ if(skip){ while(ci<t.length)put(...t[ci++]); }else{ const c=t[ci++]; put(...c); if(c[0]!==' '&&c[0]!=='\n')key(); } if(ci>=t.length){clearInterval(iv);bell();skip=false;S.introNext=()=>{put('\n\n',false);li++;ci=0;if(li%3===0){el.textContent='';node=null;}go();};}},30);
    S.introNext=()=>{skip=true;}; }; go(); }

/* ---------- integridade e decisão ---------- */
function integ(d){ sting(); S.integ+=d; const el=$('integ'); el.style.color=d>0?'var(--teal)':'var(--pink)'; $('crack').style.display=d>0?'none':''; $('integT').textContent=d>0?'Integridade +':'Integridade −'; el.classList.add('on'); d>0?up():down(); setTimeout(()=>el.classList.remove('on'),2200); }
function decide(q,opts,cb,o){ const gen=S.decGen=(S.decGen||0)+1; S.busy=true; tension=true; climax(); const words=(q+' '+opts.map(o=>o.t).join(' ')).split(/\s+/).length; const total=Math.min(30,Math.max(10,8+words/4))*(S.slow?1.5:1)*(o&&o.mult||1), t0=performance.now();
  $('dQ').textContent=q; $('dOpts').innerHTML=opts.map((o,i)=>`<button data-i="${i}">${o.t}</button>`).join(''); $('dec').classList.remove('hide'); $('hes').classList.add('hide');
  let lastTick=0,over=false,raf;
  const finish=(i,to)=>{ if(over||gen!==S.decGen)return; over=true; cancelAnimationFrame(raf); S.onNum=null; tension=false; $('dOpts').innerHTML=''; setTimeout(()=>{$('dec').classList.add('hide');S.busy=false;cb(i);},to?1300:250); };
  $('dOpts').onclick=e=>{const b=e.target.closest('button');if(b)finish(+b.dataset.i);}; S.onNum=n=>{if(n>=1&&n<=opts.length)finish(n-1);};
  const loop=()=>{ if(gen!==S.decGen)return; if(o&&o.free){ $('barF').style.width='0%'; return; } const left=1-(performance.now()-t0)/1000/total; $('barF').style.width=Math.max(0,left*100)+'%'; pulseRate=.25+.35*left; if(left<.34&&performance.now()-lastTick>500){tick();lastTick=performance.now();}
    if(left<=0){$('hes').classList.remove('hide'); finish(Math.floor(Math.random()*opts.length),true); return;} raf=requestAnimationFrame(loop); }; loop(); }
function climax(){ [146.8,174.6,220,293.7].forEach((f,i)=>tone(f,i*.06,2.2,'sawtooth',.05,mus)); noise(.5,.06,200,mus); }

/* ---------- a cena ---------- */
function talkLara(){
  if(!S.talked){ S.talked=true; say([{n:'Lara',t:'Caio! Você viu o grupo? O Victor não apareceu. Ninguém consegue falar com ele.'},{n:'Caio',t:'O Victor? Ele não falta nem doente.'},{n:'Lara',t:'E o financeiro travou tudo de madrugada. Tá todo mundo falando em transferência.'},{n:'Lara',t:'Me fala uma coisa... você também recebeu uma mensagem anônima agora há pouco?'}],()=>{
      decide('A Lara quer saber da mensagem anônima.',[{t:'Mostrar a mensagem pra ela'},{t:'Dizer que não recebeu nada'}],i=>{ S.d1=i;
        const tail=[{n:'Lara',t:'E o Bruno? Nem sinal ainda. Ontem ele reclamou que alguém mexeu no piano dele. Você sabe como ele é com aquele piano.'},{n:'Lara',t:'Vou ficar por aqui. Se achar alguma coisa, me chama.'}];
        if(i===0){integ(1); say([{n:'Caio',t:'Recebi. Olha: "Um de vocês já sabia."'},{n:'Lara',t:'É a mesma que eu recebi. Palavra por palavra.'},...tail],()=>{S.obj=1;});}
        else {integ(-1); say([{n:'Caio',t:'Mensagem? Não, não recebi nada.'},{n:'Lara',t:'Ah. Tá. Achei que tinha mandado pra todo mundo...'},...tail],()=>{S.obj=1;});} }); }); }
  else if(S.ssd&&!S.lAsked){ S.lAsked=true; say([{n:'Lara',t:'Você tá com uma cara... achou alguma coisa?'},{n:'Caio',t:'Ainda não sei. Depois a gente conversa.'},{t:'Melhor pensar antes de falar. A saída é pelo elevador.',th:1}]); }
  else say([{n:'Lara',t:S.marks?'O piano? O Bruno vai surtar se souber que mexeram de novo.':'Dá uma olhada por aí. Alguém deixou rastro, eu tenho certeza.'}]); }
function findSSD(){ S.ssd=true; S.obj=2; say([{t:'Com o piano afastado, dá pra ver a parte de trás.',th:1},{t:'Preso com fita na madeira: um SSD externo. Na fita, uma lua desenhada à caneta.'},{t:'Quem escondeu isso sabia que ninguém mexe nesse piano. Só o Bruno.',th:1}],()=>pickup('ssd')); }
function leaveLounge(){
  if(!S.piano){ say([{t:'Ainda não. Aquele piano no fundo... o Bruno não deixa ninguém nem encostar nele.',th:1},{t:'E tem marca de arrasto no chão, bem do lado. Alguém mexeu nele de madrugada. Eu preciso olhar antes de sair.',th:1}]); return; }
  if(!S.ssd){ say([{t:'Tem alguma coisa nesse lounge que ainda não fecha...',th:1}],()=>decide('Sair do lounge agora?',[{t:'Continuar procurando'},{t:'Sair mesmo assim'}],i=>{ if(i===0)return;
      S.d2=undefined; S.left=true; if(!S.talked){ say([{n:'Lara',t:'Caio? Tudo bem? Você nem falou comigo hoje.'},{t:'Talvez eu tenha deixado alguma coisa pra trás.',th:1}],endProto); return; }
      say([{n:'Lara',t:'Já vai? Espera... o Bruno ainda não apareceu e não responde ninguém.'},{n:'Lara',t:'Você vai atrás dele ou deixa isso pra lá?'}],()=>decide('A Lara está preocupada com o Bruno.',[{t:'Dizer que vai procurar o Bruno'},{t:'Dizer que não é problema seu'}],j=>{ S.d3=j;
        if(j===0){ integ(1); say([{n:'Caio',t:'Eu vou atrás dele. Se ele sabe de alguma coisa, eu quero ouvir.'},{n:'Lara',t:'Me avisa. Sério.'},{t:'Talvez eu tenha deixado alguma coisa pra trás.',th:1}],endProto); }
        else { integ(-1); say([{n:'Caio',t:'O Bruno sabe se cuidar.'},{n:'Lara',t:'...Tá. Cada um por si, então.',fx:()=>tone(98,0,1.2,'sine',.15)},{t:'Talvez eu tenha deixado alguma coisa pra trás.',th:1}],endProto); } })); })); return; }
  say([{n:'Lara',t:'Caio, espera! Você achou alguma coisa, não achou?'}],()=>{
    decide('O SSD está no seu bolso. A Lara está esperando.',[{t:'Mostrar o SSD e pedir ajuda'},{t:'Disfarçar e sair'}],i=>{ S.d2=i; S.choice=i;
      if(i===0){integ(1); say([{n:'Caio',t:'Estava atrás do piano.'},{n:'Lara',t:'Uma lua... O Victor desenhava isso nas anotações dele. Então ele planejou tudo.'},{n:'Lara',t:'Tô com você, Caio.'}],endProto);}
      else {integ(-1); say([{n:'Caio',t:'Nada. Só fui pegar um café.'},{n:'Lara',t:'...Tá bom.',fx:()=>tone(98,0,1.2,'sine',.15)}],endProto);} }); }); }
function onKey(e){ const k=e.key.toLowerCase();
  if(S.state==='pause'){ if(k==='escape'||k==='p')closePause(); return; }
  // tecla usada pra fechar fala, item ou painel não pode, logo em seguida, abrir outra interação
  if(S.state!=='play'||S.busy||!$('dlg').classList.contains('hide'))S.dlgEnd=performance.now();
  if(S.picking){ if(k==='enter'||k===' '||k==='e'||k==='escape')closePick(); return; }
  if(S.state==='phone'){ if(k==='enter'||k===' '||k==='e')S.phoneNext&&S.phoneNext(); return; }
  if(S.insp){ if(k==='escape'||k==='enter'||k===' '||k==='e'||k==='i'||k==='tab'){e.preventDefault();closeInsp();} return; }
  if(S.state==='inv'){ if(k==='i'||k==='escape'||k==='tab'){e.preventDefault();closeInv();} return; }
  if(S.state==='play'&&(k==='i'||k==='tab')){ e.preventDefault(); openInv(); return; }
  if(S.state==='splash'){startTrailer();return;}
  if(S.state==='credits'){ if(k==='escape')location.reload(); return; }
  if(S.state==='board'){ if(k==='escape'){$('bExit').click();} return; }
  if(S.state==='piano2'){ if(k==='escape')closeSide(); return; }
  if(S.state==='piano'){ if(k==='escape'){closePiano();return;} const i=WKEYS.indexOf(k); if(k.length===1&&i>=0&&!e.repeat)pkey(i); const j=BKEYS.indexOf(k); if(k.length===1&&j>=0&&!e.repeat)pbkey(j); return; }
  if(S.state==='intro'&&(k==='enter'||k===' ')){S.introNext&&S.introNext();return;}
  if(S.onNum&&/^[1-9]$/.test(k)){S.onNum(+k);return;}
  if(S.state==='ovl'){ if(k==='escape')$('ovl')._close(); return; }
  if(S.state!=='play'&&S.state!=='cut')return;
  if(!$('dlg').classList.contains('hide')&&(k==='enter'||k===' '||k==='e')){next();return;}
  if(k===' '&&S.state==='play'&&!S.busy){ e.preventDefault(); scan(); return; }
  if(k==='escape'&&S.state==='play'&&!S.busy){ openPause(); return; }
  // a tecla que fecha uma fala não pode abrir outra interação sem querer
  if(!S.busy&&(k==='e'||k==='enter')&&target&&performance.now()-(S.dlgEnd||0)>450)act(target); }
$('dlg').onclick=()=>next(); $('intro').onclick=()=>S.introNext&&S.introNext();
const freeNow=()=>$('dlg').classList.contains('hide')&&$('dec').classList.contains('hide')&&!S.picking&&!S.insp;
function endProto(){ S.state='leaving'; S.busy=true; pend=null; dest=null; saveGame({cap:(S.cap||1)+1,fresh:true,done:false}); try{localStorage.setItem('acordo.save',JSON.stringify({cap:1,ssd:!!S.ssd,d1:S.d1,d2:S.d2,bonus:{tecla:!!S.bonus,cracha:!!S.badge,bilhete:!!S.board,chave:!!S.key},integ:S.integ}));}catch(e){}
  setTimeout(function mapGo(){ if(!freeNow())return setTimeout(mapGo,300); S.state='map'; tension=false; ['mm','chap','prompt','invB'].forEach(i=>$(i).classList.add('hide'));
  const told=S.d2===0, m1=S.d1===0, TK=!!S.talked, B=!!S.bonus, C=!!S.badge;
  const N={l:{x:90,y:215,t:'Lounge',on:1},a:{x:290,y:120,t:'Mostrou a mensagem',on:TK&&m1},b:{x:290,y:310,t:'Negou a mensagem',on:TK&&!m1},m:{x:490,y:215,t:'Marcas no chão',on:!!S.marks},x:{x:490,y:395,t:'Crachá no sofá',on:C},s:{x:690,y:215,t:'SSD atrás do piano',on:!!S.ssd},o:{x:890,y:215,t:S.d3===0?'Foi atrás do Bruno':S.d3===1?'Saiu sozinho':'Saiu do lounge',on:!S.ssd},k:{x:690,y:395,t:'Tecla desafinada',on:B},q:{x:490,y:475,t:'Bilhete atrás da foto',on:!!S.board},y:{x:690,y:475,t:'Chave no vaso',on:!!S.key},c:{x:890,y:120,t:'Mostrou o SSD',on:told},g:{x:890,y:310,t:'Disfarçou',on:S.ssd&&!told}};
  const d1=!TK?'l':m1?'a':'b', E=[['l','a',TK&&m1],['l','b',TK&&!m1],['a','m',m1&&!!S.marks],['b','m',!m1&&!!S.marks],[d1,'o',!S.marks&&!S.ssd],[d1,'x',C],['m','s',!!S.ssd],['m','o',!!S.marks&&!S.ssd],['m','k',B],[d1,'q',!!S.board],['m','y',!!S.key],['s','c',told],['s','g',!!S.ssd&&!told]];
  const last=!S.ssd?'o':told?'c':'g'; $('map').querySelector('.kick').textContent='capítulo 1'; $('map').querySelector('h2').textContent='A transferência';
  renderMap(N,E,last,S.ssd?'Suas ações te trouxeram até aqui.':'Suas ações te trouxeram até aqui. O que ficou pra trás pode fazer falta lá na frente.'); },1200); }

function renderMap(N,E,last,MSG){
  const W=170,H=44, path=(a,b)=>{const A=N[a],Bn=N[b]; if(A.x===Bn.x)return `M${A.x} ${A.y+H/2} V${Bn.y-H/2}`; const mx=(A.x+W/2+Bn.x-W/2)/2; return `M${A.x+W/2} ${A.y} H${mx} V${Bn.y} H${Bn.x-W/2}`;};
  const lock=(x,y)=>`<path d="M${x} ${y-2} h11 v12 h-11z M${x+2} ${y-2} v-4 a3.5 3.5 0 0 1 7 0 v4" fill="none" stroke="#ffffff55" stroke-width="1.6"/>`;
  let s=`<defs><filter id="gl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  s+=E.map(([a,b,on],i)=>`<path class="ed" id="e${i}" d="${path(a,b)}" stroke="${on?'#00b7ac':'#ffffff26'}" stroke-width="${on?3:2}" ${on?'filter="url(#gl)"':''}/>`).join('');
  s+=Object.entries(N).map(([k,n])=>`<g class="nd" id="n${k}"><rect x="${n.x-W/2}" y="${n.y-H/2}" width="${W}" height="${H}" rx="6" fill="${n.on?'#0b2624':'#0d0f12'}" stroke="${n.on?(k===last?'#e8358a':'#00b7ac'):'#ffffff30'}" stroke-width="${n.on?2:1.5}" ${n.on?'':'stroke-dasharray="5 5"'} ${n.on?'filter="url(#gl)"':''}/>${n.on?`<text x="${n.x}" y="${n.y+5}" text-anchor="middle" font-family="Rethink Sans" font-weight="600" font-size="15" fill="#fff">${n.t}</text>`:lock(n.x-30,n.y)+`<text x="${n.x+10}" y="${n.y+5}" text-anchor="middle" font-family="Rethink Sans" font-size="15" fill="#ffffff70">???</text>`}</g>`).join('');
  const svg=$('mapSvg'); svg.innerHTML=s; $('map').classList.remove('hide'); $('mnext').style.opacity=0; $('bNext').style.opacity=0; $('mbarF').style.width='0';
  E.forEach((_,i)=>{const p=$('e'+i),L=p.getTotalLength();p.style.strokeDasharray=E[i][2]?L:'5 6';p.style.strokeDashoffset=E[i][2]?L:0;p.style.opacity=E[i][2]?1:0;});
  // revela coluna por coluna, do início ao fim: o que foi feito e o que ficou bloqueado
  const cols=[...new Set(Object.values(N).map(n=>n.x))].sort((a,b)=>a-b), total=Object.keys(N).length; let ci=0, shown=0;
  svg.querySelectorAll('.nd').forEach(g=>{ const k=g.id.slice(1); if(!N[k].on)g.classList.add('lk'); });
  const tip=$('mtip'); svg.onmousemove=e=>{ const g=e.target.closest('.lk.on'); if(g){tip.textContent='Você poderia ter feito outra coisa aqui.';tip.style.left=(e.clientX+14)+'px';tip.style.top=(e.clientY+14)+'px';tip.style.opacity=1;} else tip.style.opacity=0; };
  const tickNode=()=>{ if(ci>=cols.length){ tone(98,0,1.6,'sawtooth',.06,mus); setTimeout(()=>{ up(); $('mbarF').style.width='100%'; $('mnext').textContent=MSG; $('mnext').style.opacity=1; setTimeout(()=>{$('bNext').style.opacity=1;},900); },700); return; }
    const x=cols[ci++], keys=Object.keys(N).filter(k=>N[k].x===x);
    E.forEach((ed,i)=>{ if(N[ed[1]].x!==x)return; const p=$('e'+i); if(ed[2]){p.style.strokeDashoffset=0;} else {p.style.transition='opacity .5s';p.style.opacity=1;} });
    noise(.08,.04,3000);
    setTimeout(()=>{ keys.forEach(k=>{ $('n'+k).classList.add('on'); if(N[k].on)shown++; }); const hit=keys.some(k=>N[k].on); tone(keys.includes(last)?660:hit?440:220,0,.5,'triangle',.08,sfx);
      $('pct').textContent=Math.round(shown/total*100)+'% concluído'; $('mbarF').style.width=Math.round(ci/cols.length*85)+'%'; setTimeout(tickNode,650); },x===cols[0]?0:420); };
  tone(55,0,2,'sine',.3,mus); setTimeout(tickNode,700); }

$('prompt').addEventListener('click',e=>{ e.stopPropagation(); if(target&&!S.busy&&S.state==='play')act(target); });
