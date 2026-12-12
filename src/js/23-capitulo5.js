/* ================= capítulo 5 · A última decisão ================= */
function buildC5(P,s){ shell(P,0x26282c);
  // seis salas ao longo da parede do fundo, 701 a 706
  s.rooms=[]; for(let i=0;i<6;i++){ const x0=-8+i*2.65, x1=x0+2.65, cx=(x0+x1)/2, n=701+i; s.rooms.push({n,cx});
    if(i>0){ box(.12,2.4,2.4,M(0x3a3d42),x0,1.2,-3.8,P); solid(x0,-3.8,.15,2.4); }
    box(.85,1.1,.1,M(0x3a3d42),x0+.43,.55,-2.6,P); box(.85,1.1,.1,M(0x3a3d42),x1-.43,.55,-2.6,P); box(2.65,1.3,.04,new THREE.MeshStandardMaterial({color:0x9fb7c0,transparent:true,opacity:.18}),cx,1.75,-2.6,P); solid(x0+.43,-2.6,.86,.15); solid(x1-.43,-2.6,.86,.15);
    const door=box(.95,2.2,.06,M(0x4a4e55),cx,1.1,-2.58,P); solid(cx,-2.6,.95,.15,'porta'+n); s.doors['p'+n]={mesh:door,lock:box(.01,.01,.01,new THREE.MeshBasicMaterial({color:0}),cx,0,-2.6,P),c:colliders[colliders.length-1],x:cx,w:.95,open:false};
    box(.36,.14,.02,M(0xdcd6c8),cx+.75,1.7,-2.54,P);
    if(n===704){ box(1.6,.06,.8,M(0x3a2a22),cx,.76,-4.2,P); solid(cx,-4.2,1.7,.9,'mesa704'); box(.6,.4,.04,M(0x111111),cx,1.02,-4.5,P); s.scr=box(.56,.36,.02,M(0x0a0c10,0x00b7ac,.6),cx,1.02,-4.47,P); s.scr.material=s.scr.material.clone(); box(.5,.12,.35,M(0x8a5a2a),cx-.3,.85,-4.05,P); const l=new THREE.PointLight(0x00b7ac,6,0,1); l.position.set(cx,1.6,-4); P.add(l); s.l704=l; }
    else { box(1.6,.8,.8,new THREE.MeshStandardMaterial({color:0xcfd6da,transparent:true,opacity:.55}),cx,.4,-4.2,P); } }
  // mesas cobertas de plástico e cadeiras empilhadas
  for(const [x,z] of [[-5.5,.4],[-2,.4],[1.5,.4],[5,.4],[-5.5,2.9],[1.5,2.9]]){ box(1.8,.82,.9,new THREE.MeshStandardMaterial({color:0xdfe6ea,transparent:true,opacity:.5,roughness:.3}),x,.41,z,P); solid(x,z,1.9,1); }
  for(const [x,z] of [[-2,3],[5,3.1]]){ for(let k=0;k<5;k++)box(.5,.08,.5,M(0x1d1f24),x,.45+k*.16,z,P); solid(x,z,.6,.6); }
  // escada de emergência e placa de saída
  box(1.2,2.2,.06,M(0x2e3d33),-7,1.1,4.95,P); box(.5,.18,.04,new THREE.MeshBasicMaterial({color:0x2aff7a}),-7,2.4,4.9,P); const g=new THREE.PointLight(0x2aff7a,5,0,1); g.position.set(-7,2.2,4.4); P.add(g);
  box(.06,1.8,3,M(0x0a1220,0x1a2a40,.4),7.95,1.6,1.5,P); // janela com a cidade
}
function startCap5(resume,d){ S.cap=5; S.used={}; S.nexting=false; S.c5=S.c5||{}; const s=enterScene('c5',buildC5); mood(.2,.14,.06,0x6070a0); S.obj=7;
  if(!FLASH){ FLASH=new THREE.SpotLight(0xfff0d8,70,10,.6,.5,1); scene.add(FLASH); scene.add(FLASH.target); }
  biaP.g.visible=!!S.c5.bianca; if(S.c5.open)openDoor('c5','p704');
  npcHS('bianca',biaP,'falar com a Bianca',()=>{},0,.9,()=>false);
  s.rooms.forEach(r=>addHS('d'+r.n,{at:V(r.cx,-2.6),spot:V(r.cx,-1.8),r:1,y:2.3,label:r.n===704&&S.c5.open?'entrar na 704':'olhar a porta '+r.n,on:()=>!(r.n===704&&S.c5.open),glint:false,act:()=>c5Door(r.n)},[1,2.2,.3,1.1,r.cx,-2.6]));
  addHS('pasta',{at:V(s.rooms[3].cx-.3,-4.05),spot:V(s.rooms[3].cx,-3.1),r:1.2,y:1.3,label:'abrir a pasta sanfonada',on:()=>!!S.c5.open&&!S.c5.video,act:c5Pasta},[.6,.4,.5,.9,s.rooms[3].cx-.3,-4.05]);
  resetColl('c5'); $('chap').textContent='Capítulo 5 · A última decisão';
  if(resume){ resumeCommon(); say([{t:'Você volta de onde parou. Só a chuva e a luz verde da saída.',th:1}]); return; }
  caio.g.position.set(-7,0,4.1); caio.g.rotation.y=Math.PI*.75; saveGame({done:false});
  chapterIntro(5,'A última decisão',['*Madrugada.* A escada de emergência desce ao 7º andar, desocupado há meses.','Só a luz verde da saída e a chuva na janela. *Sala 704.* Alguém deixou a luz acesa.'],
    ()=>cut('cut_andar7',[{t:'Mesas cobertas de plástico. Cadeiras empilhadas. Ninguém trabalha aqui há meses...',th:1},{t:'Mas tem um monitor ligado. Em alguma dessas salas.',th:1}])); }
