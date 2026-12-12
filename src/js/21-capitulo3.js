/* ================= capítulo 3 · O desaparecimento ================= */
function buildC3(P,s){ shell(P,0x33262b);
  box(9,.02,5.4,M(0x3d2a30),0,.02,2.2,P); // carpete do 9º
  wallSign(P,'9º andar · Founders',-1.6,2.45,-4.9,1.8,0,'#ffb070'); wallSign(P,'Servidor',5.7,2.62,-1.38,1.1,0,'#7fffe9'); wallSign(P,'Coordenação · Victor',-6.5,2.62,-1.38,1.4,0,'#ff9ad0');
  // sala do Victor (fundo, à esquerda)
  glassRoom(P,s,-8,-3.4,-5,-1.4,-5.6,-4.4,'victor');
  box(1.8,.06,.9,M(0x3a2a22),-6.2,.76,-3.7,P); [-.82,.82].forEach(dx=>box(.05,.74,.8,M(0x222222),-6.2+dx,.37,-3.7,P)); solid(-6.2,-3.7,1.9,1,'mesaV');
  box(.6,.4,.04,M(0x111111),-6.2,1.02,-3.95,P); s.vScreen=box(.56,.36,.02,M(0x0a0c10,0x00b7ac,.1),-6.2,1.02,-3.92,P); s.vScreen.material=s.vScreen.material.clone();
  box(.22,.28,.04,M(0x8a6a3a),-6.9,.92,-3.5,P); box(.18,.22,.02,M(0xd9c7a0,0x2a2010,.2),-6.9,.92,-3.47,P);  // porta-retrato
  box(.7,.8,.6,M(0x2a2d30),-7.45,.4,-2.2,P); box(.2,.2,.02,M(0x111,0x00b7ac,.6),-7.45,.6,-1.89,P); solid(-7.45,-2.2,.8,.7,'cofre');
  box(2.4,1.3,.06,M(0xb08a5a),-5.4,1.6,-4.95,P); for(let i=0;i<8;i++)box(.24,.3,.02,M(0xf2efe8),-6.3+(i%4)*.6,1.9-(i>>2)*.55,-4.91,P); // quadro de cortiça
  // sala de TI (fundo, à direita)
  glassRoom(P,s,3.4,8,-5,-1.4,4.4,5.6,'ti');
  for(let i=0;i<4;i++){ const x=4.4+i*.95; box(.8,2,.7,M(0x1a1d22),x,1,-4.55,P); for(let j=0;j<6;j++)box(.04,.03,.02,new THREE.MeshBasicMaterial({color:j%2?0x2aff8a:0x00b7ac}),x-.25+((i+j)%3)*.08,.4+j*.25,-4.19,P); } solid(5.85,-4.55,3.8,.8,'racks');
  box(.4,.6,.5,M(0x15181c),7.4,.3,-2.3,P); s.srv=box(.3,.2,.02,new THREE.MeshBasicMaterial({color:0x00b7ac}),7.4,.5,-2.04,P); solid(7.4,-2.3,.5,.6,'servidor');
  // monitor de segurança (parede do fundo, centro)
  box(1.4,.9,.08,M(0x111111),0,1.7,-4.93,P); s.mon=box(1.3,.8,.02,M(0x0a1a1a,0x5fffe0,.35),0,1.7,-4.88,P); box(.9,.1,.5,M(0x22262b),0,.75,-4.6,P); box(.9,.75,.06,M(0x22262b),0,.37,-4.4,P); solid(0,-4.6,1,.6,'monitor');
  // 9º andar: mesas dos founders
  deskAt(P,-1.6,1.1,0,0x6b4a32); deskAt(P,1.8,1.1,0xe8358a,0x6b4a32); deskAt(P,-1.6,3.4,0,0x6b4a32); deskAt(P,5,1.1,0,0x5a5048); deskAt(P,5,3.4,0,0x5a5048);
  box(.4,.02,.3,M(0xf2efe8),1.5,.8,1.25,P);
  // porta pro lounge (parede oeste)
  box(.06,2.2,1.4,M(0x1b1d21),-7.95,1.1,2.6,P); box(.03,.2,.8,M(0x0b0d10),-7.9,2.35,2.6,P); box(.02,.12,.6,M(0x00b7ac,0x00b7ac,.9),-7.89,2.35,2.6,P);
  const plant=(x,z)=>{ cyl(.3,.55,M(0x00b7ac,0x003a37,.4),x,.27,z,6); for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.11,1.1,4),M(0x2f9a4a));c.position.set(x+Math.sin(i)*.2,1,z+Math.cos(i)*.2);c.rotation.z=Math.sin(i*2)*.5;P.add(c);} solid(x,z,.7,.7); };
  plant(-2.8,-4.4); plant(2.6,-4.4); plant(7.4,4.4);
  const L=(c,i,x,y,z)=>{const l=new THREE.PointLight(c,i,0,1);l.position.set(x,y,z);P.add(l);}; L(0xffa860,10,-5.6,2.2,-3.2); L(0x00b7ac,12,5.6,2.2,-3.2); L(0xffb070,8,0,3,2); L(0xe8358a,6,-6,2,3);
  // câmeras de segurança
  // câmeras de segurança presas nas paredes, varrendo o corredor que leva à TI
  s.cams=[[7.9,.4,-Math.PI/2,0,'p'],[1.2,-4.9,0,1.7,'f'],[3.45,-1.32,-Math.PI*.22,3.1,'v'],[-3.75,-4.75,-.97,.6,'v']].map(([x,z,base,ph,w])=>{ const g=new THREE.Group(); g.position.set(x,0,z); P.add(g);
    if(w==='p')box(.3,.08,.08,M(0x2a2d32),-.12,2.75,0,g); else box(.08,.08,.3,M(0x2a2d32),0,2.75,-.12,g);
    const head=new THREE.Group(); head.position.y=2.62; g.add(head); box(.2,.14,.3,M(0xe7e9ec),0,0,.08,head); box(.12,.1,.04,M(0x111111),0,0,.24,head);
    const led=box(.04,.04,.02,new THREE.MeshBasicMaterial({color:0xff2244}),.07,.05,.25,head);
    const cone=new THREE.Mesh(new THREE.CircleGeometry(4.2,32,-Math.PI/2-.45,.9),new THREE.MeshBasicMaterial({color:0xe8358a,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending})); cone.rotation.x=-Math.PI/2; cone.position.y=.03; g.add(cone);
    return {g,head,led,cone,base,ph,x,z}; });
  // quadro de força na parede de fora da sala do Victor
  box(.56,.78,.12,M(0x4a4f56,0x0a0a0a,.1),-7.2,1.35,-1.31,P); box(.5,.07,.13,M(0xf2c200),-7.2,1.67,-1.3,P); box(.08,.08,.02,M(0xff3355,0xff3355,1),-7.0,1.1,-1.24,P);
  // caixa do extintor perto do elevador
  box(.42,.8,.16,M(0x8a1018,0x200000,.2),2.6,1.1,-4.9,P); box(.16,.5,.16,M(0xd01820,0x300000,.3),2.6,1.0,-4.82,P);
  // post-its amarelos com a senha do cadeado
  [[2.6,1.42,-4.81,0],[-1.1,1.5,-4.93,0],[2.3,1.25,1.25,1],[-7.94,1.45,1.4,2]].forEach(([x,y,z,o])=>{ const pt=box(o===2?.02:.14,.14,o===2?.14:.02,M(0xffe14a,0x403500,.3),x,y,z,P); if(o===1)pt.position.y=1.05; }); }
