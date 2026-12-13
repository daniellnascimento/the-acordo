/* ================= capítulo 5 · A última decisão ================= */
// Madrugada, de volta ao 8º andar: o lounge onde tudo começou. O Victor escondeu a pasta dos seis no banco do piano.
function buildC5(P,s){
  LOUNGE_COLL.forEach(c=>colliders.push(c));
  // TV do lounge, na parede do fundo entre o piano e o elevador
  box(1.7,1,.08,M(0x0d0e11),1.9,1.75,-4.92,P); s.scr=box(1.6,.9,.02,M(0x05070a,0x00b7ac,.05),1.9,1.75,-4.87,P); s.scr.material=s.scr.material.clone();
  // banco do piano com cadeado de três números
  s.lock=box(.12,.14,.06,M(0xc9a03a,0x302000,.4),-3,.5,-3.62,P); }
function startCap5(resume,d){ S.cap=5; S.used={}; S.nexting=false; S.c5=S.c5||{}; const s=enterScene('c5',buildC5); showLounge(); mood(.2,.14,.06,0x6070a0); S.obj=7;
  if(!FLASH){ FLASH=new THREE.SpotLight(0xfff0d8,70,10,.6,.5,1); scene.add(FLASH); scene.add(FLASH.target); }
  biaP.g.visible=!!S.c5.bianca&&S.c5.d12===undefined; if(biaP.g.visible)biaP.g.position.set(.8,0,-2.4);
  if(S.c5.video)s.scr.material.emissiveIntensity=1.2;
  npcHS('bianca',biaP,'falar com a Bianca',()=>c5Confronto(),0,.9,()=>biaP.g.visible&&!!S.c5.bianca&&S.c5.conf===undefined);
  addHS('quadro5',{at:V(-7.9,0),spot:V(-7,0),r:1.3,y:2.7,label:'olhar o quadro de avisos',on:()=>!S.c5.quadro,act:c5Quadro},[.6,2,5.6,1.6,-7.9,0]);
  addHS('banco',{at:V(-3,-3.62),spot:V(-3,-2.8),r:1.2,y:1,label:'olhar o banco do piano',on:()=>!S.c5.open,act:c5Banco},[1.4,1,.7,.5,-3,-3.62]);
  addHS('pasta',{at:V(-3,-3.62),spot:V(-3,-2.8),r:1.2,y:1,label:'abrir a pasta sanfonada',on:()=>!!S.c5.open&&!S.c5.video,act:c5Pasta},[1.4,1,.7,.5,-3,-3.62]);
  resetColl('c5'); $('chap').textContent='Capítulo 5 · A última decisão';
  if(resume){ resumeCommon(); say([{t:'Você volta de onde parou. O lounge no escuro, só a luz da cidade.',th:1}]); return; }
  caio.g.position.set(6,0,-3.7); caio.g.rotation.y=Math.PI*.9; saveGame({done:false});
  chapterIntro(5,'A última decisão',['*Três da manhã.* O elevador abre no 8º andar. O lounge onde tudo começou.','O piano do Bruno no escuro. *A música de sempre.* Foi aqui que o Victor deixou a primeira pista. E é aqui que ele deixou a última.'],
    ()=>cut('piano_lado',[{t:'O mesmo sofá, as mesmas almofadas. De noite, tudo parece outra sala.',th:1},{t:'O Victor sempre voltava pro piano. Se ele guardou alguma coisa, foi perto dele.',th:1}])); }
OBJ[7]={get t(){ const c=S.c5||{}; if(!c.open)return 'Descobrir o que o Victor deixou no lounge'; if(!c.video)return 'Ler a pasta dos seis ('+Object.keys(c.tabs||{}).length+'/6)'; if(c.bianca&&c.conf===undefined)return 'Confrontar a Bianca'; return ''; },
  p:()=>{ const c=S.c5||{}; if(!c.open)return HS.banco.at; if(!c.video)return HS.pasta.at; if(c.bianca&&biaP.g.visible)return biaP.g.position; return caio.g.position; }};
