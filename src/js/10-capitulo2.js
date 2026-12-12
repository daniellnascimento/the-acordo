/* ================= capítulo 2 · Todos têm segredos ================= */
ITEMS.acordo={n:'Acordo de parceria',img:'art/re_acordo.jpg',d:'L.A. Group e Vértice Participações, 2026. Na segunda página, a sua assinatura, circulada em caneta vermelha.'};
ITEMS.cartao={n:'Cartão da Vértice',img:'art/re_cartao.jpg',d:'Cartão preto, logo prateado. Nenhum endereço, nenhum telefone. Só um e-mail.'};
ITEMS.print={n:'Print da DM no Discord',img:'art/re_print.jpg',d:'Mensagem direta de @bianca.ferraz, sexta às 22h58: "urgente. apaga a mensagem do canal #financeiro agora. não comenta com ninguém."'};
ITEMS.registros={n:'Registros de acesso',img:'art/re_registros.jpg',d:'16/03. Às 2h58, "caio.morelli · consultar arquivos". Às 3h08, "elisa.martins · alterar permissão". Às 3h12, "transferência autorizada". Uma linha riscada à caneta.'};
ITEMS.excecao={n:'Exceção operacional',img:'art/re_excecao.jpg',d:'Aprovado por Victor Salles em 14/03/2026. Solicitante: em branco.'};
ITEMS.agenda={n:'Agenda do Victor',img:'art/re_agenda.jpg',d:'Estava no armário 3. Sexta, 14/03: "22h · Vértice". Embaixo, com outra caneta: "não confiar no B."'};
setTimeout(()=>{ ['acordo','cartao','print','registros','excecao','agenda'].forEach(k=>{ const im=new Image(); im.src=ITEMS[k].img; ITEM_CACHE.push(im); }); },2500);
PIC['Número desconhecido']=null;
const OF=new THREE.Group(); OF.visible=false; scene.add(OF);
const NPC2={}, ARROW2={};
let officeBuilt=false;
function buildOffice(){ if(officeBuilt)return; officeBuilt=true; const P=OF;
  // chão, paredes do fundo e faixa rosa
  box(W,.2,D,M(0x33363c),0,-.1,0,P); for(let i=-7;i<=7;i+=2)box(.03,.01,D,M(0x2a2d32),i,.01,0,P); for(let j=-4;j<=4;j+=2)box(W,.01,.03,M(0x2a2d32),0,.01,j,P);
  box(W,H,.25,M(0x2b2e33),0,H/2,-D/2-.12,P); box(.25,H,D+.25,M(0x34373c),-W/2-.12,H/2,-.12,P);
  box(W,.12,.28,M(0xe8358a,0xe8358a,.8),0,H-.06,-D/2-.05,P);
  // sala de reunião de vidro (fundo, à esquerda)
  box(.05,2.4,3.4,glassM,-3.6,1.2,-3.3,P); box(2.6,2.4,.05,glassM,-6.7,1.2,-1.6,P); box(.8,2.4,.05,glassM,-4,1.2,-1.6,P);
  box(.08,.08,3.4,alu,-3.6,2.42,-3.3,P); box(4.4,.08,.08,alu,-5.8,2.42,-1.6,P); box(.06,2.4,.06,alu,-3.6,1.2,-1.6,P); box(.06,2.4,.06,alu,-5.4,1.2,-1.6,P); box(.06,2.4,.06,alu,-4.4,1.2,-1.6,P);
  solid(-3.6,-3.3,.12,3.4); solid(-6.7,-1.6,2.6,.12); solid(-4,-1.6,.8,.12);
  box(2.6,.06,1.2,M(0xcfe9ec,0x0b2a2c,.25),-6,.78,-3.4,P); [-7.1,-4.9].forEach(x=>[-3.9,-2.9].forEach(z=>box(.06,.76,.06,alu,x,.38,z,P))); solid(-6,-3.4,2.6,1.2,'mesa');
  for(const x of[-7,-6,-5]){ box(.45,.5,.45,M(0x1d1f24),x,.25,-4.35,P); }
  box(.04,1,1.8,M(0x0b0d10),-7.96,1.5,-3.4,P); box(.03,.9,1.7,M(0x0f3b46,0x00b7ac,.35),-7.93,1.5,-3.4,P);
  box(.5,.03,.35,M(0x222428,0x00b7ac,.4),-6.4,.83,-2.95,P);                                            // notebook da Nina
  // elevador (fundo, centro)
  box(1.5,2.1,.03,steel,.6,1.05,-D/2+.06,P); box(.02,2.1,.04,M(0x30363c),.6,1.05,-D/2+.075,P); box(1.7,.08,.04,steel,.6,2.15,-D/2+.06,P);
  box(.34,.1,.03,new THREE.MeshBasicMaterial({color:0xff7f3a}),.6,2.32,-D/2+.06,P);
  // porta de emergência (fundo, ao lado do elevador), com placa verde de saída
  box(1.1,2.15,.06,M(0x3a3f45),-1,1.08,-D/2+.05,P); box(1.2,.06,.08,steel,-1,2.18,-D/2+.06,P);
  EXD={leaf:box(1,2.05,.05,M(0x6b7178,0x101418,.2),-1,1.03,-D/2+.09,P),until:0,k:0}; box(.06,.04,.3,M(0xcfd3d8),-.62,1.05,-D/2+.14,P);
  { const c=document.createElement('canvas'); c.width=256; c.height=96; const g=c.getContext('2d'); g.fillStyle='#0c8a3e'; g.fillRect(0,0,256,96); g.fillStyle='#eafff1'; g.font='bold 40px sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('Saída',150,50);
    g.strokeStyle='#eafff1'; g.lineWidth=7; g.beginPath(); g.arc(44,26,8,0,7); g.stroke(); g.beginPath(); g.moveTo(42,36); g.lineTo(36,60); g.lineTo(52,82); g.moveTo(38,56); g.lineTo(22,80); g.moveTo(40,42); g.lineTo(58,50); g.moveTo(40,42); g.lineTo(24,48); g.stroke();
    const t=new THREE.CanvasTexture(c); const s=new THREE.Mesh(new THREE.PlaneGeometry(.75,.28),new THREE.MeshBasicMaterial({map:t})); s.position.set(-1,2.45,-D/2+.1); P.add(s); const gl=new THREE.PointLight(0x2aff8a,2.5,3,1.5); gl.position.set(-1,2.3,-D/2+.5); P.add(gl); }
  // impressora
  box(.9,.9,.7,M(0xe4e4e2),-2.6,.45,-4.4,P); box(.9,.08,.7,M(0x2a2d32),-2.6,.94,-4.4,P); box(.5,.02,.3,M(0xffffff),-2.6,.99,-4.2,P); solid(-2.6,-4.4,1,.8,'impressora');
  // corredor dos fundos (fundo, à direita), parede de vidro com leitor de crachá
  box(4.4,2.4,.05,glassM,5.8,1.2,-3.2,P); box(4.4,.08,.08,alu,5.8,2.42,-3.2,P); box(.15,2.4,1.8,M(0x2b2e33),2.6,1.2,-4.1,P); box(.06,2.4,.06,alu,3.6,1.2,-3.2,P);
  solid(5.8,-3.2,4.4,.12); solid(2.6,-4.1,.2,1.8);
  box(.12,.18,.04,M(0x111111),3.75,1.2,-3.14,P); box(.06,.04,.02,new THREE.MeshBasicMaterial({color:0x2aff8a}),3.75,1.26,-3.11,P);
  for(let i=0;i<4;i++){ const x=4.4+i*.75; box(.7,1.9,.5,M(i===2?0x3a6b7a:0x55606a),x,.95,-4.72,P); box(.08,.12,.02,M(0xdddddd),x+.22,1.1,-4.46,P); box(.2,.12,.02,M(0xf2efe8),x,1.65,-4.46,P); }
  solid(5.5,-4.72,3,.55,'armários');
  // mesas do escritório aberto
  const desk=(x,z,col)=>{ box(1.8,.06,.8,M(0xe9e6df),x,.76,z,P); [-.82,.82].forEach(dx=>box(.05,.74,.7,alu,x+dx,.37,z,P)); box(.7,.44,.04,M(0x111111),x,1.07,z-.28,P); box(.64,.38,.02,M(0x0f2a33,col||0x00b7ac,.5),x,1.07,z-.25,P); box(.06,.22,.06,M(0x222222),x,.88,z-.3,P); box(.45,.03,.16,M(0x2a2d32),x,.8,z+.05,P); box(.5,.5,.5,M(0x1d1f24),x,.25,z+.75,P); solid(x,z,1.9,.9); };
  desk(-1.2,.4); desk(2.8,.4,0xe8358a); desk(-1.2,2.9); desk(2.8,2.9); desk(6.4,.4); desk(6.4,2.9,0xe8358a);
  box(.5,.03,.32,M(0xf2efe8),-1.5,.8,.55,P); box(.4,.02,.25,M(0xc8b48a),-1.5,.82,.55,P);                     // envelope na mesa do Caio
  box(.12,.01,.08,M(0x111111),3.3,.8,.55,P);                                                                  // cartão na mesa da Bianca
  cyl(.06,.12,M(0xe8358a),2.3,.85,.3,10);
  // lounge (canto da frente, à esquerda)
  const teal=M(0x00b7ac,0x003a37,.4); box(1,.45,2.8,teal,-7.4,.32,3,P); box(.3,.8,2.8,teal,-7.8,.75,3,P); box(1,.65,.3,teal,-7.4,.5,1.55,P); box(1,.65,.3,teal,-7.4,.5,4.45,P); solid(-7.5,3,1.2,3.2,'sofá');
  box(3.2,.02,3,M(0x4a4d52),-6,.02,3,P); cyl(.45,.42,M(0x2840a0),-6.1,.21,3.1); solid(-6.1,3.1,.9,.9);
  const plant=(x,z)=>{ cyl(.3,.55,teal,x,.27,z,6); for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.11,1.1,4),M(0x2f9a4a));c.position.set(x+Math.sin(i)*.2,1,z+Math.cos(i)*.2);c.rotation.z=Math.sin(i*2)*.5;P.add(c);} solid(x,z,.7,.7); };
  plant(-7.3,.5); plant(1.95,-4.5); plant(7.4,4.3);
  // luzes
  const L=(c,i,x,y,z)=>{const l=new THREE.PointLight(c,i,0,1);l.position.set(x,y,z);P.add(l);};
  L(0x00b7ac,10,-6,2.2,-3.3); L(0xe8358a,10,5.6,2.2,-4.2); L(0xd8fff8,10,1,3,1.5); L(0xe8358a,6,-6,1.8,3);
  // pessoas
  const place=(k,p,x,z,ry,home)=>{ NPC2[k]=p; p.g.position.set(x,0,z); p.g.rotation.y=ry; p.home=home||[x,z]; };
  place('bianca',biaP,2.8,-.45,0); place('nina',juliaP,-6.4,-2.3,Math.PI); place('elisa',raiP,6.9,-3.85,-Math.PI/2); place('ricardo',ceoP,.3,-4.4,0); place('bruno',ivanP,1,-4.4,0);
  ivanP.arms.forEach(a=>a.rotation.x=0);
  for(const k in NPC2){ const a=new THREE.Mesh(new THREE.ConeGeometry(.16,.36,4),new THREE.MeshBasicMaterial({color:0xe8358a,transparent:true})); a.rotation.x=Math.PI; a.visible=false; OF.add(a); ARROW2[k]=a; }
}
const C2_TALK=['lara','bianca','nina','elisa'];
const c2done=k=>!!(S.c2&&S.c2[k]);
function c2count(){ return C2_TALK.filter(c2done).length; }
function npcSolid(){ ['bianca','nina','elisa'].forEach(k=>{ const p=NPC2[k].g.position; solid(p.x,p.z,.55,.55,k); }); if(S.c2.socios){ ['ricardo','bruno'].forEach(k=>{ const p=NPC2[k].g.position; solid(p.x,p.z,.6,.6,k); }); } }
function c2Colliders(){ colliders.length=0; buildOfficeColliders(); }
let OFFICE_COLL=null;
function buildOfficeColliders(){ if(OFFICE_COLL){ OFFICE_COLL.forEach(c=>colliders.push(c)); } const p=lara.g.position; solid(p.x,p.z,.55,.55,'lara'); npcSolid(); }
function enterOffice(){
  sitLara(false); const keep=new Set([caio.g,lara.g,beacon,laraArrow,OF]); extras.forEach(e=>keep.add(e.g));
  scene.children.forEach(o=>{ if(!keep.has(o)&&!o.isLight)o.visible=false; }); scene.children.forEach(o=>{ if(o.isLight&&o.parent===scene&&o.isPointLight)o.intensity*=.8; });
  colliders.length=0; buildOffice(); OFFICE_COLL=colliders.slice(); OF.visible=true;
  [biaP,juliaP,raiP].forEach(p=>p.g.visible=true); [ceoP,ivanP].forEach(p=>p.g.visible=!!S.c2.socios); vicP.g.visible=false;
  if(S.c2.socios){ ceoP.g.position.set(-1.6,0,-3.2); ivanP.g.position.set(-.6,0,-3.6); }
  if(S.c2.d5===0){ juliaP.g.position.set(-1.2,0,3.75); juliaP.g.rotation.y=Math.PI; }
  lara.g.position.set(-5.2,0,2.2); lara.home=[-5.2,2.2];
  colliders.length=0; buildOfficeColliders();
  // hotspots do capítulo 2
  for(const k in HS)delete HS[k]; PROX.length=0; for(const k in GL){ GL[k].visible=false; delete GL[k]; }
  const npc=(k,label,act,dx,dz)=>({npc:NPC2[k],get at(){return NPC2[k].g.position;},get spot(){const p=NPC2[k].g.position;return V(p.x+(dx||0),p.z+(dz??.95));},r:1.25,label,on:()=>NPC2[k].g.visible,act});
  Object.assign(HS,{
    lara:{at:V(0,0),spot:null,r:1.5,label:'conversar com a Lara',on:()=>true,act:c2Lara},
    bianca:npc('bianca','conversar com a Bianca',c2Bianca,-1.05,0),
    nina:npc('nina','conversar com a Nina',c2Nina,.95,.1),
    elisa:npc('elisa','conversar com a Elisa',c2Elisa,-.95,.1),
    ricardo:npc('ricardo','falar com o Ricardo',()=>say([{n:'Ricardo',t:S.c2.d4===2?'Eu tô de olho, Caio.':'Até o fim do dia eu quero um nome.'}])),
    bruno:npc('bruno','falar com o Bruno',()=>say([{n:'Bruno',t:S.ssd?'Ninguém encosta no meu piano. Ninguém.':'Agora não, Caio. Tô olhando os registros.'}])),
    mesa:{at:V(-1.4,.5),spot:V(-1.3,1.35),r:1.1,y:1.2,label:'olhar a sua mesa',on:()=>true,done:()=>!!S.c2.mesa,lvl:'r',act:c2Mesa},
    cartao:{at:V(3.3,.5),spot:V(3.4,1.35),r:1.1,y:1.2,label:'olhar a mesa da Bianca',on:()=>!S.c2.cartao,keep:1,lvl:'r',act:c2Cartao},
    impressora:{at:V(-2.6,-4.4),spot:V(-2.6,-3.45),r:1.1,y:1.4,label:'olhar a bandeja da impressora',on:()=>!S.c2.exc,keep:1,lvl:'r',act:c2Impressora},
    armario:{at:V(5.9,-4.72),spot:V(5.9,-3.85),r:1,y:2.1,label:S.key?'abrir o armário 3':'olhar os armários',on:()=>!S.c2.agenda,keep:1,lvl:S.key?'r':'y',act:c2Armario},
    alarme:{at:V(-7.92,-.75),spot:V(-7.15,-.8),r:1,y:1.9,label:'olhar o alarme de incêndio',on:()=>true,done:()=>!!S.c2.alarm,lvl:'r',act:c2Alarme},
    elevador:{at:V(.6,-4.9),spot:V(.6,-4.05),r:1,y:2.5,label:'chamar o elevador',on:()=>true,act:()=>say([{t:S.c2.socios?'Não dá pra sair agora. O Ricardo está de olho.':'Ainda não. Tem gente aqui que me deve explicação.',th:1}])}});
  box(.08,.32,.24,M(0xd42a2a,0x5a0a0a,.4),-7.95,1.45,-.75,OF); box(.02,.12,.14,M(0xf2efe8),-7.9,1.45,-.75,OF); box(.06,.06,.06,new THREE.MeshBasicMaterial({color:0xff3a3a}),-7.92,1.68,-.75,OF);
  const PSZ2={alarme:[.5,1,.6,1.45],mesa:[1.8,1.1,.8,.6],cartao:[1.8,1.1,.8,.6],impressora:[1,1,.8,.5],armario:[3,1.9,.6,1],elevador:[1.6,2.2,.3,1.1]};
  for(const k in PSZ2){ const [w,hh,d,y]=PSZ2[k]; const m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),new THREE.MeshBasicMaterial({visible:false})); m.position.copy(HS[k].at).setY(y); if(k==='cartao')m.position.x=2.8; if(k==='mesa')m.position.x=-1.2; m.userData.hs=k; OF.add(m); PROX.push(m); }
  for(const k of ['mesa','cartao','impressora','armario','alarme']){ const g=new THREE.Mesh(new THREE.ConeGeometry(.13,.3,4),new THREE.MeshBasicMaterial({color:0xff5fa8,transparent:true,opacity:0})); g.rotation.x=Math.PI; const halo=new THREE.Mesh(new THREE.ConeGeometry(.24,.5,4),new THREE.MeshBasicMaterial({color:0xe8358a,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false})); g.add(halo); g.userData.halo=halo; g.position.copy(HS[k].at).setY(HS[k].y||1.5); OF.add(g); GL[k]=g; }
  $('chap').textContent='Capítulo 2 · Todos têm segredos'; S.obj=4; }