function startCap3(resume,d){ S.cap=3; S.used={}; S.nexting=false; S.c3=S.c3||{}; enterScene('c3',buildC3); mood(.55,.45,.5,0xffa060); S.obj=5;
  raiP.g.visible=true; raiP.g.position.set(-.2,0,3.2); raiP.g.rotation.y=Math.PI; ivanP.g.visible=!!S.c3.bruno; if(S.c3.bruno){ ivanP.g.position.set(3.6,0,-.75); }
  if(S.c3.monitor){ openDoor('c3','victor'); } if(S.c3.tiOpen)openDoor('c3','ti');
  npcHS('elisa',raiP,'conversar com a Elisa',c3Elisa,-.95,.1); HS.elisa.dot='#e8641c'; HS.elisa.fresh=()=>(!S.c3.elisa&&!!S.c3.piano)||((S.c3.p3!==undefined||S.c3.elisa===2)&&S.ssd&&S.c3.d9===undefined);
  npcHS('bruno',ivanP,'falar com o Bruno',()=>say([{n:'Bruno',t:S.c3.d8===0?'Leva a cópia. Eu não vi nada.':'Tô de olho em você, Caio.'}]),-.9,.2,()=>ivanP.g.visible); HS.bruno.dot='#7fe3da'; HS.bruno.show=true;
  addHS('monitor',{at:V(0,-4.6),spot:V(0,-3.7),r:1.1,y:2.3,label:'olhar o monitor de segurança',on:()=>!S.c3.monitor,act:c3Monitor},[1.4,1,.4,1.7,0,-4.85]);
  addHS('pc',{at:V(-6.2,-3.9),spot:V(-6.2,-2.6),r:1.1,y:1.4,label:'olhar o computador do Victor',on:()=>!!S.c3.monitor&&!S.c3.pc,act:c3Pc},[.8,.6,.4,1,-6.2,-3.9]);
  addHS('foto',{at:V(-6.9,-3.5),spot:V(-6.7,-2.6),r:1.1,y:1.3,label:'olhar o porta-retrato',on:()=>!!S.c3.monitor&&!S.c3.foto,act:c3Foto},[.4,.5,.3,.9,-6.9,-3.5]);
  addHS('cortica',{at:V(-5.4,-4.9),spot:V(-4.7,-3.9),r:1.4,y:2.5,label:'olhar o quadro de cortiça',on:()=>!!S.c3.monitor,done:()=>!!S.c3.cortica,lvl:'r',act:c3Cortica},[2.4,1.3,.3,1.6,-5.4,-4.9]);
  addHS('cofre',{at:V(-7.45,-2.2),spot:V(-6.6,-2.2),r:1.1,y:1.1,label:'olhar o cofre',on:()=>!!S.c3.monitor,done:()=>!!S.c3.cofre,lvl:'r',act:c3Cofre},[.8,.9,.7,.45,-7.45,-2.2]);
  addHS('proposta',{at:V(1.5,1.2),spot:V(1.5,2.1),r:1.1,y:1.2,label:S.c3.prop1?'olhar a proposta de novo':'olhar a mesa dos founders',on:()=>!S.c3.prop2,act:c3Proposta},[1.8,1.1,.8,.6,1.8,1.1]);
  addHS('lounge',{at:V(-7.9,2.6),spot:V(-7.1,2.6),r:1.1,y:2.4,label:'descer até o piano do lounge',on:()=>!!S.c3.pc&&!S.c3.piano,act:c3Piano},[.3,2.2,1.4,1.1,-7.9,2.6]);
  addHS('forca',{at:V(-7.2,-1.3),spot:V(-7.2,-.55),r:1.1,y:1.4,get label(){ return S.c3.forcaOn?'religar o quadro de força':'abrir o quadro de força'; },on:()=>true,done:()=>!S.c3.forcaOn,lvl:'y',act:c3Forca},[.6,.8,.3,1.35,-7.2,-1.3]);
  for(const k in POSTITS){ const p=POSTITS[k]; addHS(k,{at:V(p.at[0],p.at[1]),spot:V(p.sp[0],p.sp[1]),r:1.1,y:1.6,label:'olhar o post-it',on:()=>true,done:()=>true,lvl:'y',act:()=>c3Postit(k)},[.4,.4,.3,1.4,p.at[0],p.at[1]]); }
  addHS('saida',{at:V(-.2,4.85),spot:V(-.2,4.2),r:1.2,y:1.6,label:'ir embora pela porta da frente',on:()=>!!S.c3.ready&&!S.c3.end,act:c3Saida},[1.2,2.2,.3,1.1,-.2,4.85]);
  addHS('servidor',{at:V(7.4,-2.3),spot:V(6.5,-2.3),r:1.1,y:1.1,label:'olhar o servidor secundário',on:()=>!!S.c3.tiOpen&&S.c3.p3===undefined,act:c3Servidor},[.5,.7,.6,.35,7.4,-2.3]);
  resetColl('c3'); SNAP3={INV:INV.slice(),integ:S.integ,ssd:S.ssd};
  $('chap').textContent='Capítulo 3 · O desaparecimento';
  if(resume){ resumeCommon(); if(d&&d.done){ endCap3(); return; } say([{t:'Você volta de onde parou. O andar está quase vazio.',th:1}]); return; }
  caio.g.position.set(-.2,0,4.3); caio.g.rotation.y=Math.PI; saveGame({done:false});
  chapterIntro(3,'O desaparecimento',['*Fim de tarde, 9º andar.* O andar dos founders: a sala deles, a sala do servidor e, no fundo, a sala do Victor. Às 18h metade das lâmpadas apaga, quando o sistema libera o andar pra limpeza.','O Victor sumiu há três dias. *Ninguém diz isso em voz alta.* Mas todo mundo olha pra porta da sala dele.'],
    ()=>say([{t:'Subi pela escada. A sala do Victor, trancada. A sala do servidor, do outro lado, que é onde o Bruno fica. E aquele monitor de segurança, ligado.',th:1},{n:'Elisa',t:'(baixinho) Caio. Depois a gente conversa. Agora não.'}])); }
