/* ================= capítulo 4 · O acordo ================= */
const FACES={Caio:'f_lucas',Lara:'f_luanna',Bianca:'f_beatriz',Nina:'f_julia',Victor:'f_gustavo',Elisa:'f_raissa',Ricardo:'f_danilo',Bruno:'f_ivan'};
function startCap4(resume,d){ S.cap=4; S.used={}; S.nexting=false; S.c4=S.c4||{}; const s=enterScene('c3',buildC3); mood(.25,.22,.12,0x8090ff); S.obj=6; openDoor('c3','victor'); if(S.c3&&S.c3.tiOpen)openDoor('c3','ti');
  s.cams.forEach(c=>c.cone.material.opacity=0); if(S.c3)S.c3.stealth=0;
  biaP.g.visible=!!S.c4.bianca&&S.c4.d10===undefined; if(biaP.g.visible){ biaP.g.position.set(-4.9,0,-.6); }
  npcHS('bianca',biaP,'falar com a Bianca',c4Bianca,0,.9); HS.bianca.dot='#e8a43a'; HS.bianca.fresh=()=>S.c4.d10===undefined;
  addHS('quadro',{at:V(-5.4,-4.9),spot:V(-5.4,-3.4),r:1.4,y:2.5,label:'olhar o quadro de pistas',on:()=>true,act:c4Quadro},[2.4,1.3,.3,1.6,-5.4,-4.9]);
  addHS('cofre',{at:V(-7.45,-2.2),spot:V(-6.6,-2.2),r:1.1,y:1.1,label:'tentar abrir o cofre',on:()=>!S.c4.open,act:c4Cofre},[.8,.9,.7,.45,-7.45,-2.2]);
  addHS('pasta',{at:V(-6.2,-3.7),spot:V(-6.2,-2.6),r:1.1,y:1.3,label:'abrir a pasta do Eclipse',on:()=>!!S.c4.open&&!S.c4.read,act:c4Eclipse},[1.8,.4,.9,.9,-6.2,-3.7]);
  resetColl('c3'); $('chap').textContent='Capítulo 4 · O acordo';
  if(resume){ resumeCommon(); if(d&&d.done){ endCap4(); return; } say([{t:'Você volta de onde parou. O escritório dorme.',th:1}]); return; }
  caio.g.position.set(-4.9,0,-.4); caio.g.rotation.y=Math.PI; SNAP4={INV:INV.slice(),integ:S.integ,safeTries:S.safeTries||0,safeOpen:S.safeOpen||0}; saveGame({done:false});
  chapterIntro(4,'O acordo',['*Noite, 9º andar.* O andar dos founders quase vazio, iluminado pelo neon do letreiro e pelos monitores.','Na sala do Victor, um quadro de cortiça. *Oito rostos.* E um cofre que não abre com pressa.'],
    ()=>say([{t:'Seis pessoas na reunião. Dois sócios que aparecem sempre na hora errada. E uma pergunta: quem autorizou?',th:1}])); }
OBJ[6]={get t(){ const c=S.c4||{}; if(!c.quadro)return 'Olhar o quadro de pistas'; if(!c.open)return 'Abrir o cofre do Victor'; if(!c.read)return 'Ler o Projeto Eclipse'; if(c.d10===undefined)return 'Esperar'; if(c.d11===undefined)return 'Voltar ao quadro e apontar o culpado'; return ''; },
  p:()=>{ const c=S.c4||{}; if(!c.quadro)return HS.quadro.at; if(!c.open)return HS.cofre.at; if(!c.read)return HS.pasta.at; if(c.d10===undefined&&biaP.g.visible)return biaP.g.position; return HS.quadro.at; }};
HINTS[6]='O cofre pede quatro dígitos e só aceita três erros. As teclas gastas mostram quais números ele usa. A data da última reunião aparece em várias pistas do seu inventário.';
function boardHTML(pin){ const found=INV.map(k=>ITEMS[k]&&ITEMS[k].n).filter(Boolean);
  return `<div class="bd"><h3>${pin?'Em quem você aponta?':'Quadro de pistas'}</h3><p class="bdq">${pin?'Escolha em quem fixar o alfinete principal.':'Seis pessoas na reunião. Dois sócios. Uma pergunta: quem autorizou?'}</p><div class="faces">${Object.keys(FACES).map(n=>{ const can=pin&&['Bianca','Bruno','Elisa','Caio'].includes(n); return `<button class="face${can?' can':''}" data-n="${n}" ${pin&&!can?'disabled':''}><img src="art/${FACES[n]}.jpg" alt=""><span>${n}</span></button>`; }).join('')}</div><div class="ev">${found.map(t=>`<span>${t}</span>`).join('')}</div></div>`; }