HINTS[7]='O banco do piano tem um cadeado de três números. Pense no horário em que o Victor passou o crachá pela última vez, e no número escrito a lápis na partitura.';
function c5Quadro(){ S.c5.quadro=1; say([{t:'No quadro de avisos, uma partitura nova presa com tachinha. Letra de quem escreve música.',th:1},{t:'"Não assina sem falar comigo." A mesma letra do bilhete assinado por B.',th:1},{t:'Eu achei que o B. era da Bianca. Não era. Quem tentou parar o Victor foi o Bruno.',th:1,fx:()=>tone(330,0,.6,'sine',.06)}]); }
function c5Banco(){ const c=S.c5; c.tries=c.tries||0; const v=[0,0,0];
  const draw=()=>{ $('cdW').innerHTML=v.map((n,i)=>`<div class="wh"><button data-i="${i}" data-d="1">▲</button><b>${n}</b><button data-i="${i}" data-d="-1">▼</button></div>`).join(''); $('cdW').querySelectorAll('button').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; v[i]=(v[i]+ +b.dataset.d+10)%10; tone(1500,0,.03,'square',.03); draw(); }); };
  panel(`<div class="cd"><h3>Banco do piano</h3><p class="bdq">O assento do banco abre como uma tampa, mas está preso com um cadeado de três números. Gravado no metal, bem pequeno: "a hora em que eu saí".</p><div id="cdW" class="whs"></div><p class="kpm" id="cdM">${c.tries?'Ainda não.':'Três números.'}</p><button id="cdGo" class="pri">Abrir</button></div>`);
  draw(); $('cdGo').onclick=()=>{ if(v.join('')==='214'){ c.open=1; tone(523,0,.12,'sine',.08); tone(784,.1,.2,'sine',.08); $('cdM').textContent='Clique.'; SC.c5.lock.visible=false;
      setTimeout(()=>{ $('ovl')._close(); say([{t:'Duas e catorze. A última vez que o crachá dele passou na catraca. E o número na partitura.',th:1},{t:'Dentro do banco, embaixo das partituras velhas: uma pasta sanfonada com seis abas coloridas.',th:1}]); },700); }
    else { c.tries++; tone(196,0,.25,'triangle',.08); $('cdM').textContent=c.tries>=2?'Não abre. A hora em que ele saiu... o crachá dele dizia a hora.':'Não abre.'; } }; }
function c5Confronto(){ const c=S.c5; if(c.conf!==undefined)return;
  const opts=INV.filter(k=>ITEMS[k]).map(k=>({t:ITEMS[k].n,k}));
  say([{n:'Bianca',t:'Você não tem nada, Caio. Tem papel, tem palpite e tem um áudio que se apagou.'},{t:'Ela está esperando eu piscar. Eu preciso mostrar uma coisa que ela não consiga explicar.',th:1}],()=>
    decide('O que mostrar pra Bianca?',opts.slice(0,6),i=>{ const k=opts[i].k; const forte=['procuracao','gravacao','servidor','eclipse'].includes(k); c.conf=k;
      if(forte){ integ(1); const fala={procuracao:'A procuração da Vértice. Assinada por B. Ferraz, em fevereiro.',gravacao:'A câmera 03. Sexta, 21h46. A manga do seu blazer.',servidor:'Os registros originais. Às 3h08 o acesso veio da rede da Vértice.',eclipse:'O dossiê do Victor. Três autorizações. A terceira credencial é sua.'}[k];
        say([{t:fala,th:1},{t:'Pela primeira vez ela não tem uma resposta pronta. Ela olha pro elevador.',th:1},{n:'Bianca',t:'Então você vai fazer o quê? Me entregar e se entregar junto?'}],()=>c5Decision(provas())); }
      else { integ(-1); say([{n:'Bianca',t:'(ela ri) Isso? Isso não prova nada, Caio.'},{t:'Ela tem razão. Mostrei a coisa errada.',th:1}],()=>c5Decision(provas())); } })); }