OBJ[5]={get t(){ const c=S.c3||{}; if(c.ready)return 'Sair do 9º andar pela porta da frente'; if(!c.monitor)return 'Olhar o monitor de segurança'; if(!c.pc||!c.foto)return 'Procurar pistas na sala do Victor'; if(!c.cortica||!c.cofre)return 'Decifrar o quadro e o cofre do Victor'; if(!c.piano)return 'Descer até o piano do lounge, no 8º'; if(!c.elisa)return 'Conversar com a Elisa'; if(c.stealth&&!c.tiIn)return 'Chegar à sala de TI sem ser visto'; if(c.tiOpen&&c.p3===undefined)return 'Olhar o servidor secundário'; if(S.ssd&&c.d9===undefined)return 'Falar com a Elisa sobre o SSD'; return ''; },
  p:()=>{ const c=S.c3||{}; if(c.ready)return HS.saida.at; if(!c.monitor)return HS.monitor.at; if(!c.pc)return HS.pc.at; if(!c.foto)return HS.foto.at; if(!c.cortica)return HS.cortica.at; if(!c.cofre)return HS.cofre.at; if(!c.piano)return HS.lounge.at; if(!c.elisa||(S.ssd&&(c.p3!==undefined||c.elisa===2)&&c.d9===undefined))return raiP.g.position; if(c.tiOpen&&c.p3===undefined)return HS.servidor.at; if(c.stealth)return V(5,-1.4); return caio.g.position; }};
HINTS[5]='Comece pelo monitor no fundo do escritório. Depois das 18h a sala do Victor abre: tem uma câmera lá dentro, não fique mais de três segundos na mira. Vire os post-its do quadro de cortiça e olhe o teclado do cofre: dá pra tentar o código já, mas são só três tentativas. Chegar perto de sala trancada acende o alerta vermelho: se afaste antes das três estrelas. Na fase das câmeras, espere o cone rosa passar antes de andar.';
function c3Check(){ setTimeout(()=>{ if(S.state!=='play'||S.cap!==3)return; if(S.busy){ c3Check(); return; } const c=S.c3;
  if(c.end)return; const tiDone=c.p3!==undefined||c.elisa===2, ssdDone=!S.ssd||c.d9!==undefined;
  if(!c.ready&&c.monitor&&c.pc&&c.foto&&c.cortica&&c.cofre&&c.piano&&c.elisa&&tiDone&&ssdDone){ c.ready=1; saveGame({done:false}); say([{t:'O andar escureceu de vez. Só os monitores e o neon lá fora.',th:1},{t:'O celular vibra.',th:1,fx:()=>{tone(220,0,.12,'square',.05);tone(220,.18,.12,'square',.05);}},{n:'Número desconhecido',t:'Volta à noite. O cofre não abre com pressa.'},{t:'Já tenho o que dava pra ter hoje. Hora de ir embora, sem chamar atenção. A porta da frente.',th:1}]); } },1200); }
// Saída do capítulo 3: um fechamento que liga o que ele fez com a noite do capítulo 4
function c3Saida(){ const c=S.c3; c.end=1; const L=[{t:'Pego a mochila. A cadeira da Elisa já está vazia.',th:1}];
  if(c.d8===0)L.push({t:'O Bruno deixou eu levar a cópia. Ainda não sei se isso é ajuda ou armadilha.',th:1}); else if(c.d8===1)L.push({t:'O Bruno anotou alguma coisa no celular. Amanhã o Ricardo vai saber que eu estive na TI.',th:1}); else if(c.d8===2)L.push({t:'Saí da TI sem dizer nada ao Bruno. O silêncio dele pesa mais que qualquer pergunta.',th:1});
  if(c.p4)L.push({t:'A voz do Victor ainda está na minha cabeça. "Você também, Caio."',th:1}); else if(S.ssd)L.push({t:'O SSD pesa no bolso. O áudio inteiro ainda está trancado.',th:1});
  L.push({t:S.safeOpen?'E o cofre ficou encostado, com a pasta lá dentro.':'E o cofre continua fechado. 0, 1, 3, 4. Falta a ordem.',th:1},{t:'Na portaria, o segurança mal levanta os olhos. O elevador desce devagar demais.',th:1},{t:'Hoje à noite eu volto. Com o andar vazio.',th:1});
  say(L,endCap3); }