OBJ[7]={get t(){ const c=S.c5||{}; if(!c.open)return 'Encontrar a sala 704 no escuro'; if(!c.video)return 'Ler a pasta dos seis ('+Object.keys(c.tabs||{}).length+'/6)'; return ''; },
  p:()=>{ const s=SC.c5, c=S.c5||{}; if(!c.open)return c.hint?V(s.rooms[3].cx,-2.6):caio.g.position; return HS.pasta.at; }};
HINTS[7]='Ande com a lanterna perto das portas pra ler os números. A 704 é a quarta a partir da escada.';
function c5Door(n){ const c=S.c5; c.tried=c.tried||{}; c.tried[n]=1;
  if(n!==704){ const txt={701:'701. Trancada. Etiqueta: "arquivo morto".',702:'702. Trancada. Pelo vidro, só cadeiras empilhadas.',703:'703. Trancada. Alguém arrancou a placa e escreveu o número à caneta.',705:'705. Trancada. Cheiro de tinta velha.',706:'706. Trancada. Uma poça de água embaixo da porta.'}[n];
    say([{t:txt,th:1,fx:()=>tone(140,0,.15,'square',.06)}],()=>{ if(Object.keys(c.tried).length>=3&&!c.hint){ c.hint=1; say([{t:'A luz do monitor vaza por baixo de uma das portas. Mais pro meio.',th:1}]); } }); return; }
  if(!c.open){ c.open=1; openDoor('c5','p704'); HS.d704.label='entrar na 704'; say([{t:'704. A porta está destrancada. Lá dentro, uma mesa, uma cadeira, um monitor aceso.',th:1,fx:clue},{t:'Sobre a mesa, uma pasta sanfonada com seis abas coloridas.',th:1}]); } }
const TABS={Caio:'Assinou sem ler. Confia rápido demais. Mas foi o único que eu sabia que iria até o fim.',Lara:'Viu primeiro. Teve medo de falar. Medo não é culpa.',Bianca:'Procuração da Vértice. E-mail para a Nina. Câmera 03. Ela não fez sozinha, mas foi ela quem começou.',Nina:'Apagou o que mandaram apagar. Guardou o print. Faria de novo, por instinto.',Victor:'Aprovei uma exceção sem perguntar quem pediu. Esse é o meu erro.',Elisa:'Guardou os originais. Não contou a ninguém. Fez certo, do jeito errado.'};
function c5Pasta(){ const c=S.c5; c.tabs=c.tabs||{};
  const html=()=>`<div class="tabs6"><img src="art/re_pasta6.jpg" alt="" style="width:100%;max-height:240px;object-fit:cover;border-radius:8px;margin-bottom:10px"><h3>A pasta dos seis</h3><div class="tb">${Object.keys(TABS).map(n=>`<button data-n="${n}" class="${c.tabs[n]?'rd':''}">${n}</button>`).join('')}</div><p id="tabT" class="tabt">Cada aba tem um nome. Escolha uma.</p></div>`;
  panel(html(),()=>{ if(Object.keys(c.tabs).length>=6&&!c.video)c5Video(); else if(Object.keys(c.tabs).length<6)say([{t:'Ainda tem aba fechada. O Victor não escreveu isso à toa.',th:1}]); });
  const bind=()=>$('ovlB').querySelectorAll('.tb button').forEach(b=>b.onclick=()=>{ click(); const n=b.dataset.n; c.tabs[n]=1; b.classList.add('rd'); const t=$('tabT'); t.textContent=''; let i=0; const full='"'+TABS[n]+'"'; clearInterval(t._i); t._i=setInterval(()=>{ t.textContent=full.slice(0,++i); if(i%2)key(); if(i>=full.length)clearInterval(t._i); },22); });
  bind(); }