const C2_PISTAS=['cartao','print','registros','excecao','agenda'], C2_MIN=2, C2_TIME=60;
// o relógio dos sócios corre o tempo todo: em conversa, decisão, inventário, com o jogo em pausa ou com a aba de lado
const C2_RUN=new Set(['play','cut','phone','inv','ovl','piano','piano2','board','pause']);
const c2pistas=()=>C2_PISTAS.filter(k=>INV.includes(k)).length;
OBJ[4]={get t(){ if(S.c2&&S.c2.socios)return 'Encarar os sócios'; return 'Achar pistas antes dos sócios ('+Math.min(c2pistas(),C2_MIN)+'/'+C2_MIN+')'; },
  p:()=>{ const c=caio.g.position; let best=null,bd=1e9; const cand=[];
    C2_TALK.forEach(k=>{ if(!c2done(k))cand.push(k==='lara'?lara.g.position:NPC2[k].g.position); });
    if(!S.c2.mesa)cand.push(HS.mesa.at); if(!S.c2.cartao)cand.push(HS.cartao.at); if(!S.c2.exc)cand.push(HS.impressora.at);
    cand.forEach(q=>{ const d=q.distanceTo(c); if(d<bd){bd=d;best=q;} }); return best||c; }};
HINTS[4]='Os sócios chegam quando o relógio zerar. Você precisa de pelo menos duas pistas: o cartão na mesa da Bianca, o print da Nina, os registros da Elisa, o formulário da impressora ou o armário 3. A Bianca não sai da mesa sozinha: o alarme de incêndio na parede do fundo, ou aceitar o café que ela oferece, tira ela de lá.';
function c2Mark(k){ S.c2[k]=1; checkC2(); }
function checkC2(){ setTimeout(()=>{ if(S.state!=='play'||S.cap!==2)return; if(S.busy){ checkC2(); return; }
  if(!S.c2.socios&&c2count()>=4&&S.c2.mesa&&c2pistas()>=C2_MIN){ say([{t:'Acho que eu já tenho o suficiente.',th:1},{t:'O elevador apita. Lá vêm eles.',th:1}],()=>c2Socios()); return; }
  if(!S.c2.end&&S.c2.socios&&S.c2.d4!==undefined){ S.c2.end=1; say([{t:'O celular vibra.',th:1,fx:()=>{tone(220,0,.12,'square',.05);tone(220,.18,.12,'square',.05);}},{n:'Número desconhecido',t:'Você está procurando um culpado. Mas e se o acordo tiver sido feito por mais de uma pessoa?'},{t:'Mais de uma pessoa...',th:1}],()=>endCap2()); } },1400); }