// Quadro de força (estilo Resident Evil): trancado com cadeado; a chave está escondida atrás do extintor.
// Dentro, cinco disjuntores que ligam e desligam três circuitos cada. Só câmeras: 30 segundos. Câmeras e fechaduras: 20 segundos e as portas destravam.
// Quando o tempo acabar, ele precisa ter voltado e religado o quadro, senão o Bruno descobre.
const FCIRC=['Luz do andar','Ar','Câmeras','Fechaduras','Alarme'], FSW=[[0,2,3],[1,2,4],[0,1,3],[2,3,4],[0,4,1]];
function closeDoor(key,name){ const d=SC[key].doors[name]; if(!d||!d.open)return; d.open=false; d.c.off=false; d.mesh.scale.x=1; d.mesh.position.x=d.x; d.lock.material.color.setHex(0xff3355); resetColl(key); }
// Cadeado de senha do quadro: quatro post-its espalhados pelo andar, cada um com um dígito e a posição dele (estilo GTA)
const SENHA_F='2906', POSTITS={pt1:{i:0,at:[2.6,-4.85],sp:[2.6,-4.1],onde:'no vidro da caixa do extintor'},pt2:{i:1,at:[-1.1,-4.88],sp:[-1.1,-4.1],onde:'na parede, ao lado do monitor de segurança'},pt3:{i:2,at:[2.3,1.25],sp:[2.3,2.1],onde:'na borda do monitor do Ricardo'},pt4:{i:3,at:[-7.92,1.4],sp:[-7.1,1.4],onde:'no batente da porta do lounge'}};
const pistaSenha=()=>[0,1,2,3].map(i=>(S.c3.senha||{})[i]!==undefined?SENHA_F[i]:'•').join(' ');
function c3Postit(k){ const p=POSTITS[k], c=S.c3; c.senha=c.senha||{}; const novo=c.senha[p.i]===undefined; c.senha[p.i]=1; tone(1200,0,.06,'sine',.05);
  const mark=[0,1,2,3].map(i=>i===p.i?SENHA_F[i]:'•').join(' ');
  say([{t:'Um post-it amarelo '+p.onde+'. Só uma linha, com a letra da manutenção: "'+mark+'"',th:1},...(novo?[{t:Object.keys(c.senha).length===4?'Quatro post-its, quatro números, cada um na sua posição. '+pistaSenha()+'. É a senha do cadeado do quadro de força.':Object.keys(c.senha).length===1?'Um número e três pontinhos. Parece parte de uma senha, na posição certa.':'Mais um pedaço. Até agora: '+pistaSenha()+'.',th:1}]:[])]); }
function c3Forca(){ const c=S.c3;
  if(c.forcaOn){ c3Religar(); return; }
  if(c.forca){ say([{t:'Já mexi aqui hoje. Se as câmeras caírem de novo, o Bruno vem direto pra cá.',th:1}]); return; }
  if(!c.cadeado){ c3Cadeado(); return; }
  const st=[1,1,1,1,1]; let presses=0; const MAX=10;
  const lamps=()=>FCIRC.map((n,i)=>`<div class="lp ${st[i]?'on':''}"><i></i>${n}</div>`).join('');
  panel(`<div class="fc"><h3>Quadro de força</h3><p class="bdq">Cinco disjuntores sem etiqueta. Cada um liga e desliga três circuitos ao mesmo tempo. Se a luz do andar ou o alarme estiverem apagados quando você fechar o quadro, a segurança percebe na hora.</p>
    <div class="esq"><b>Esquema da manutenção</b> (meio apagado pela umidade)<br>D1 · luz, câmeras, fechaduras<br>D2 · ar, câmeras, alarme<br>D3 · <s>????????</s><br>D4 · câmeras, fechaduras, alarme<br>D5 · luz, <s>?????</s>, alarme</div>
    <div class="lps" id="fcL">${lamps()}</div><div class="sws">${FSW.map((w,i)=>`<button class="sw" data-i="${i}"><b></b>D${i+1}</button>`).join('')}</div>
    <p class="kpm" id="fcM">Só as câmeras apagadas: 30 segundos. Câmeras e fechaduras: 20 segundos, com as portas destravadas. Depois, volte aqui e religue antes do tempo acabar.</p>
    <div class="fcb"><span id="fcP">0/${MAX} manobras</span><button id="fcGo" class="pri">Fechar o quadro</button></div></div>`);
  const upd=()=>{ $('fcL').innerHTML=lamps(); $('fcP').textContent=presses+'/'+MAX+' manobras'; };
  $('ovlB').querySelectorAll('.sw').forEach(b=>b.onclick=()=>{ if(presses>=MAX)return; presses++; b.classList.toggle('dn'); FSW[+b.dataset.i].forEach(k=>st[k]^=1); tone(180,0,.06,'square',.06); noise(.05,.05,3000); upd();
    if(presses>=MAX)$('fcM').textContent='O disjuntor geral esquentou. Não dá pra mexer mais: feche o quadro.'; });
  $('fcGo').onclick=()=>{ const off=FCIRC.map((n,i)=>!st[i]); if(off.every(v=>!v)){ $('ovl')._close(); return; }
    c.forca=1; $('ovl')._close();
    if(off[0]||off[4]){ tone(60,0,.8,'sine',.3); const f=$('flashR'); f.classList.add('on'); setTimeout(()=>f.classList.remove('on'),600); if(off[0])mood(.05,.05,.05,0x220000);
      say([{t:off[0]?'O andar inteiro apaga. Só as luzes de emergência.':'Um bipe agudo: o alarme acusou falha no painel.',th:1},{n:'Bruno',t:'(no celular, lá de baixo) Quem mexeu no quadro? Ninguém sai daí.'}],()=>fail('O quadro de força denunciou você. A segurança subiu.','chapter')); return; }
    if(!off[2]){ say([{t:'As câmeras continuam com o LED vermelho piscando. Não adiantou nada. E agora o quadro ficou mexido.',th:1}]); c.forcaOn=1; c.camOff=0; c.forcaFim=performance.now()+20000; return; }
    const both=off[3]; c.forcaOn=1; c.camOff=performance.now()+(both?20000:30000); c.forcaFim=c.camOff; c.fech=both;
    if(both){ ['victor','ti'].forEach(n=>{ if(!SC.c3.doors[n].open){ openDoor('c3',n); (c.fechAbriu=c.fechAbriu||[]).push(n); } }); }
    tone(220,0,.3,'sine',.06); say([{t:both?'Câmeras e fechaduras apagadas. As portas destravam com um clique. Vinte segundos.':'As câmeras apagam uma por uma. Trinta segundos.',th:1},{t:'Depois disso eu preciso estar de volta aqui e religar tudo, senão o Bruno vê o painel piscando lá embaixo.',th:1}]); }; }