const TABS={Caio:'Assinou sem ler. Confia rápido demais. Mas foi o único que eu sabia que iria até o fim.',Lara:'Viu primeiro. Teve medo de falar. Medo não é culpa.',Bianca:'Procuração da Vértice. E-mail para a Nina. Câmera 03. Ela não fez sozinha, mas foi ela quem começou.',Nina:'Apagou o que mandaram apagar. Guardou o print. Faria de novo, por instinto.',Victor:'Aprovei uma exceção sem perguntar quem pediu. Esse é o meu erro.',Elisa:'Guardou os originais. Não contou a ninguém. Fez certo, do jeito errado.'};
function c5Pasta(){ const c=S.c5; c.tabs=c.tabs||{};
  const html=()=>`<div class="tabs6"><img src="art/re_pasta6.jpg" alt="" style="width:100%;max-height:240px;object-fit:cover;border-radius:8px;margin-bottom:10px"><h3>A pasta dos seis</h3><div class="tb">${Object.keys(TABS).map(n=>`<button data-n="${n}" class="${c.tabs[n]?'rd':''}">${n}</button>`).join('')}</div><p id="tabT" class="tabt">Cada aba tem um nome. Escolha uma.</p></div>`;
  panel(html(),()=>{ if(Object.keys(c.tabs).length>=6&&!c.video)c5Video(); else if(Object.keys(c.tabs).length<6)say([{t:'Ainda tem aba fechada. O Victor não escreveu isso à toa.',th:1}]); });
  const bind=()=>$('ovlB').querySelectorAll('.tb button').forEach(b=>b.onclick=()=>{ click(); const n=b.dataset.n; c.tabs[n]=1; b.classList.add('rd'); const t=$('tabT'); t.textContent=''; let i=0; const full='"'+TABS[n]+'"'; clearInterval(t._i); t._i=setInterval(()=>{ t.textContent=full.slice(0,++i); if(i%2)key(); if(i>=full.length)clearInterval(t._i); },22); });
  bind(); }
// Vídeo real do Victor (Higgsfield, mesma voz do áudio do cap 3) na TV do lounge, com legenda sincronizada.
const VCAP=[[0,'Caio. Se você chegou aqui, você já sabe mais do que deveria.'],[5,'Eu descobri o acordo na quinta. Na sexta, na reunião, entendi que não dava pra confiar em ninguém daquela sala. Nem em mim.'],[14,'Sumi pra proteger o Eclipse e pra ver quem ia correr atrás dele. Fui eu que mandei as mensagens. Desculpa ter te usado.'],[22,'O que fazer com as provas agora é com você. Eu já escolhi errado uma vez.']];
function c5Video(){ S.c5.video=1; const s=SC.c5; s.scr.material.emissiveIntensity=1.4;
  const fim=()=>cut('cut_victor',[{t:'O vídeo corta antes de ele terminar a frase.',th:1,fx:()=>{ noise(.3,.2,1500); if(mus)mus.gain.setTargetAtTime(.26,A.currentTime,1); }}],c5Bianca);
  say([{t:'A TV do lounge liga sozinha.',th:1,fx:()=>{ noise(.5,.12,1200); if(mus)mus.gain.setTargetAtTime(.04,A.currentTime,.5); }}],()=>playVictorVideo(fim)); }