/* ---------- Lara ---------- */
function c2Lara(){
  if(!S.c2.lara){ const L=[];
    if(S.d2===0)L.push({n:'Lara',t:'Já conseguiu ver o que tem naquele SSD?'},{n:'Caio',t:'Ainda não. Tá protegido.'});
    L.push({n:'Lara',t:'Posso te falar uma coisa sem você me olhar estranho?'},{n:'Caio',t:'Depende da coisa.'},
      {n:'Lara',t:'Semana passada apareceu uma oportunidade esquisita no CRM. Uma empresa chamada Vértice. Sem histórico, sem site, fechando rápido demais.'},
      {n:'Lara',t:'Eu achei estranho e deixei pra lá.'},{n:'Caio',t:'Deixou pra lá mesmo?'},{n:'Lara',t:'...Pesquisei umas vezes. Só pra entender.'},
      {t:'No notebook dela, o histórico de buscas ainda está aberto.',th:1},
      {t:'"Vértice Participações", pesquisado onze vezes entre 09/03 e 13/03. A última busca foi às 23h47 de sexta, depois da reunião.'},
      {n:'Caio',t:'Onze vezes, Lara.'},{n:'Lara',t:'Eu sei como parece. Eu só queria ter certeza antes de falar com alguém. E aí o Victor sumiu.'});
    if(S.d1===1)L.push({n:'Lara',t:'E você também não me contou da mensagem de manhã. Então a gente tá quite.'});
    say(L,()=>{ S.c2.buscas=1; if(S.c2.mesa&&S.c2.d3===undefined)laraD3(); else c2Mark('lara'); }); return; }
  if(S.c2.mesa&&S.c2.d3===undefined){ say([{n:'Lara',t:'Que papel é esse na sua mão, Caio?'}],laraD3); return; }
  say([{n:'Lara',t:S.c2.d3===0?'Eu tô com você. Só não some que nem o Victor.':S.c2.d3===1?'Você tá escondendo alguma coisa. Eu sei.':'A Vértice não existe, Caio. Eu tenho certeza.'}]); }