function c3Cadeado(){ const c=S.c3; const v=[0,0,0,0];
  const draw=()=>{ $('cdW').innerHTML=v.map((n,i)=>`<div class="wh"><button data-i="${i}" data-d="1">▲</button><b>${n}</b><button data-i="${i}" data-d="-1">▼</button></div>`).join(''); $('cdW').querySelectorAll('button').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; v[i]=(v[i]+ +b.dataset.d+10)%10; tone(1500,0,.03,'square',.03); draw(); }); };
  panel(`<div class="cd"><h3>Cadeado de senha</h3><p class="bdq">O quadro de força está trancado com um cadeado de quatro números. Na porta, um adesivo da manutenção: "A senha está espalhada pelo andar. Cada post-it guarda um número no lugar certo."</p><div id="cdW" class="whs"></div><p class="kpm" id="cdM">Post-its achados: ${pistaSenha()}</p><button id="cdGo" class="pri">Abrir</button></div>`);
  draw(); $('cdGo').onclick=()=>{ if(v.join('')===SENHA_F){ c.cadeado=1; tone(523,0,.12,'sine',.08); tone(784,.1,.2,'sine',.08); $('cdM').textContent='Clique. O cadeado abre.'; setTimeout(()=>{ $('ovl')._close(); c3Forca(); },700); }
    else { tone(196,0,.25,'triangle',.08); $('cdM').textContent='Não abre. Post-its achados: '+pistaSenha(); } }; }
function c3Religar(){ const c=S.c3; c.forcaOn=0; c.camOff=0; c.camBack=1; tone(440,0,.15,'sine',.06); tone(660,.12,.2,'sine',.06);
  (c.fechAbriu||[]).forEach(n=>{ if(!(n==='victor'&&c.monitor)&&!(n==='ti'&&c.tiOpen))closeDoor('c3',n); }); c.fechAbriu=[];
  say([{t:'Religo os disjuntores na ordem. O LED das câmeras volta a piscar. Ninguém viu nada.',th:1}]); }
function c3Monitor(){ say([{t:'Câmera 03. Sexta, 14/03, 21h40. O Victor entra na sala de reunião.',th:1},{t:'Às 21h46, outra pessoa entra. A imagem treme e começa a se desfazer.',th:1,fx:()=>noise(1.2,.12,900)}],()=>
  decide('A gravação está corrompendo.',[{t:'Tentar recuperar o rosto agora'},{t:'Copiar o arquivo primeiro'}],i=>{ S.c3.d7=i; S.c3.monitor=1;
    const after=()=>say([{t:'18h. Metade das lâmpadas apaga de uma vez.',th:1,fx:()=>{ tone(60,0,.4,'square',.12); mood(.38,.3,.25,0xff9050); }},{t:'Lá no fundo, a fechadura da sala do Victor pisca verde. O sistema da limpeza liberou o andar.',th:1,fx:()=>openDoor('c3','victor')}],c3Check);
    if(i===0)say([{t:'A imagem congela um segundo antes de sumir: só a manga de um blazer caramelo. O arquivo se apaga.',th:1},{t:'Caramelo. Eu já vi esse blazer hoje.',th:1}],after);
    else say([{t:'O arquivo vai inteiro pra uma pasta segura. Melhor analisar com calma.',th:1}],()=>pickup('gravacao',after)); },{mult:.8})); }
function c3Pc(){ say([{t:'O computador do Victor. Formatado.',th:1},{t:'Na área de trabalho vazia, só um arquivo de texto: "antes de tudo, a música de sempre."',th:1}],()=>{ S.c3.pc=1; c3Msg(); }); }
function c3Foto(){ say([{t:'O Victor no lounge, tocando o piano no aniversário da empresa. Todo mundo em volta, rindo.',th:1},{t:'Até a Bianca. Até o Bruno.',th:1}],()=>{ S.c3.foto=1; c3Msg(); }); }
function c3Msg(){ if(!(S.c3.pc&&S.c3.foto)||S.c3.msg)return c3Check(); S.c3.msg=1; say([{t:'O celular vibra.',th:1,fx:()=>{tone(220,0,.12,'square',.05);tone(220,.18,.12,'square',.05);}},{n:'Número desconhecido',t:'Ele sempre guardava as coisas no lugar mais barulhento do escritório.'},{t:'A música de sempre. O piano do lounge.',th:1}],c3Check); }
function c3Piano(){ S.c3.piano=1;
  if(!S.ssd){ say([{t:'Desço um andar pela escada. O lounge do 8º, vazio. O piano do Bruno no fundo.',th:1},{t:'Ao levantar a tampa, preso com fita entre as cordas: um SSD externo com uma lua desenhada.',th:1},{t:'A música de sempre. Era aqui.',th:1}],()=>pickup('ssd',()=>{ S.ssd=true; c3Audio1(); })); return; }
  say([{t:'O lounge, vazio. O piano do Bruno, de volta à parede.',th:1},{t:'O SSD já está comigo. Mas agora eu entendo: "a música de sempre" era o piano. O Victor queria que alguém achasse.',th:1},{t:'Na partitura, escrito a lápis no canto: "214".',th:1}],()=>{ S.c3.ramal=1; c3Audio1(); }); }
function c3Audio1(){ say([{t:'O SSD tem um único arquivo de áudio, protegido. Eu passo pro celular.',th:1}],()=>phoneMsg({from:'Victor Salles',audio:'0:21',partial:true,text:''},()=>say([{t:'Só os primeiros segundos tocam. O resto está trancado.',th:1},{t:'A voz do Victor. Sem fôlego, como se estivesse correndo.',th:1}],c3Check))); }
function c3Proposta(){ if(!S.c3.prop1){ S.c3.prop1=1; HS.proposta.label='olhar a proposta de novo'; say([{t:'Na mesa dos founders, uma proposta comercial que a Bianca deixou pra aprovação. L.A. Group, licenças e consultoria. Tudo em ordem.',th:1},{t:'Tudo em ordem demais.',th:1}]); return; }
  S.c3.prop2=1; say([{t:'Na margem, escrito a lápis, bem pequeno.',th:1}],()=>pickup('proposta',()=>say([{t:'Letra redonda. Não é a do Victor.',th:1}],()=>achievement('Olhos atentos')))); }