function c4Quadro(){ const pin=S.c4.d10!==undefined&&S.c4.d11===undefined; S.c4.quadro=1;
  panel(boardHTML(pin),()=>{ if(!pin&&!S.c4.qsaid){ S.c4.qsaid=1; say([{t:'Linhas vermelhas pra todo lado. Ainda falta uma peça. Ela tá naquele cofre.',th:1}]); } });
  if(pin)$('ovlB').querySelectorAll('.face.can').forEach(b=>b.onclick=()=>{ click(); const n=b.dataset.n; $('ovl')._close(); c4Accuse(n); }); }
function c4Accuse(n){ S.c4.d11=n; tone(196,0,.6,'triangle',.12); tone(147,.1,.8,'triangle',.1);
  if(n==='Bianca')say([{t:'A procuração, o cartão sem endereço, a DM pra Nina, o blazer na câmera. Tudo leva a ela.',th:1},{t:'A última página do Eclipse se solta do fundo da pasta: "8º andar, lounge. Três da manhã. Onde a música começou."',th:1}],c4End);
  else { integ(-1); say([{t:'Não fecha. Tem peça sobrando.',th:1},{t:'Duas da manhã. O celular vibra.',th:1,fx:()=>{tone(220,0,.12,'square',.05);tone(220,.18,.12,'square',.05);}},{n:'Número desconhecido',t:'Lounge do 8º. Três da manhã. Onde a música começou.'}],c4End); } }
let SNAP4=null;
function c4Retry(){ if(SNAP4){ INV.length=0; SNAP4.INV.forEach(k=>INV.push(k)); S.integ=SNAP4.integ; S.safeOpen=SNAP4.safeOpen; } S.safeTries=0; S.c4={}; S.used={}; biaP.g.visible=false; mood(.25,.22,.12,0x8090ff);
  caio.g.position.set(-4.9,0,-.4); caio.g.rotation.y=Math.PI; ['mm','chap','invB'].forEach(i=>$(i).classList.remove('hide')); S.state='play'; S.busy=false; saveGame({done:false});
  say([{t:'Duas da manhã de novo. O cofre, a pasta, o quadro. Desta vez, com mais cuidado.',th:1}]); }
function c4End(){ say([{n:'Número desconhecido',t:'Você já tem todas as peças. A pergunta agora é: o que vai fazer com elas?'}],endCap4); }
// Teclado do cofre, o mesmo no capítulo 3 e no 4. Três tentativas: errou as três, o cofre trava e o capítulo recomeça.
function safePad(onOpen){ let code=''; S.safeTries=S.safeTries||0; const worn=new Set(['0','1','3','4']);
  const left=()=>3-S.safeTries, dots=()=>'<span class="sd">'+[0,1,2].map(i=>'<i class="'+(i<left()?'on':'')+'"></i>').join('')+'</span>';
  const draw=()=>{ $('kpD').textContent=(code+'____').slice(0,4).split('').join(' '); $('kpT').innerHTML=dots()+' '+(left()===1?'Última tentativa':left()+' tentativas'); };
  panel(`<div class="kp"><h3>Cofre do Victor</h3><p class="bdq warn">Quatro dígitos. Você tem três tentativas. Errou as três, o cofre trava, o alarme dispara e o capítulo recomeça do zero.</p><div id="kpT" class="kpt"></div><div id="kpD" class="kpd">_ _ _ _</div><div class="keys">${[1,2,3,4,5,6,7,8,9,'⌫',0,'OK'].map(k=>`<button data-k="${k}" class="${worn.has(String(k))?'worn':''}">${k}</button>`).join('')}</div><p id="kpM" class="kpm">Olhando de perto, algumas teclas estão mais gastas que as outras.</p></div>`);
  draw(); $('ovlB').querySelectorAll('.keys button').forEach(b=>b.onclick=()=>{ const k=b.dataset.k; tone(1000+Math.random()*200,0,.05,'square',.04);
    if(k==='⌫'){ code=code.slice(0,-1); draw(); return; }
    if(k==='OK'){ if(code.length<4){ $('kpM').textContent='Faltam dígitos.'; return; }
      if(code==='1403'){ $('kpM').textContent='Clique. A porta do cofre cede.'; tone(523,0,.15,'sine',.1); tone(784,.12,.3,'sine',.1); if(S.safeTries===0)achievement('Quebra-códigos'); S.safeOpen=1; setTimeout(()=>{ $('ovl')._close(); onOpen(); },900); return; }
      S.safeTries++; code=''; draw(); tone(150,0,.35,'triangle',.08+.03*S.safeTries);
      if(S.safeTries>=3){ $('kpM').textContent='Errado de novo. Um bipe longo. O cofre travou.'; setTimeout(()=>{ $('ovl')._close(); alarmOn&&alarmOn(); say([{t:'A luz do teclado fica vermelha. Um alarme começa a tocar no andar inteiro.',th:1}],()=>{ alarmOff&&alarmOff(); fail('Três códigos errados. O cofre travou e o alarme chamou a segurança.','chapter'); }); },900); return; }
      $('kpM').textContent=S.safeTries===1?'Errado. A luz pisca vermelho. Restam duas tentativas.':'Errado. Só resta uma tentativa. Melhor ter certeza.'; return; }
    if(code.length<4){ code+=k; draw(); } }); }