function laraD3(){ const back=()=>{ lara.g.position.set(...lara.home); colliders.length=0; buildOfficeColliders(); };
  if(caio.g.position.distanceTo(lara.g.position)>2){ const c=caio.g.position; lara.g.position.set(c.x+.9,0,c.z+.5); }
  say([{t:'A Lara se aproxima e vê o acordo na sua mão. Bem na página da assinatura.',th:1}],()=>
  decide('A Lara viu o seu nome no acordo com a Vértice.',[{t:'Contar a verdade'},{t:'Esconder o documento'}],i=>{ S.c2.d3=i;
    if(i===0){ integ(1); say([{n:'Caio',t:'Tá aí. A minha assinatura. Em fevereiro a Bianca me trouxe uma pilha de contratos e eu assinei sem ler.'},{n:'Lara',t:'Então a gente tá no mesmo barco. Tá bom. Eu te ajudo.'}],()=>{ back(); c2Mark('lara'); }); }
    else { integ(-1); say([{n:'Caio',t:'Nada. Papelada.'},{n:'Lara',t:'Você tá estranho, Caio.',fx:()=>tone(98,0,1.2,'sine',.15)}],()=>{ back(); c2Mark('lara'); }); } })); }
/* ---------- a mesa do Caio ---------- */
function c2Mesa(){ if(S.c2.mesa){ say([{t:'O monitor ainda mostra a mesma planilha de parcerias. Parece outro dia.',th:1}]); return; }
  say([{t:'Na sua mesa, um envelope pardo que não estava aqui de manhã.',th:1},{t:'Acordo de parceria entre L.A. Group e Vértice Participações. Na segunda página, uma assinatura circulada em caneta vermelha. É a sua.'},
    {t:'Eu assinei isso? Fevereiro... A Bianca trouxe uma pilha de contratos pra assinar antes do almoço. Eu nem li.',th:1},{t:'Alguém quer que eu veja isso. Ou quer que me vejam com isso.',th:1}],
   ()=>pickup('acordo',()=>{ S.c2.mesa=1; if(S.c2.lara&&S.c2.d3===undefined)laraD3(); else checkC2(); })); }
/* ---------- Bianca ---------- */
function c2CartaoTenso(){ const p=NPC2.bianca.g; p.rotation.y=Math.atan2(caio.g.position.x-p.position.x,caio.g.position.z-p.position.z); tension=true; climax();
  if(S.c2.susp){ say([{n:'Bianca',t:'(ela levanta) De novo, Caio? Chega. Vou falar com o Ricardo agora.',fx:()=>tone(98,0,1.2,'sine',.2)}],()=>fail('Você insistiu na mesa da Bianca e ela te denunciou pro Ricardo.','chapter')); return; }
  say([{t:'Embaixo do teclado dela, a ponta de um cartão preto. A Bianca está a meio metro.',th:1},{n:'Bianca',t:'(ela gira a cadeira devagar) O que você quer aqui, cara?',fx:()=>tone(98,0,1.2,'sine',.18)}],()=>
  decide('A Bianca está olhando pra você.',[{t:'Disfarçar: "Nada, foi mal. Tava procurando o grampeador."'},{t:'Pegar o cartão mesmo assim'}],i=>{ tension=false;
    if(i===1){ say([{n:'Bianca',t:'Tira a mão daí! Ricardo!'}],()=>fail('A Bianca te pegou com a mão no cartão dela e te denunciou.','chapter')); return; }
    S.c2.susp=1;
    say([{n:'Bianca',t:'(ela te olha por tempo demais) Então vaza da minha mesa.'},{t:'Se eu voltar aqui com ela sentada, ela me entrega. Eu preciso tirar a Bianca da mesa.',th:1}]); },{mult:.55})); }
function c2BiaCafe(){ if(S.c2.cafe||S.c2.cartao){ say([{n:'Bianca',t:S.c2.d6===0?'Já falei tudo o que eu sabia, Caio.':'Eu tô ocupada. De verdade.'}]); return; }
  decide('A Bianca volta pro computador.',[{t:'"Sabe aquele café que você ofereceu? Aceito."'},{t:'Deixar ela trabalhar'}],i=>{ if(i!==0){ say([{n:'Bianca',t:'Qualquer coisa, fala comigo primeiro, tá?'}]); return; }
    S.c2.cafe=1; say([{n:'Bianca',t:'Agora? (ela suspira e levanta) Puro, né? Já volto.'},{t:'Ela vai até a copa do lounge. Vinte segundos, no máximo.',th:1}],()=>c2Away(['bianca'],[-5.6,3.7],20000,'A Bianca está voltando com o café.')); },{free:true}); }

const biaHere=()=>NPC2.bianca.g.visible&&!(S.c2.awayUntil>performance.now());
function c2Cartao(){ if(biaHere()){ c2CartaoTenso(); return; } say([{t:'Embaixo do teclado da Bianca, um cartão preto.',th:1},{t:'Vértice Participações. Logo prateado. Nenhum endereço, nenhum telefone. Só um e-mail.'},{t:'Que empresa de investimento não coloca nem o telefone no cartão?',th:1}],()=>pickup('cartao',()=>{ S.c2.cartao=1; })); }
function c2Bianca(){
  if(S.c2.bianca){ c2BiaCafe(); return; }
  say([{n:'Bianca',t:'Caio! Que dia, hein. Senta. Café?'},{n:'Caio',t:'Quero falar da Vértice.'},{n:'Bianca',t:'Cliente bom. Fechei em fevereiro, contrato limpo, o jurídico aprovou tudo. Por quê?'},{n:'Caio',t:'Onde fica o escritório deles?'},{n:'Bianca',t:'Faria Lima, como todo mundo que tem dinheiro. Eu fui lá na assinatura.'}],()=>{
    const hasCard=!!S.c2.cartao, opts=hasCard?[{t:'Mostrar o cartão sem endereço'},{t:'Guardar o que sabe'}]:[{t:'Dizer que a Vértice não tem nem site'},{t:'Guardar o que sabe'}];
    decide('Confrontar a Bianca?',opts,i=>{ const k=i===1?1:hasCard?0:2; S.c2.d6=k;
      if(k===0){ S.c2.p1=1; integ(1); say([{n:'Bianca',t:'Cartão de visita não é documento, Caio.'},{n:'Caio',t:'Você disse que foi no escritório deles.'},{n:'Bianca',t:'Fui. Quer dizer... a reunião foi online. Eu fui uma vez, no começo. Que diferença faz?'},{t:'Duas versões em dez segundos.',th:1}],()=>{ achievement('Nada passa despercebido'); c2Mark('bianca'); }); }
      else if(k===1){ say([{n:'Bianca',t:'Qualquer coisa que você precisar, fala comigo primeiro, tá? Eu conheço esse contrato melhor que ninguém.'}],()=>c2Mark('bianca')); }
      else { S.c2.alerta=1; integ(-1); say([{n:'Bianca',t:'Você tá insinuando alguma coisa?'},{n:'Bianca',t:'(ela sorri) Cuidado com o que você anda espalhando, Caio.',fx:()=>tone(98,0,1.2,'sine',.15)}],()=>c2Mark('bianca')); } }); }); }