function c3Elisa(){ const c=S.c3;
  if(c.elisa&&(c.p3!==undefined||c.elisa===2)&&S.ssd&&c.d9===undefined){ c3D9(); return; }
  if(c.elisa){ say([{n:'Elisa',t:c.elisa===2?'Desculpa, Caio. Hoje eu não confio nem em mim.':c.tiOpen?'Vai. Rápido.':'O servidor fica na sala de TI. Cuidado com as câmeras.'}]); return; }
  if(!c.piano){ say([{n:'Elisa',t:'Agora não, Caio. Tem gente olhando. Volta quando tiver alguma coisa.'}]); return; }
  if(elisaTrust()<2){ c.elisa=2; say([{n:'Elisa',t:'Eu sei o que você quer perguntar.'},{n:'Elisa',t:'Desculpa, Caio. Hoje eu não confio nem em mim.'},{t:'Ela volta pro monitor. Fosse o que fosse, vai continuar com ela.',th:1}],c3Check); return; }
  c.elisa=1; say([{n:'Elisa',t:'Tem uma coisa que eu não contei pra ninguém. Na sexta, quando vi os registros mexidos, copiei os originais pra um servidor secundário. Ninguém sabe que ele existe.'},{n:'Caio',t:'Nem o Bruno?'},{n:'Elisa',t:'Principalmente o Bruno. Ele quer controle de tudo. Se ele soubesse, já teria apagado. Ou pior, assumido.'},{n:'Elisa',t:'O servidor fica na sala de TI. Meu crachá abre. Mas as câmeras do corredor estão ligadas, e alguém está olhando.'},{t:'Ela desliza o crachá pela mesa.',th:1}],()=>
    cut('cut_monitores',[{t:'Lá embaixo, no 8º, a sala de reunião. As câmeras do 9º no telão.',th:1},{n:'Ricardo',t:'Ele tá indo pra onde?'},{n:'Bruno',t:'(sem piscar) Pra minha sala, parece.'},{n:'Ricardo',t:'Fica de olho nele.'}],()=>{ c.stealth=1; c.seen=c.seen||0; S.c3.tiOpen=0; say([{t:'Três câmeras entre mim e a sala de TI. Quando o cone rosa passa por mim, alguém vê.',th:1},{t:'Esperar a câmera virar. Andar quando ela olhar pro outro lado.',th:1}]); })); }
function c3Caught(){ const c=S.c3; c.seen=(c.seen||0)+1; dest=null; path=[]; S.busy=true; tone(1760,0,.12,'square',.08); tone(1760,.2,.12,'square',.08); tone(1320,.4,.2,'square',.08);
  const f=$('flashR'); f.classList.add('on'); setTimeout(()=>f.classList.remove('on'),500);
  say([{t:c.seen===1?'A luz vermelha da câmera piscou pra mim. Droga.':c.seen===2?'De novo. Alguém lá embaixo viu isso.':'Tanto faz agora. Eles já sabem que eu tô aqui.',th:1}],()=>{ if(c.seen>=3){ c.stealth=0; c3EnterTI(); return; } caio.g.position.set(-.2,0,4.3); }); }
function c3EnterTI(){ S.c3.stealth=0; S.c3.tiIn=1; S.c3.tiOpen=1; openDoor('c3','ti'); if(!S.c3.seen)achievement('Fantasma'); say([{t:'O crachá da Elisa. A porta da TI abre com um bipe que parece alto demais.',th:1}]); }
function c3Servidor(){ say([{t:'Registros originais de 16/03.',th:1},{t:'Às 3h08, "elisa.martins · alterar permissão" não existe. No lugar: "acesso remoto · dispositivo não cadastrado · rede da Vértice".',th:1}],()=>pickup('servidor',()=>{ S.c3.p3=1;
  ivanP.g.visible=true; ivanP.g.position.set(3.6,0,-.75); ivanP.g.rotation.y=Math.PI*.5; S.c3.bruno=1; resetColl('c3'); tension=true; climax();
  say([{t:'A porta abre atrás de mim. A música para.',th:1,fx:()=>{ if(mus)mus.gain.setTargetAtTime(.02,A.currentTime,.2); }},{n:'Bruno',t:'Interessante. O servidor que não existe.'},...(S.c3.seen?[{n:'Bruno',t:'Eu te vi nas câmeras, Caio. Três vezes, quase.'}]:[]),{n:'Bruno',t:'O que você tá fazendo na minha sala, Caio?'}],()=>{ if(mus)mus.gain.setTargetAtTime(.26,A.currentTime,1);
    decide('Responder ao Bruno',[{t:'Dizer a verdade: "Os registros foram adulterados. Estou provando."'},{t:'Inventar: "Vim buscar um carregador."'},{t:'Sair sem responder'}],i=>{ S.c3.d8=i;
      if(i===0){ integ(1); say([{n:'Bruno',t:'(ele lê a tela por um tempo) Rede da Vértice. Isso não passou por mim. E tudo passa por mim.'},{n:'Bruno',t:'(ele suspira) Leva a cópia. Eu não vi nada.'}],c3Check); }
      else if(i===1){ integ(-1); say([{n:'Bruno',t:'Claro. Um carregador.'},{t:'Ele anota alguma coisa no celular.',th:1},{n:'Bruno',t:'Vou mandar isso pro Ricardo.'}],c3Check); }
      else say([{t:'Eu saio sem olhar pra trás. Pelo vidro, vejo a luz do servidor apagar.',th:1,fx:()=>{ SC.c3.srv.material.color.setHex(0x111111); }}],c3Check); },{mult:S.c3.seen?.6:1}); }); })); }
function c3D9(){ say([{n:'Elisa',t:'E aí? Achou o que precisava?'},{t:'O SSD do Victor no bolso. Áudio protegido.',th:1}],()=>
  decide('Contar à Elisa sobre o SSD?',[{t:'Contar e pedir ajuda pra abrir o áudio'},{t:'Guardar o SSD com você'}],i=>{ S.c3.d9=i;
    if(i===0)say([{n:'Elisa',t:'Criptografia simples. A senha é o ramal dele.'},{t:S.c3.ramal?'214. O número na partitura.':'Ela digita três números sem pensar.',th:1},{n:'Elisa',t:'Pronto.'}],()=>victorAudio(()=>{ S.c3.p4=1; c3Check(); }));
    else say([{t:'Vou ter que achar outro jeito.',th:1}],c3Check); },{free:true})); }