function c4Cofre(){ if(S.safeOpen){ S.c4.open=1; say([{t:'O cofre que eu deixei só encostado. Abre sem precisar de código.',th:1},{t:'Dentro, uma pasta preta com elástico. Projeto Eclipse.',th:1}]); return; }
  safePad(()=>{ S.c4.open=1; say([{t:'Dentro, uma pasta preta com elástico. Projeto Eclipse.',th:1}]); }); }
function c4Eclipse(){ S.c4.read=1; const c3=S.c3||{};
  const L=[{t:'"Projeto Eclipse. Dossiê montado por V. Salles."',th:1},{t:'Página 1. A transferência de R$ 8,7 milhões foi dividida em três autorizações: a exceção operacional do Victor, o acordo de parceria do Caio e uma credencial interna usada às 3h12.',th:1},{t:'Página 2. Quatro empresas intermediárias. A Vértice está no centro de todas.',th:1}];
  say(L,()=>pickup('eclipse',()=>say([{t:'Página 3. Uma procuração da Vértice Participações.',th:1}],()=>pickup('procuracao',()=>{ S.c4.proc=1;
    const R=[{t:'B. Ferraz. 02/02/2026. Dez dias antes de eu assinar o acordo.',th:1},{t:'Página 4. Uma mensagem do canal do comercial, com o usuário da Elisa: "apaguem tudo antes de segunda".',th:1},{t:c3.p3?'A Elisa? Não. O servidor mostrou que alguém usou o usuário dela. Alguém quer que eu pense que foi ela.':'A Elisa? Não pode ser. Ou pode?',th:1},{t:'Página 5. A Lara pesquisando a Vértice às 23h47 de sexta. Do lado, à mão: "por que ela?"',th:1},{t:'Até o Victor desconfiou da Lara. Mas foi ela quem viu primeiro.',th:1}];
    if(c3.d7===1)R.push({t:'A gravação que eu copiei. Câmera 03, 21h46. Blazer caramelo, cabelo curto, a bolsa da Bianca no ombro.',th:1});
    const tail=()=>c4Call();
    if(S.ssd&&!c3.p4){ R.push({t:'No fundo da pasta, um post-it: "ramal 214". A senha do áudio.',th:1}); say(R,()=>victorAudio(()=>{ S.c4.p4=1; tail(); })); }
    else say(R,tail); })))); }
function c4Call(){ const c3=S.c3||{}, c2=S.c2||{}; tone(659,0,.25,'sine',.08); tone(659,.5,.25,'sine',.08);
  const L=[{t:'O celular toca. Na tela: Ricardo Hayashi.',th:1},{n:'Ricardo',t:'Caio. São dez da noite e eu ainda não tenho um nome.'},{n:'Caio',t:'Eu tô perto.'},{n:'Ricardo',t:'Perto não serve pro conselho. Amanhã às 9h eu encerro isso, com ou sem você. Escolhe bem do lado de quem você está.'}];
  if(c2.d4===2||c3.d8===1)L.push({n:'Ricardo',t:'E Caio, o Bruno me contou da sala de TI. Não me faz perder a paciência.'});
  L.push({t:'Ele desliga.',th:1});
  say(L,()=>setTimeout(c4BiancaArrives,900)); }