/* ---------- Nina ---------- */
function c2Nina(){
  if(S.c2.nina){ say([{n:'Nina',t:S.c2.d5===1?'Se precisar de mais alguma coisa, eu tô aqui.':'Agora não, Caio.'}]); return; }
  say([{t:'A Nina apaga mensagens no notebook, rápido.',th:1},{n:'Nina',t:'Ah, oi. Tô só organizando os canais do time.'},{n:'Caio',t:'Alguém apagou uma mensagem do canal #financeiro no Discord. O log diz que foi você.'},{n:'Nina',t:'E daí?'}],()=>
  decide('Como falar com a Nina?',[{t:'Pressionar: "Você apagou ou não?"'},{t:'Ouvir: "Me conta o que aconteceu."'}],i=>{ S.c2.d5=i;
    if(i===1){ integ(1); say([{n:'Nina',t:'(ela fecha o notebook) Sexta à noite chegou uma DM no Discord. Mandando apagar uma mensagem do canal. Urgente, sem explicação.'},{n:'Nina',t:'Eu apaguei. Nem li direito o que era.'},{n:'Caio',t:'DM de quem?'},{n:'Nina',t:'Eu tirei print antes de responder. Não sei por quê. Instinto.'},{t:'Ela vira o celular pra você.',th:1}],()=>pickup('print',()=>{ S.c2.p2=1; say([{t:'Bianca. Às 22h58 de sexta. Uma hora depois da reunião.',th:1}],()=>c2Mark('nina')); })); }
    else { integ(-1); say([{n:'Nina',t:'Não fala assim comigo. Eu não te devo explicação.'},{t:'Ela pega o notebook e sai da sala sem olhar pra trás.',th:1}],()=>{ juliaP.g.position.set(-1.2,0,3.75); juliaP.g.rotation.y=Math.PI; colliders.length=0; buildOfficeColliders(); c2Mark('nina'); }); } })); }
/* ---------- Elisa ---------- */
function c2Elisa(){
  if(S.c2.elisa){ say([{n:'Elisa',t:S.c2.d7===0?'Obrigada por acreditar. Pouca gente faria isso hoje.':'Checa. Eu também checaria.'}]); return; }
  const open=S.badge?[{n:'Elisa',t:'Esse corredor é só nível 2. Como você entrou?'},{n:'Caio',t:'Com o crachá do Victor. Tava no sofá do lounge.'},{n:'Elisa',t:'(ela olha em volta) Então ele esteve aqui de madrugada. A catraca não mente.'}]
    :[{n:'Elisa',t:'Esse corredor é só nível 2. Como você entrou?'},{n:'Caio',t:'A porta tava encostada.'},{n:'Elisa',t:'(ela olha em volta) Essa porta nunca fica encostada. Nunca.'}];
  say([...open,{n:'Elisa',t:'Olha: os registros de acesso dessa madrugada foram alterados. Alguém apagou linhas e reescreveu outras com o meu usuário.'},{n:'Caio',t:'Com o seu?'},{n:'Elisa',t:'Por isso eu tô com medo de falar. Se eu falo, sou a primeira suspeita.'},{t:'Ela tira do bolso uma folha impressa, dobrada em quatro.',th:1}],()=>pickup('registros',()=>say([{t:'Duas linhas acima do usuário dela: "caio.morelli · consultar arquivos · 2h58".',th:1},{t:'Às 2h58 eu estava dormindo. Não estava?',th:1},{n:'Elisa',t:'Viu? Você também tá aí. Alguém usou o nome de todo mundo nessa madrugada.'}],()=>
    decide('A Elisa está esperando uma resposta.',[{t:'"Eu acredito em você."'},{t:'"Vou checar isso antes."'}],i=>{ S.c2.d7=i;
      if(i===0){ integ(1); say([{n:'Caio',t:'Eu acredito em você.'},{n:'Elisa',t:'(ela solta o ar) Obrigada. Se eu achar mais alguma coisa, você é o primeiro a saber.'}],()=>c2Mark('elisa')); }
      else say([{n:'Caio',t:'Vou checar isso antes.'},{n:'Elisa',t:'Justo. Só não demora.'}],()=>c2Mark('elisa')); },{free:true})))); }
/* ---------- impressora e armário ---------- */
function c2Impressora(){ const L=[{t:'Na bandeja da impressora, um formulário esquecido.',th:1},{t:'Exceção operacional. Aprovado por Victor Salles em 14/03/2026. Solicitante: em branco.'},{t:'O Victor aprovou alguma coisa sem saber quem pediu? Ele nunca faz isso.',th:1}];
  if(S.board)L.push({t:'"V., não assina a exceção sem falar comigo antes. — B." O bilhete da foto da festa. E ele assinou mesmo assim.',th:1});
  say(L,()=>pickup('excecao',()=>{ S.c2.exc=1; })); }
function c2Armario(){ if(!S.key){ say([{t:'Quatro armários trancados. O de número 3 tem uma etiqueta: "V. Salles".',th:1},{t:'Sem a chave, não tem como abrir.',th:1}]); return; }
  say([{t:'A chave pequena do vaso do lounge. "Armário 3". Ela entra. Gira.',th:1,fx:()=>tone(1200,0,.08,'square',.05)},{t:'Dentro, uma agenda de couro preta. Na sexta: "22h · Vértice". Embaixo, com outra caneta: "não confiar no B."'},{t:'B. de novo. Bianca? Bruno?',th:1}],()=>pickup('agenda',()=>{ S.c2.agenda=1; achievement('Chave certa'); })); }
/* ---------- os sócios chegam ---------- */
function c2Socios(){ S.c2.socios=1; S.busy=true; tension=true; dest=null; path=[];
  tone(1318,0,.5,'sine',.08); tone(988,.25,.7,'sine',.07); climax();
  ceoP.g.position.set(.3,0,-4.4); ivanP.g.position.set(1,0,-4.4); ceoP.g.visible=ivanP.g.visible=true;
  const c=caio.g.position, t0=performance.now(), A0=[[.3,-4.4],[1,-4.4]];
  let B0=[[c.x-.9,c.z-.9],[c.x+.6,c.z-1.1]]; B0=B0.map(([x,z])=>[Math.max(-7.4,Math.min(7.4,x)),Math.max(-2.9,Math.min(4.4,z))]);
  if(c.z<-2.9&&c.x>2.6)B0=[[2,-2.6],[3,-2.6]]; if(c.x<-3.6&&c.z<-1.6)B0=[[-5.2,-.9],[-4.2,-.8]];
  S.walk={t0,dur:2600,from:A0,to:B0};
  say([{t:'O elevador abre. O Ricardo e o Bruno atravessam o escritório. Todo mundo volta a fingir que está trabalhando.',th:1}],()=>{
    const L=[{n:'Ricardo',t:'Caio. Precisamos conversar. Agora.'}];
    L.push({n:'Bruno',t:S.badge?'(sem tirar os olhos do notebook) Alguém passou o crachá do Victor na catraca do corredor dos fundos hoje. O sistema me avisa, sabia?':'(sem tirar os olhos do notebook) Alguém abriu os registros do Victor do seu computador hoje de manhã. Eu não liberei isso.'});
    if(S.d3===0)L.push({n:'Bruno',t:'A Lara disse que você tava me procurando. Pronto, achou.'});
    if(S.ssd)L.push({n:'Bruno',t:'E arrastaram o meu piano da parede. Quem foi?'});
    L.push({n:'Ricardo',t:'Eu tenho um investidor no telefone de dez em dez minutos. Quero saber o que você sabe. Tudo.'});
    L.push({t:'No bolso: '+C2_PISTAS.filter(k=>INV.includes(k)).map(k=>ITEMS[k].n.toLowerCase()).join(', ')+'.',th:1});
    say(L,()=>decide('O que dizer aos sócios?',[{t:'Contar tudo o que descobriu'},{t:'Desconversar: "Ainda estou entendendo."'},{t:'Mentir: "Não sei de nada."'}],i=>{ S.c2.d4=i;
      const after=()=>{ tension=false; ceoP.g.position.set(-1.6,0,-3.2); ivanP.g.position.set(-.6,0,-3.6); ceoP.g.rotation.y=ivanP.g.rotation.y=Math.PI*.25; colliders.length=0; buildOfficeColliders(); checkC2(); };
      if(i===0){ integ(1); const T=[{n:'Bruno',t:'Ótimo. Então daqui pra frente todo acesso passa por mim.'},{t:'Ele digita alguma coisa no notebook. Seja lá o que você ia abrir hoje, agora passa por ele.',th:1}]; if(S.ssd)T.push({n:'Bruno',t:'Inclusive o que estava atrás do meu piano. Depois a gente conversa sobre isso.'}); say(T,after); }
      else if(i===1)say([{n:'Ricardo',t:'Entendendo rápido, espero. Até o fim do dia eu quero um nome.'}],after);
      else { integ(-1); say([{n:'Ricardo',t:'(longa pausa) Tá bom, Caio.'},{n:'Ricardo',t:'(para o Bruno) Fica de olho nele.',fx:()=>tone(98,0,1.4,'sine',.18)}],after); } })); }); }