function victorAudio(cb){ say([{t:'O áudio completo. Eu ponho o celular no ouvido.',th:1}],()=>phoneMsg({from:'Victor Salles',audio:'0:21',text:''},()=>{ if(mus)mus.gain.setTargetAtTime(.26,A.currentTime,1); say([{t:'A mensagem se apagou sozinha assim que terminou. Nenhuma prova. Só o que eu ouvi.',th:1}],cb); })); }
// Zonas restritas: chegar perto delas antes da hora acende o alerta vermelho (estilo procurado do GTA).
const C3_ZONES=[{x1:-6,x2:-4,z1:-2.7,z2:-1.4,on:()=>!S.c3.monitor,back:[-5,-3.6],t:'Sala do Victor'},{x1:4,x2:6.2,z1:-2.7,z2:-1.4,on:()=>!S.c3.stealth&&!S.c3.tiOpen,back:[5,-3.8],t:'Sala de TI'}];
let heat=0, heatT=0;
function setHeat(v,label){ heat=Math.max(0,Math.min(1,v)); const w=$('wanted'); if(!w)return; w.classList.toggle('on',heat>.02); w.querySelector('b').textContent=label||'Área restrita'; w.querySelector('.st').textContent='★'.repeat(Math.max(1,Math.ceil(heat*3)))+'☆'.repeat(3-Math.max(1,Math.ceil(heat*3))); $('heatFx').style.opacity=(heat*.9).toFixed(2); }
function cap3Frame(now){ const s=SC.c3; if(!s)return; const c=S.c3||{}, st=c.stealth, dt=Math.min(.1,(now-(heatT||now))/1000); heatT=now;
  if(s.mon)s.mon.material.emissiveIntensity=.25+Math.random()*.15;
  const live=S.state==='play'&&!S.busy&&S.cap===3, p=caio.g.position; let seen=false;
  const off=(c.camOff||0)>now, co=$('camOff'); if(co){ co.classList.toggle('on',off&&S.cap===3); if(off)co.querySelector('b').textContent='0:'+String(Math.ceil((c.camOff-now)/1000)).padStart(2,'0'); co.querySelector('span').textContent=c.fech?'Câmeras e portas · volte e religue':'Câmeras desligadas · volte e religue'; }
  if(c.forcaOn&&now>c.forcaFim&&S.cap===3&&S.state==='play'&&!S.busy){ c.forcaOn=0; S.busy=true; phoneMsg({from:'Bruno',text:'O painel do quadro de força tá piscando aqui em cima. Quem tá aí embaixo?'},()=>say([{t:'Não deu tempo de religar.',th:1}],()=>fail('Você não religou o quadro a tempo e o Bruno descobriu.','chapter'))); }
  const zone=off?null:C3_ZONES.find(z=>z.on()&&p.x>z.x1&&p.x<z.x2&&p.z>z.z1&&p.z<z.z2);
  s.cams.forEach(cm=>{ const a=cm.base+Math.sin(now/1400+cm.ph)*.85; cm.head.rotation.y=a-cm.base; cm.g.rotation.y=cm.base; cm.cone.rotation.z=a-cm.base;
    const want=off?0:st?.32:zone?.22:.16; cm.cone.material.opacity+=(want-cm.cone.material.opacity)*.08; cm.led.material.color.setHex(Math.sin(now/220)>0?0xff2244:0x330008);
    if(off)cm.led.material.color.setHex(0x110000);
    if(live&&!off){ const dx=p.x-cm.x, dz=p.z-cm.z, d=Math.hypot(dx,dz); if(d<4&&d>.2){ let diff=Math.atan2(dx,dz)-a; diff=Math.atan2(Math.sin(diff),Math.cos(diff)); if(Math.abs(diff)<.45)seen=true; } } });
  if(live){ if(seen)setHeat(heat+dt*(st?1.6:zone?1.1:.4),st||!zone?'Câmera · saia da mira':zone.t); else if(zone)setHeat(heat+dt*.45,zone.t); else if(heat>0)setHeat(heat-dt*(st||zone?.7:.12));
    if(heat>=1){ setHeat(0); if(st)c3Caught(); else if(!zone)c3Spotted(); else if(zone){ dest=null; path=[]; tone(1760,0,.12,'square',.08); tone(1320,.2,.2,'square',.08); const f=$('flashR'); f.classList.add('on'); setTimeout(()=>f.classList.remove('on'),500);
      say([{t:zone.t==='Sala do Victor'?'A câmera virou pra mim. Melhor não chegar perto da sala do Victor antes da limpeza liberar o andar.':'A câmera da TI me pegou de relance. Sem o crachá certo, essa porta só me coloca em problema.',th:1}],()=>{ caio.g.position.set(zone.back[0],0,zone.back[1]); }); } } }
  else if(S.cap!==3)setHeat(0);
  if(st&&live){ if(p.x>4.1&&p.x<5.9&&p.z<-.5&&p.z>-1.9)c3EnterTI(); } }
// Três segundos parado na mira de uma câmera: a segurança sobe e o capítulo recomeça.
function c3Spotted(){ dest=null; path=[]; tone(1760,0,.12,'square',.08); tone(1760,.2,.12,'square',.08); tone(1320,.4,.2,'square',.08); const f=$('flashR'); f.classList.add('on'); setTimeout(()=>f.classList.remove('on'),500);
  S.busy=true;
  // o Bruno já está no andar: vem andando até o Caio. Ainda não subiu: está no 8º, vendo as câmeras na sala de reunião, e avisa pelo celular que está subindo
  if(ivanP.g.visible){ const p=caio.g.position; walkTo2(ivanP,[p.x+.9,p.z+.4],1500,()=>{ ivanP.g.lookAt(p.x,0,p.z); });
    say([{t:'A luz vermelha da câmera fica acesa em cima de mim. Tempo demais.',th:1},{n:'Bruno',t:'(ele vem na minha direção, celular na mão) Eu tô vendo tudo na câmera, Caio. Faz tempo. Parado aí.'}],()=>fail('O Bruno te viu nas câmeras e te pegou.','chapter')); return; }
  phoneMsg({from:'Bruno',text:'Te vi na câmera. Fica aí que eu tô subindo.'},()=>{ ivanP.g.position.set(.6,0,-4.3); ivanP.g.visible=true; const p=caio.g.position; walkTo2(ivanP,[p.x+.9,p.z+.4],2600,()=>{});
    say([{t:'A luz vermelha da câmera fica acesa em cima de mim. Tempo demais.',th:1},{t:'O elevador apita. É ele.',th:1},{n:'Bruno',t:'Boa noite, Caio. Procurando alguma coisa?'}],()=>fail('A câmera te filmou por tempo demais e o Bruno desceu pra te pegar.','chapter')); }); }