function playVictorVideo(done){ const c=$('cut'); let v=$('cutVid'), cap=$('cutCap');
  if(!v){ v=document.createElement('video'); v.id='cutVid'; v.setAttribute('playsinline',''); v.preload='auto'; c.appendChild(v); cap=document.createElement('div'); cap.id='cutCap'; c.appendChild(cap); }
  v.src='snd/victor_video.mp4'; $('cutImg').src='art/cut_victor.jpg'; c.classList.remove('hide'); c.classList.add('vid'); requestAnimationFrame(()=>c.classList.add('on')); ['mm','chap','invB','prompt'].forEach(i=>$(i).classList.add('hide'));
  S.busy=true; S.state='cut'; let ended=false, k=-1;
  const end=()=>{ if(ended)return; ended=true; v.pause(); cap.textContent=''; c.classList.remove('vid'); S.busy=false; S.state='play'; done(); };
  v.ontimeupdate=()=>{ let n=-1; VCAP.forEach(([t],i)=>{ if(v.currentTime>=t)n=i; }); if(n!==k){ k=n; cap.innerHTML=n<0?'':'<b>Victor (vídeo)</b> '+VCAP[n][1]; } };
  v.onended=end; v.onerror=()=>{ // sem o arquivo: volta pra imagem com as falas
    if(ended)return; ended=true; c.classList.remove('vid'); S.busy=false; S.state='play'; cut('cut_victor',VCAP.map(([,t])=>({n:'Victor (vídeo)',t})),done); };
  try{ if(A&&!v._g){ const src=A.createMediaElementSource(v); src.connect(sfx); v._g=1; } }catch(_){}
  const p=v.play(); if(p&&p.catch)p.catch(()=>{ v.muted=true; v.play().catch(()=>v.onerror()); });
  setTimeout(()=>{ if(!ended&&v.currentTime<.1)v.onerror(); },6000); }
function c5Bianca(){ const P=provas();
  if(!P.P1){ say([{t:'Ninguém aparece. Só o zumbido da geladeira e as luzes da cidade.',th:1}],()=>c5Decision(P)); return; }
  S.c5.bianca=1; biaP.g.visible=true; biaP.g.position.set(6,0,-4.2); walkTo(biaP,.8,-2.4,3000,()=>{ biaP.g.rotation.y=-Math.PI/2; resetColl('c5'); });
  say([{t:'O elevador apita. Às três da manhã, alguém subiu.',th:1,fx:()=>tone(880,0,.15,'sine',.08)},{t:'A Bianca sai do elevador, o blazer caramelo molhado de chuva.',th:1},{n:'Bianca',t:'Eu sabia que você ia vir. Você é igual a ele. Teimoso.'},{n:'Bianca',t:'Ninguém perdeu nada que vá fazer falta. A empresa tem seguro, o investidor tem dinheiro. E você assinou o acordo, Caio. Se eu caio, você cai junto.'}],()=>c5Confronto()); }
function c5Decision(P){ const opts=[{t:'Entregar tudo às autoridades'},{t:'Guardar as provas e encerrar o caso'}]; if(P.P1)opts.push({t:'Ouvir a proposta da Bianca'});
  decide('O que fazer com as provas?',opts,i=>{ S.c5.d12=i;
    if(i===0){ integ(2); say([{t:'Chega de acordo.',th:1}],()=>ending(P.n>=3?'verdade':'continua')); }
    else if(i===1){ integ(-1); say([{t:'Ninguém precisa saber. Nem eu.',th:1}],()=>ending('continua')); }
    else say([{n:'Bianca',t:'Trinta por cento. Ninguém investiga uma transferência que ninguém denuncia. Amanhã às nove você diz ao Ricardo que foi um erro de sistema. O resto eu resolvo.'},{n:'Bianca',t:'E daqui pra frente, quando a gente precisar de uma assinatura, é a sua.'}],()=>
      decide('A proposta',[{t:'Aceitar'},{t:'Recusar: "Eu não sou você."'}],j=>{ S.c5.d13=j;
        if(j===0){ integ(-3); say([{n:'Bianca',t:'Bem-vindo ao acordo.'}],()=>ending('cumplice')); }
        else { integ(1); walkTo(biaP,6,-4.2,2600,()=>{ biaP.g.visible=false; }); say([{n:'Bianca',t:'(ela volta pro elevador) Você vai se arrepender disso.'}],()=>ending(P.n>=3?'verdade':'continua')); } })); }); }