/* ---------- despistar: alarme e café ---------- */
const TW=[];
function walkTo2(p,to,dur,cb){ const f=[p.g.position.x,p.g.position.z]; TW.push({p,f,to,t0:performance.now(),dur,cb}); }
const EXIT2=[-1,-4.45];
// caminho de cada um até a porta de emergência, contornando o vidro da sala de reunião e o corredor dos fundos
function routeOut(p){ const x=p.g.position.x, z=p.g.position.z, R=[]; if(z<-1.6&&x<-3.6)R.push([-4.9,-2.3],[-4.9,-1.05]); else if(z<-3.2&&x>2.6)R.push([3.1,-3.85],[3.1,-2.6]); else R.push([x,-1.05]); R.push([EXIT2[0],R[R.length-1][1]],[EXIT2[0],EXIT2[1]+.5],EXIT2); return R; }
function walkPath2(p,pts,cb,i=0){ if(i>=pts.length){ cb&&cb(); return; } const a=[p.g.position.x,p.g.position.z], b=pts[i], d=Math.hypot(b[0]-a[0],b[1]-a[1]); walkTo2(p,b,Math.max(120,d/2.4*1000),()=>walkPath2(p,pts,cb,i+1)); }
function c2Away(ks,to,ms,backMsg){ S.c2.awayUntil=performance.now()+ms; c2Colliders(); const out=to==='porta';
  const routes={}; ks.forEach((k,i)=>{ const p=NPC2[k]||(k==='lara'?lara:null); if(!p)return; const R=out?routeOut(p):[[to[0]+(i%2)*.7,to[1]-(i>>1)*.6]]; routes[k]=R;
    setTimeout(()=>walkPath2(p,R,()=>{ if(out){ p.g.visible=false; exitDoor(1); } }),out?i*380:0); });
  clearTimeout(S.c2._back); S.c2._back=setTimeout(function back(){ if(S.state!=='play'||S.busy){ S.c2._back=setTimeout(back,500); return; }
    S.c2.awayUntil=0; alarmOff(); ks.forEach((k,i)=>{ const p=NPC2[k]||(k==='lara'?lara:null); if(!p)return; const h=p.home||lara.home;
      const R=out?routes[k].slice(0,-1).reverse().concat([h]):[h]; setTimeout(()=>{ if(out){ p.g.position.set(EXIT2[0],0,EXIT2[1]); exitDoor(1); } p.g.visible=true; walkPath2(p,R,()=>{ p.g.rotation.y=k==='nina'?Math.PI:k==='elisa'?-Math.PI/2:0; c2Colliders(); }); },out?i*450:0); });
    toast2(backMsg); },ms); }
let EXD=null; function exitDoor(open){ if(EXD){ EXD.until=performance.now()+(open?1400:0); } }
function toast2(t){ const el=$('c2toast'); if(!el)return; el.textContent=t; el.classList.add('on'); clearTimeout(el._t); el._t=setTimeout(()=>el.classList.remove('on'),2600); }
let ALN=null;
function alarmOn(){ $('alarmFx').classList.add('on'); if(!A)return; const g=A.createGain(); g.gain.value=.05; g.connect(sfx); const o=A.createOscillator(); o.type='square'; o.connect(g); o.start(); const lfo=A.createOscillator(), lg=A.createGain(); lfo.frequency.value=1.6; lg.gain.value=260; lfo.connect(lg); lg.connect(o.frequency); o.frequency.value=880; lfo.start(); ALN={g,o,lfo}; }
function alarmOff(){ $('alarmFx').classList.remove('on'); if(ALN){ try{ ALN.g.gain.setTargetAtTime(0,A.currentTime,.3); const n=ALN; setTimeout(()=>{ n.o.stop(); n.lfo.stop(); },900); }catch(e){} ALN=null; } }
function c2Alarme(){ if(S.c2.alarm){ say([{t:'Duas vezes seria pedir pra ser pego.',th:1}]); return; }
  say([{t:'Um alarme de incêndio. Vidro fino, alavanca vermelha.',th:1}],()=>decide('Puxar o alarme de incêndio?',[{t:'Puxar'},{t:'Deixar quieto'}],i=>{ if(i!==0)return;
    S.c2.alarm=1; alarmOn(); say([{t:'O alarme dispara. Luz vermelha piscando no andar inteiro.',th:1,fx:()=>noise(.6,.2,600)},{n:'Bianca',t:'É sério isso? Gente, escada! Escada!'},{t:'Todo mundo correndo pra porta de emergência, do lado do elevador. Vinte e cinco segundos, talvez menos.',th:1}],()=>{
      c2Away(['bianca','nina','elisa','lara'],'porta',25000,'O alarme parou. Todo mundo está voltando.'); }); },{free:true})); }
function c2Hud(now){ const h=$('c2hud'); if(!h)return; const on=S.cap===2&&S.c2&&!S.c2.socios&&S.c2.t!==undefined&&C2_RUN.has(S.state); h.classList.toggle('on',on); if(!on){ S.c2._last=now; return; }
  const wall=Date.now(), dt=Math.min(120,(wall-(S.c2._wall||wall))/1000); S.c2._wall=wall; S.c2._last=now;
  S.c2.t=Math.max(0,S.c2.t-dt);
  const t=Math.ceil(S.c2.t), m=Math.floor(t/60), sec=String(t%60).padStart(2,'0'), n=c2pistas(), away=S.c2.awayUntil>now?Math.ceil((S.c2.awayUntil-now)/1000):0;
  h.querySelector('.tm').textContent=m+':'+sec; h.querySelector('.pi').textContent='Pistas '+Math.min(n,C2_MIN)+'/'+C2_MIN; h.classList.toggle('low',t<=30); h.querySelector('.aw').textContent=away?(S.c2.alarm&&ALN?'Alarme · ':'Café · ')+away+'s':'';
  if(S.c2.t<=0){ S.c2.t=undefined; forceFree(); if(c2pistas()>=C2_MIN)say([{t:'O elevador apita. O Ricardo e o Bruno chegaram.',th:1}],()=>c2Socios()); else fail('O Ricardo e o Bruno chegaram e você estava de mãos vazias.','chapter'); } }