let SNAP3=null;
function c3Retry(){ const s=SC.c3; for(const n in s.doors){ const d=s.doors[n]; d.open=false; d.c.off=false; d.mesh.scale.x=1; d.mesh.position.x=d.x; d.lock.material.color.setHex(0xff3355); } resetColl('c3');
  if(SNAP3){ INV.length=0; SNAP3.INV.forEach(k=>INV.push(k)); S.integ=SNAP3.integ; S.ssd=SNAP3.ssd; } S.c3={}; S.used={}; S.safeTries=0; S.safeOpen=0; setHeat(0); mood(.55,.45,.5,0xffa060); S.obj=5; HS.proposta.label='olhar a mesa dos founders';
  raiP.g.visible=true; raiP.g.position.set(-.2,0,3.2); raiP.g.rotation.y=Math.PI; ivanP.g.visible=false; caio.g.position.set(-.2,0,4.3); caio.g.rotation.y=Math.PI;
  ['mm','chap','invB'].forEach(i=>$(i).classList.remove('hide')); S.state='play'; S.busy=false; saveGame({done:false});
  say([{t:'Fim de tarde de novo. Mesmo andar, segunda chance.',th:1},{t:'As câmeras não perdoam: no máximo dois, três segundos na mira. Andar quando elas olharem pro outro lado.',th:1}]); }
// Quadro de cortiça da sala do Victor: post-its que dá pra virar. Dois deles juntos dizem como abrir o cofre.
const CORK=[['Bater a meta de março: 140 reuniões'],['Ligar pro jurídico sobre a Vértice. De novo.'],['A data que eu nunca esqueço abre o que eu guardo.'],['Última reunião com todo mundo: sexta, 21h. Depois disso, nada é igual.'],['Não confiar em quem assina rápido demais'],['Comprar corda nova pro violão'],['B. pediu pra eu não assinar a exceção'],['Kickoff 2025: foto no lounge']];
function c3Cortica(){ const seen=new Set();
  panel(`<div class="cork"><h3>Quadro de cortiça do Victor</h3><p class="bdq">Post-its virados pra parede. Toque pra virar.</p><div class="notes">${CORK.map((n,i)=>`<button class="pn" data-i="${i}" style="--r:${((i*37)%9-4)}deg"><span>${n[0]}</span></button>`).join('')}</div><p class="kpm" id="corkMsg"></p></div>`,()=>{ if(seen.has(2)&&seen.has(3)&&!S.c3.cortica){ S.c3.cortica=1; say([{t:'"A data que eu nunca esqueço abre o que eu guardo." E a última reunião, numa sexta.',th:1},{t:'Que sexta foi aquela? Eu já vi essa data em algum lugar.',th:1}],c3Check); } else if(!S.c3.cortica)say([{t:'Ainda tem post-it virado pra parede.',th:1}]); });
  $('ovlB').querySelectorAll('.pn').forEach(b=>b.onclick=()=>{ b.classList.add('on'); noise(.12,.04,3000); seen.add(+b.dataset.i); if(seen.has(2)&&seen.has(3))$('corkMsg').textContent='Dois post-its com a mesma letra apressada. Uma data, e o que ela abre.'; }); }
// Cofre: chegar até ele com a câmera da sala varrendo, e ler o desgaste do teclado.
function c3Cofre(){ S.c3.cofre=1; if(S.safeOpen){ say([{t:'Encostado, do jeito que eu deixei. Volto à noite pra ler com calma.',th:1}]); return; }
  safePad(()=>say([{t:'Dentro, uma pasta preta com elástico: Projeto Eclipse.',th:1},{t:'Aqui não dá pra ler. A câmera do canto, a limpeza. Encosto a porta sem trancar e volto à noite.',th:1}],c3Check)); }
function endCap3(){ const c=S.c3; const N={o:{x:90,y:215,t:'Ala dos fundos',on:1},
    ga:{x:290,y:120,t:'Recuperou o rosto',on:c.d7===0},gb:{x:290,y:310,t:'Copiou a gravação',on:c.d7===1},
    ea:{x:490,y:120,t:'A Elisa confiou',on:c.elisa===1},eb:{x:490,y:310,t:'A Elisa se fechou',on:c.elisa===2},
    ba:{x:690,y:80,t:'Verdade ao Bruno',on:c.d8===0},bb:{x:690,y:215,t:'Mentiu ao Bruno',on:c.d8===1},bc:{x:690,y:350,t:'Saiu calado',on:c.d8===2},
    aa:{x:890,y:150,t:'Ouviu o áudio',on:!!c.p4},ab:{x:890,y:290,t:'Guardou o SSD',on:c.d9===1},
    f:{x:290,y:440,t:'Passou sem ser visto',on:c.elisa===1&&!c.seen},p:{x:490,y:440,t:'A proposta',on:!!c.prop2}};
  const G=c.d7===1?'gb':'ga', Ee=c.elisa===1?'ea':'eb', B=c.d8===0?'ba':c.d8===1?'bb':c.d8===2?'bc':null, Au=c.p4?'aa':c.d9===1?'ab':null;
  const E=[['o','ga',G==='ga'],['o','gb',G==='gb']]; ['ga','gb'].forEach(a=>['ea','eb'].forEach(b=>E.push([a,b,a===G&&b===Ee])));
  ['ba','bb','bc'].forEach(b=>E.push(['ea',b,Ee==='ea'&&B===b])); ['ba','bb','bc','eb'].forEach(a=>['aa','ab'].forEach(b=>E.push([a,b,(a===B||(a==='eb'&&Ee==='eb'))&&b===Au]))); E.push(['o','f',c.elisa===1&&!c.seen],['f','p',!!c.prop2]);
  chapMap(3,'O desaparecimento',N,E,Au||B||Ee,c.p3?'Suas ações te trouxeram até aqui. A noite vai ser longa.':'Suas ações te trouxeram até aqui. Algumas provas ficaram pra trás.'); }