function c4BiancaArrives(){ S.c4.bianca=1; biaP.g.visible=true; biaP.g.position.set(-1,0,4.6); tension=true; tone(330,0,.2,'sine',.05); tone(330,.6,.2,'sine',.05);
  walkTo(biaP,-4.9,-.6,2200,()=>{ biaP.g.rotation.y=Math.PI; resetColl('c3'); });
  say([{t:'Passos no escritório vazio.',th:1}],()=>{ S.busy=true; setTimeout(()=>{ S.busy=false; c4Bianca(); },1600); }); }
function c4Bianca(){ if(S.c4.d10!==undefined){ say([{n:'Bianca',t:'Boa noite, Caio.'}]); return; }
  say([{t:'A Bianca, de blazer caramelo, encosta na porta.',th:1},{n:'Bianca',t:'Ainda aqui? (ela vê a pasta) Isso é o que eu acho que é?'},{n:'Bianca',t:'Deixa eu ver. Eu conheço esses contratos. Juntos a gente resolve isso antes das nove.'}],()=>
  decide('Mostrar o Eclipse à Bianca?',[{t:'Mostrar a pasta'},{t:'Recusar: "Isso fica comigo."'}],i=>{ S.c4.d10=i;
    const leave=()=>{ walkTo(biaP,-1,4.6,2200,()=>{ biaP.g.visible=false; resetColl('c3'); }); say([{t:'Agora o quadro. Em quem eu aponto?',th:1}]); };
    if(i===0){ S.c4.proc=0; const k=INV.indexOf('procuracao'); if(k>=0)INV.splice(k,1); integ(-1); say([{t:'Ela folheia rápido demais. Para na página 3.',th:1},{n:'Bianca',t:'Tá tudo aí. Boa noite, Caio.'},{t:'Quando confiro a pasta, a procuração não está mais lá.',th:1,fx:()=>tone(98,0,1.4,'sine',.18)}],leave); }
    else { integ(1); say([{n:'Bianca',t:'(o sorriso some por um segundo) Como quiser.'},{n:'Bianca',t:'Só não esquece quem te ajudou a assinar aquele acordo.'}],leave); } })); }
function endCap4(){ const c=S.c4; const acc=c.d11;
  const N={o:{x:90,y:215,t:'Sala do Victor',on:1},q:{x:290,y:120,t:'Quebra-códigos',on:c.tries===0},q2:{x:290,y:310,t:'Abriu o cofre',on:c.tries>0},
    ma:{x:490,y:120,t:'Recusou a Bianca',on:c.d10===1},mb:{x:490,y:310,t:'Mostrou a pasta',on:c.d10===0},
    ab:{x:690,y:60,t:'Apontou a Bianca',on:acc==='Bianca'},ar:{x:690,y:165,t:'Apontou o Bruno',on:acc==='Bruno'},ae:{x:690,y:270,t:'Apontou a Elisa',on:acc==='Elisa'},ac:{x:690,y:375,t:'Apontou a si mesmo',on:acc==='Caio'},
    s:{x:890,y:215,t:'Lounge do 8º',on:1}};
  const Q=c.tries===0?'q':'q2', Mm=c.d10===1?'ma':'mb', Ak={Bianca:'ab',Bruno:'ar',Elisa:'ae',Caio:'ac'}[acc]||'ab';
  const E=[['o','q',Q==='q'],['o','q2',Q==='q2']]; ['q','q2'].forEach(a=>['ma','mb'].forEach(b=>E.push([a,b,a===Q&&b===Mm]))); ['ma','mb'].forEach(a=>['ab','ar','ae','ac'].forEach(b=>E.push([a,b,a===Mm&&b===Ak]))); ['ab','ar','ae','ac'].forEach(a=>E.push([a,'s',a===Ak]));
  chapMap(4,'O acordo',N,E,'s',provas().P1?'Suas ações te trouxeram até aqui. A procuração está com você.':'Suas ações te trouxeram até aqui. Falta uma peça que talvez não volte.'); }