setInterval(()=>{ if(document.hidden&&S.cap===2)c2Hud(performance.now()); },1000);
let SNAP2=null;
function c2Snap(){ SNAP2={INV:INV.slice(),integ:S.integ}; }
function fail(why,kind){ S.state='fail'; S.busy=true; dest=null; pend=null; path=[]; alarmOff(); tension=false; ['mm','chap','prompt','invB'].forEach(i=>$(i).classList.add('hide')); $('c2hud').classList.remove('on');
  const f=$('fail'); $('failWhy').textContent=why; f.classList.remove('hide'); document.body.classList.add('wasted'); S.slowmo=1;
  failTrack();
  setTimeout(()=>f.classList.add('t'),1700); setTimeout(()=>f.classList.add('b'),3000);
  $('failBtn').onclick=()=>{ f.classList.remove('t','b'); f.classList.add('hide'); document.body.classList.remove('wasted'); S.slowmo=0; failStop(); S.scans={}; if(S.cap===3){ c3Retry(); return; } if(S.cap===4){ c4Retry(); return; } kind==='chapter'?c2Retry():c2RetryDesk(); }; }
// Trilha própria do "se lascou": a música do jogo abaixa e entra um tema grave e lento, que nem no GTA.
let FG=null;
function failTrack(){ if(!A)return; if(mus)mus.gain.setTargetAtTime(.02,A.currentTime,.25); failStop(); const g=A.createGain(); g.gain.value=0; g.gain.setTargetAtTime(.9,A.currentTime,.05); g.connect(MASTER||A.destination); FG=g; const t0=A.currentTime;
  const o=A.createOscillator(), og=A.createGain(); o.type='sawtooth'; o.frequency.setValueAtTime(220,t0); o.frequency.exponentialRampToValueAtTime(40,t0+2.2); og.gain.setValueAtTime(.1,t0); og.gain.exponentialRampToValueAtTime(.0001,t0+2.4); o.connect(og); og.connect(g); o.start(t0); o.stop(t0+2.5);
  [[73.4,0],[110,6],[146.8,-6],[174.6,4]].forEach(([f,dt],i)=>{ const d=A.createOscillator(), dg=A.createGain(), lp=A.createBiquadFilter(); d.type='sawtooth'; d.frequency.value=f; d.detune.value=dt; lp.type='lowpass'; lp.frequency.setValueAtTime(200,t0+1.6); lp.frequency.linearRampToValueAtTime(900,t0+7); dg.gain.setValueAtTime(0,t0+1.6); dg.gain.linearRampToValueAtTime(i?.02:.045,t0+3); dg.gain.setValueAtTime(i?.02:.045,t0+9); dg.gain.linearRampToValueAtTime(0,t0+12); d.connect(lp); lp.connect(dg); dg.connect(g); d.start(t0+1.6); d.stop(t0+12.2); });
  const mel=[[587.3,2.2],[523.3,2.9],[440,3.6],[349.2,4.6],[392,5.6],[293.7,6.6],[349.2,8],[220,9.2]]; mel.forEach(([f,t])=>pnote(f,t,4,.13,g)); [146.8,110].forEach((f,i)=>pnote(f,2.2+i*4.4,6,.1,g));
  for(let i=0;i<8;i++){ const t=1.8+i*(.9+i*.12); tone(52,t,.3,'sine',.35,g); tone(48,t+.28,.3,'sine',.25,g); }
  setTimeout(()=>{ if(FG===g)noise(1.4,.18,80,g); },1700); }
function failStop(){ if(FG){ const g=FG; FG=null; g.gain.setTargetAtTime(0,A.currentTime,.4); setTimeout(()=>g.disconnect(),2500); } }
function c2RetryDesk(){ S.c2.susp=0; S.c2.t=Math.max(20,(S.c2.t||60)-30); const p=NPC2.bianca.g; p.rotation.y=0; caio.g.position.set(.6,0,-3.3); caio.g.rotation.y=0;
  ['mm','chap','invB'].forEach(i=>$(i).classList.remove('hide')); S.state='play'; S.busy=false; say([{t:'De volta pro corredor. Perdi tempo. Dessa vez, a Bianca não pode estar na mesa.',th:1}]); }
function c2Retry(){ TW.length=0; clearTimeout(S.c2&&S.c2._back); alarmOff(); S.c2={}; if(SNAP2){ INV.length=0; SNAP2.INV.forEach(k=>INV.push(k)); S.integ=SNAP2.integ; }
  const P=[['bianca',2.8,-.45,0],['nina',-6.4,-2.3,Math.PI],['elisa',6.9,-3.85,-Math.PI/2]]; P.forEach(([k,x,z,r])=>{ const p=NPC2[k].g; p.visible=true; p.position.set(x,0,z); p.rotation.y=r; });
  ceoP.g.visible=ivanP.g.visible=false; ceoP.g.position.set(.3,0,-4.4); ivanP.g.position.set(1,0,-4.4); lara.g.position.set(-5.2,0,2.2); lara.g.visible=true; caio.g.position.set(.6,0,-3.5); caio.g.rotation.y=0; c2Colliders(); S.used={};
  ['mm','chap','invB'].forEach(i=>$(i).classList.remove('hide')); S.state='play'; S.busy=false; saveGame({done:false});
  say([{t:'Dez e meia de novo. Mesma segunda-feira, segunda chance.',th:1},{t:'Um minuto até os sócios. Pelo menos duas pistas. E a Bianca não pode me ver mexendo na mesa dela.',th:1}],()=>{ S.c2.t=C2_TIME; S.c2._wall=0; }); }