function c5Video(){ S.c5.video=1; const s=SC.c5; s.scr.material.emissiveIntensity=1.4;
  cut('cut_victor',[{t:'O monitor liga sozinho.',th:1,fx:()=>{ noise(.5,.12,1200); if(mus)mus.gain.setTargetAtTime(.05,A.currentTime,.5); }},{n:'Victor (vídeo)',t:'Caio. Se você chegou aqui, você já sabe mais do que deveria.'},{n:'Victor (vídeo)',t:'Eu descobri o acordo na quinta. Na sexta, na reunião, entendi que não dava pra confiar em ninguém daquela sala. Nem em mim.'},{n:'Victor (vídeo)',t:'Sumi pra proteger o Eclipse e pra ver quem ia correr atrás dele. Fui eu que mandei as mensagens. Desculpa ter te usado.'},{n:'Victor (vídeo)',t:'O que fazer com as provas agora é com você. Eu já escolhi errado uma vez.'},{t:'O vídeo corta antes de ele terminar a frase.',th:1,fx:()=>{ noise(.3,.2,1500); if(mus)mus.gain.setTargetAtTime(.26,A.currentTime,1); }}],c5Bianca); }
function c5Bianca(){ const P=provas();
  if(!P.P1){ say([{t:'A Bianca não aparece. Só o barulho da chuva.',th:1}],()=>c5Decision(P)); return; }
  S.c5.bianca=1; biaP.g.visible=true; biaP.g.position.set(-7,0,4.2); walkTo(biaP,SC.c5.rooms[3].cx-.6,-1.3,3000,()=>{ biaP.g.rotation.y=Math.PI; });
  say([{t:'A porta da escada bate.',th:1,fx:()=>tone(80,0,.5,'square',.15)},{t:'A Bianca entra, molhada de chuva.',th:1},{n:'Bianca',t:'Eu sabia que você ia vir. Você é igual a ele. Teimoso.'},{n:'Bianca',t:'Escuta antes de fazer besteira. Ninguém perdeu nada que vá fazer falta. A empresa tem seguro, o investidor tem dinheiro.'},{n:'Bianca',t:'E você assinou o acordo, Caio. Se eu caio, você cai junto.'}],()=>c5Decision(P)); }
function c5Decision(P){ const opts=[{t:'Entregar tudo às autoridades'},{t:'Guardar as provas e encerrar o caso'}]; if(P.P1)opts.push({t:'Ouvir a proposta da Bianca'});
  decide('O que fazer com as provas?',opts,i=>{ S.c5.d12=i;
    if(i===0){ integ(2); say([{t:'Chega de acordo.',th:1}],()=>ending(P.n>=3?'verdade':'continua')); }
    else if(i===1){ integ(-1); say([{t:'Ninguém precisa saber. Nem eu.',th:1}],()=>ending('continua')); }
    else say([{n:'Bianca',t:'Trinta por cento. Ninguém investiga uma transferência que ninguém denuncia. Amanhã às nove você diz ao Ricardo que foi um erro de sistema. O resto eu resolvo.'},{n:'Bianca',t:'E daqui pra frente, quando a gente precisar de uma assinatura, é a sua.'}],()=>
      decide('A proposta',[{t:'Aceitar'},{t:'Recusar: "Eu não sou você."'}],j=>{ S.c5.d13=j;
        if(j===0){ integ(-3); say([{n:'Bianca',t:'Bem-vindo ao acordo.'}],()=>ending('cumplice')); }
        else { integ(1); walkTo(biaP,-7,4.2,2600,()=>{ biaP.g.visible=false; }); say([{n:'Bianca',t:'(ela recua até a escada) Você vai se arrepender disso.'}],()=>ending(P.n>=3?'verdade':'continua')); } })); }); }