function achievement(t){ integToast('Conquista · '+t); }
/* ---------- quadro a quadro ---------- */
function cap2Frame(now){ c2Hud(now); if(EXD){ const want=now<EXD.until?1:0; EXD.k+=(want-EXD.k)*.12; EXD.leaf.scale.x=1-EXD.k*.92; EXD.leaf.position.x=-1-EXD.k*.46; }
  for(let i=TW.length-1;i>=0;i--){ const w=TW[i], k=Math.min(1,(now-w.t0)/w.dur), p=w.p; p.g.position.set(w.f[0]+(w.to[0]-w.f[0])*k,0,w.f[1]+(w.to[1]-w.f[1])*k); p.g.rotation.y=Math.atan2(w.to[0]-w.f[0],w.to[1]-w.f[1]); if(p.legs)p.legs.forEach((l,j)=>l.rotation.x=k<1?Math.sin(now/110+j*Math.PI)*.5:0); if(k>=1){ TW.splice(i,1); w.cb&&w.cb(); } } if(S.walk){ const w=S.walk, k=Math.min(1,(now-w.t0)/w.dur); [ceoP,ivanP].forEach((p,i)=>{ const a=w.from[i],b=w.to[i]; p.g.position.set(a[0]+(b[0]-a[0])*k,0,a[1]+(b[1]-a[1])*k); p.g.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]); p.legs.forEach((l,j)=>l.rotation.x=k<1?Math.sin(now/110+j*Math.PI)*.5:0); }); if(k>=1){ S.walk=null; [ceoP,ivanP].forEach(p=>p.g.rotation.y=Math.atan2(caio.g.position.x-p.g.position.x,caio.g.position.z-p.g.position.z)); } }
  const fresh=!c2done('lara')||(S.c2.mesa&&S.c2.d3===undefined); laraArrow.visible=S.state==='play'&&lara.g.visible&&!(S.c2.awayUntil>now); laraArrow.position.set(lara.g.position.x,2.75+Math.sin(now/(fresh?160:400))*(fresh?.14:.05),lara.g.position.z); laraArrow.material.color.setHex(fresh?0xe8358a:0x00b7ac); laraArrow.material.opacity=fresh?1:.45; laraArrow.rotation.y=now/500;
  for(const k in ARROW2){ const a=ARROW2[k], p=NPC2[k], f=C2_TALK.includes(k)&&!c2done(k); a.visible=S.state==='play'&&p.g.visible&&!(S.c2.awayUntil>now)&&(f||k==='ricardo'||k==='bruno'); if(!a.visible)continue; a.position.set(p.g.position.x,2.75+Math.sin(now/(f?160:400))*(f?.14:.05),p.g.position.z); a.material.color.setHex(f?0xe8358a:0x00b7ac); a.material.opacity=f?1:.4; a.rotation.y=now/500; }
  if(S.state==='play'&&!S.walk&&!TW.length){ for(const k of ['bianca','elisa','nina']){ const p=NPC2[k].g, d=p.position.distanceTo(caio.g.position); if(d<3){ const ty=Math.atan2(caio.g.position.x-p.position.x,caio.g.position.z-p.position.z); p.rotation.y+=(ty-p.rotation.y)*.05; } } }
}
function cap2Dots(){ const mm2=$('mmc').getContext('2d'), sx=200/(W+1), sz=130/(D+1); [['bianca','#e8a43a'],['nina','#e8358a'],['elisa','#e8641c'],['ricardo','#fbb4c4'],['bruno','#7fe3da']].forEach(([k,c])=>{ const p=NPC2[k].g; if(!p.visible||S.state!=='play')return; mm2.fillStyle=c; mm2.beginPath(); mm2.arc((p.position.x+W/2+.5)*sx,(p.position.z+D/2+.5)*sz,3.5,0,7); mm2.fill(); }); }
/* ---------- começo, continuação e fim ---------- */
function startCap2(resume,d){ S.cap=2; S.used={}; S.nexting=false; S.c2=S.c2||{}; enterOffice(); if(!resume){ caio.g.position.set(.6,0,-3.5); caio.g.rotation.y=0; }
  if(resume){ gameMusic(); ['mm','chap','invB'].forEach(i=>$(i).classList.remove('hide')); S.state='play'; S.busy=false; if(d&&d.done){ endCap2(); return; } if(!S.c2.socios&&S.c2.t===undefined)S.c2.t=C2_TIME; S.c2._wall=0; c2Snap(); say([{t:'Você volta de onde parou. O escritório continua fingindo que é uma segunda normal.',th:1}]); if(S.c2.socios===undefined)checkC2(); return; }
  saveGame({done:false}); const c=$('chap2'); c.querySelector('.ck').textContent='capítulo 2'; c.querySelector('.ct').textContent='Todos têm segredos'; $('c2s').textContent=''; $('c2s').style.opacity=0; c.classList.remove('hide'); S.state='chap2';
  tone(41.2,0,4,'sawtooth',.15,mus); tone(41.2,0,4,'sine',.4,mus); noise(1,.12,80,mus); setTimeout(()=>c.classList.add('on'),400);
  setTimeout(()=>{ c.classList.remove('on'); setTimeout(()=>{ c.classList.add('hide'); $('intro').classList.remove('hide'); $('logo').classList.add('hide'); S.state='intro'; gameMusic();
    typewriter(['*Oitavo andar.* Dez e meia da manhã. O escritório finge que é uma segunda-feira normal.','Todo mundo estava na última reunião. *Todo mundo tem uma versão.* E, até agora, nenhuma bate com a outra.'],()=>{
      $('intro').classList.add('hide'); ['mm','chap','invB'].forEach(i=>$(i).classList.remove('hide')); S.state='play'; S.busy=false;
      c2Snap(); say([{t:'O escritório. A Lara no lounge, a Bianca na mesa dela, a Nina trancada na sala de reunião. A Elisa sumiu pro corredor dos fundos.',th:1},{n:'Número desconhecido',t:'O Ricardo e o Bruno sobem às 10h32. Se eu fosse você, não estaria de mãos vazias.',fx:()=>{tone(220,0,.12,'square',.05);tone(220,.18,.12,'square',.05);}},{t:'Um minuto. Pelo menos duas pistas antes deles chegarem. E o relógio não espera ninguém.',th:1}],()=>{ S.c2.t=C2_TIME; S.c2._wall=0; }); }); },1600); },4600); }
function endCap2(){ S.state='leaving'; S.busy=true; pend=null; dest=null; saveGame({cap:(S.cap||1)+1,fresh:true,done:false});
  setTimeout(function mapGo(){ if(!freeNow())return setTimeout(mapGo,300); S.state='map'; tension=false; ['mm','chap','prompt','invB'].forEach(i=>$(i).classList.add('hide'));
    $('map').querySelector('.kick').textContent='capítulo 2'; $('map').querySelector('h2').textContent='Todos têm segredos';
    const c=S.c2;
    const N={o:{x:90,y:215,t:'Escritório',on:1},
      la:{x:290,y:120,t:'Contou à Lara',on:c.d3===0},lb:{x:290,y:310,t:'Escondeu o acordo',on:c.d3===1},
      ba:{x:490,y:80,t:'Mostrou o cartão',on:c.d6===0},bb:{x:490,y:180,t:'Guardou o que sabe',on:c.d6===1},bc:{x:490,y:280,t:'Confrontou sem provas',on:c.d6===2},
      na:{x:690,y:120,t:'Ouviu a Nina',on:c.d5===1},nb:{x:690,y:310,t:'Pressionou a Nina',on:c.d5===0},
      sa:{x:890,y:80,t:'Contou tudo',on:c.d4===0},sb:{x:890,y:215,t:'Desconversou',on:c.d4===1},sc:{x:890,y:350,t:'Mentiu aos sócios',on:c.d4===2},
      e:{x:290,y:430,t:'Acreditou na Elisa',on:c.d7===0},x:{x:490,y:430,t:'Exceção na impressora',on:!!c.exc},k:{x:690,y:430,t:'Armário 3',on:!!c.agenda},ca:{x:490,y:370,t:'Cartão da Vértice',on:!!c.cartao}};
    const L=c.d3===0?'la':'lb', B=c.d6===0?'ba':c.d6===2?'bc':'bb', Nn=c.d5===1?'na':'nb', Sx=c.d4===0?'sa':c.d4===2?'sc':'sb';
    const E=[['o','la',L==='la'],['o','lb',L==='lb']];
    ['la','lb'].forEach(a=>['ba','bb','bc'].forEach(b=>E.push([a,b,a===L&&b===B])));
    ['ba','bb','bc'].forEach(a=>['na','nb'].forEach(b=>E.push([a,b,a===B&&b===Nn])));
    ['na','nb'].forEach(a=>['sa','sb','sc'].forEach(b=>E.push([a,b,a===Nn&&b===Sx])));
    E.push(['o','e',c.d7===0],['e','x',c.d7===0&&!!c.exc],['x','k',!!c.exc&&!!c.agenda]);
    const miss=!c.exc||!c.agenda||!c.cartao;
    renderMap(N,E,Sx,miss?'Suas ações te trouxeram até aqui. Algumas pistas ficaram pelo caminho.':'Suas ações te trouxeram até aqui. Ninguém escondeu nada de você. Por enquanto.'); },1200); }
