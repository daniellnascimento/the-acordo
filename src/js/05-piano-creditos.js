/* ---------- minigame do piano ---------- */
// Teclado de duas oitavas (dó 4 ao dó 6), afinação temperada de verdade: dá pra tocar uma música.
const NOTE=n=>261.626*Math.pow(2,n/12), WSEMI=[0,2,4,5,7,9,11], BSEMI=[1,3,6,8,10], BAFTER=[0,1,3,4,5];
const NOTES=[...[0,1].flatMap(o=>WSEMI.map(s=>NOTE(o*12+s))),NOTE(24)], SHARPS=[0,1].flatMap(o=>BSEMI.map(s=>NOTE(o*12+s)));
const WKEYS='zxcvbnmqwertyui', BKEYS='sdghj23567', BADB=2; let badHits=0; // BADB: fá sustenido da primeira oitava
(function buildKeys(){ const k=$('keys'), ww=100/NOTES.length; k.innerHTML=NOTES.map((f,i)=>`<div class="w" data-i="${i}">${WKEYS[i]}</div>`).join('')+SHARPS.map((f,j)=>{ const wi=Math.floor(j/5)*7+BAFTER[j%5]; return `<div class="b" data-b="${j}" style="left:${((wi+1)*ww-ww*.32).toFixed(2)}%;width:${(ww*.64).toFixed(2)}%"><span>${BKEYS[j]}</span></div>`; }).join('')+'<div class="paper" id="kPaper"></div>';
  k.onpointerdown=e=>{const b=e.target.closest('.b'); if(b){pbkey(+b.dataset.b);return;} const w=e.target.closest('.w'); if(w)pkey(+w.dataset.i);}; })();
function pbkey(j){ const b=$('keys').querySelector(`.b[data-b="${j}"]`); if(!b||b.classList.contains('out'))return; b.classList.add('down'); setTimeout(()=>b.classList.remove('down'),180); const f=SHARPS[j];
  if(j===BADB&&!S.bonus){ badHits++; pianoKey(f*1.04,true);
    if(badHits===1){ $('pmsg').textContent='Essa tecla preta soa estranha. E está meio solta.'; }
    else if(badHits===2){ $('pmsg').textContent='Ela balança no lugar. Dá pra puxar.'; b.classList.add('loose'); noise(.15,.05,900); }
    else { b.classList.remove('loose'); b.classList.add('out'); noise(.35,.07,500); tone(140,0,.18,'square',.05); const p=$('kPaper'); p.style.left=b.style.left; p.style.width=b.style.width; $('pmsg').textContent='A tecla sai na sua mão. Você vira ela...';
      setTimeout(()=>{ p.classList.add('on'); $('pmsg').innerHTML='Colado embaixo da tecla, um papel dobrado.'; },900); setTimeout(()=>bonusClue(),2300); }
    return; }
  pianoKey(f,false); }
 let pnBuf=null;
function loadPiano(){ if(pnBuf!==null||!A)return; pnBuf=0; fetchBin('piano_nota.mp3').then(ab=>A.decodeAudioData(ab)).then(b=>pnBuf=b).catch(()=>pnBuf=null); }
// a amostra tem duas notas gravadas: ré 4 (294,7 Hz, no começo) e dó 5 (525,7 Hz, a partir de 2,3 s), medidas no próprio arquivo
function pianoKey(f,detune){ loadPiano(); if(!pnBuf){ pnote(f,0,1.6,.14); return; } const hi=f>=405, base=hi?525.7:294.7, off=hi?2.3:0;
  const play=(rate,vol)=>{ const s=A.createBufferSource(); s.buffer=pnBuf; s.playbackRate.value=rate; const g=A.createGain(); g.gain.value=vol; s.connect(g); g.connect(sfx); s.start(0,off,2.25); };
  play(f/base,.9); if(detune){ play(f/base*1.03,.5); play(f/base*.985,.35); } }
function pkey(i){ const w=$('keys').children[i]; if(!w)return; w.classList.add('down'); setTimeout(()=>w.classList.remove('down'),180); pianoKey(NOTES[i],false); }
const PH_TXT={foto:()=>'Uma foto da cidade à noite. Atrás do vidro, um adesivo pequeno: <b>L.A. Group · Kickoff 2025</b>.',
  caneca:()=>'Café ainda morno. Alguém esteve aqui faz pouco tempo.',
  partitura:()=>'Uma partitura aberta. Uma nota está circulada a lápis, com força: <b>fá sustenido</b>. Uma tecla preta.',
  pedais:()=>'Um dos pedais está duro, como se alguma coisa travasse por dentro.',
  painel:()=>'A madeira de baixo tem marcas de dedo na poeira. Alguém mexeu aqui.',
  arranhoes:()=>{ S.marks=true; return 'Arranhões no piso, bem ao lado do pé do piano. <b>Alguém arrastou o piano da parede.</b> E faz pouco tempo.'; },
  fresta:()=>{ if(S.ssd)return 'O espaço atrás do piano, agora vazio.'; if(!S.marks)return 'Uma fresta entre o piano e a parede. Escura demais pra ver alguma coisa.'; if(!S.gap){ S.gap=true; return 'Os arranhões batem com essa fresta. <b>Dá pra afastar o piano.</b> Toque de novo pra puxar.'; } closePiano(findSSD); return ''; }};
$('pscene').onclick=e=>{ const t=e.target.closest('.hs'); if(!t)return; const k=t.dataset.h; const s=PH_TXT[k](); if(s)$('pmsg').innerHTML=s; t.classList.add('seen'); if(k==='fresta'&&S.gap&&!S.ssd)noise(.5,.05,150); };
const PS_TXT={arranhoes:()=>{ S.marks=true; return 'Arranhões no piso, em leque, saindo do pé da frente. <b>Alguém arrastou o piano e depois empurrou de volta.</b> E faz pouco tempo.'; },
  planta:()=>'A costela-de-adão do lounge. As folhas de baixo estão amassadas, como se alguém tivesse se espremido aqui.',
  parede:()=>'Concreto frio. Na altura do chão, uma marca limpa onde a poeira foi raspada.',
  lateral:()=>'A lateral do piano. Madeira velha, cheia de marcas de mão. Ninguém encosta aqui sem motivo.',
  rodinha:()=>'O pé da frente. A madeira está lascada bem na base, de onde saem os riscos.',
  fresta:()=>{ if(S.ssd)return 'O espaço atrás do piano, agora vazio.'; if(!S.marks)return 'Uma fresta fininha entre o piano e a parede. Escura demais pra ver alguma coisa.'; if(!S.gap){ S.gap=true; return 'Os arranhões batem com essa fresta. <b>Dá pra afastar o piano de novo.</b> Toque outra vez pra puxar.'; } closeSide(findSSD); return ''; }};
function openSide(){ S.gap=false; S.state='piano2'; S.busy=true; document.body.classList.add('ov'); $('prompt').classList.add('hide'); $('smsg').innerHTML=S.ssd?'O piano, de volta contra a parede.':'A lateral do piano do Bruno, colada na parede.'; $('sscene').querySelectorAll('.hs').forEach(h=>h.classList.remove('seen')); $('pside').classList.remove('hide'); }
function closeSide(then){ $('pside').classList.add('hide'); document.body.classList.remove('ov'); S.state='play'; S.busy=false; then&&then(); }
$('sscene').onclick=e=>{ const t=e.target.closest('.hs'); if(!t)return; const k=t.dataset.h; const s=PS_TXT[k](); if(s)$('smsg').innerHTML=s; t.classList.add('seen'); if(k==='fresta'&&S.gap&&!S.ssd)noise(.5,.05,150); };
$('sExit').onclick=()=>closeSide();
function bonusClue(){ S.bonus=true; setTimeout(()=>$('kPaper').classList.remove('on'),300); pickup('papel'); $('pmsg').innerHTML='Embaixo da tecla preta, um papel dobrado e colado. Só um número, escrito à mão: <b style="color:var(--pink)">14 · 03</b>. Catorze de março? Ou uma senha?'; }
function integToast(txt){ sting(); const el=$('integ'); el.style.color='var(--pink)'; $('crack').style.display='none'; $('integT').textContent=txt; el.classList.add('on'); setTimeout(()=>el.classList.remove('on'),2600); }
function openPiano(){ S.piano=true; $('keys').querySelectorAll('.b').forEach(b=>b.classList.remove('out','loose')); $('kPaper').classList.remove('on'); S.state='piano'; S.busy=true; S.gap=false; loadPiano(); document.body.classList.add('ov'); $('pmsg').innerHTML=S.bonus?'O papel com <b>14 · 03</b> continua no seu bolso.':'O piano do Bruno. Ninguém mais toca nele.'; $('piano').classList.remove('hide'); $('prompt').classList.add('hide'); if(mus)mus.gain.setTargetAtTime(.1,A.currentTime,.5); }
function closePiano(then){ $('piano').classList.add('hide'); if(mus)mus.gain.setTargetAtTime(.26,A.currentTime,1); document.body.classList.remove('ov'); S.state='play'; S.busy=false; then&&then(); }
$('pExit').onclick=()=>closePiano();
$('bCfg').onclick=()=>$('cfg').classList.remove('hide'); $('bBack').onclick=()=>$('cfg').classList.add('hide');
$('vMus').oninput=e=>{if(mus)mus.gain.value=+e.target.value;}; $('vSfx').oninput=e=>{if(sfx)sfx.gain.value=+e.target.value;}; $('vSlow').onchange=e=>S.slow=e.target.checked;
function startNew(slot,name){ SLOT=slot; S.saveName=name; try{localStorage.removeItem(slotKey(slot));}catch(e){} stopMenu(); const T=$('title'); T.style.transition='opacity .8s ease-in-out'; T.style.opacity=0; setTimeout(()=>{ T.classList.add('hide'); T.style.opacity=1; newGame(); saveGame(); },800); }
$('bNew').onclick=()=>openSaves('new');
function contSlot(slot){ SLOT=slot; const d=loadSave(); if(!d)return; S.saveName=d.name; stopMenu(); const T=$('title'); T.style.transition='opacity .8s ease-in-out'; T.style.opacity=0; setTimeout(()=>{ T.classList.add('hide'); T.style.opacity=1; loading(()=>continueGame(d)); },800); }
$('bCont').onclick=()=>openSaves('cont');
// Tela dos 3 saves: Novo jogo escolhe um espaço (e dá um nome); Continuar escolhe qual partida retomar.
function openSaves(mode){ const P=$('saves'), L=P.querySelector('.list'); P.querySelector('h3').textContent=mode==='new'?'Novo jogo · escolha um espaço':'Continuar · escolha uma partida'; L.innerHTML=''; click();
  for(const n of [1,2,3]){ const d=readSlot(n), b=document.createElement('button'); b.className='slot'+(d?'':' vazio');
    const dt=d?new Date(d.t).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})+' '+new Date(d.t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}):'';
    b.innerHTML=d?`<b></b><span>Capítulo ${d.cap||1} · ${dt}</span>`:'<b>Espaço vazio</b><span>Toque pra começar aqui</span>'; if(d)b.querySelector('b').textContent=d.name||('Jogo '+n);
    if(mode==='cont'&&!d){ b.disabled=true; b.querySelector('span').textContent='Sem partida'; }
    b.onclick=()=>{ if(mode==='cont'){ P.classList.add('hide'); contSlot(n); return; }
      if(d&&!b.dataset.ok){ b.dataset.ok=1; b.querySelector('span').textContent='Isso apaga essa partida. Toque de novo pra substituir.'; b.classList.add('warn'); return; }
      askName(n); };
    L.appendChild(b); }
  P.classList.remove('hide'); }
function askName(n){ const P=$('saves'), L=P.querySelector('.list'); P.querySelector('h3').textContent='Como vai se chamar essa partida?';
  L.innerHTML='<input id="saveName" maxlength="24" autocomplete="off"><button class="slot ok" id="saveGo"><b>Começar</b></button>'; const i=$('saveName'); i.value='Jogo '+n; setTimeout(()=>{ i.focus(); i.select(); },50);
  const go=()=>{ const nm=(i.value||'').trim()||('Jogo '+n); P.classList.add('hide'); startNew(n,nm.charAt(0).toUpperCase()+nm.slice(1)); };
  $('saveGo').onclick=go; i.onkeydown=e=>{ e.stopPropagation(); if(e.key==='Enter')go(); if(e.key==='Escape')P.classList.add('hide'); }; }
const BETA=['*Aviso importante:* este jogo está em fase beta.','É bem provável que você encontre alguns bugs. Isso acontece porque boa parte do código foi escrita pelo *Claude Code*, que jura de pés juntos que testou tudo.','Reclamações, elogios ou desabafos: fale com o nosso *SAC*.\nsuporte@naotemsuporte.com','Prazo de resposta: entre *7 e 700 dias úteis*. Obrigado pela compreensão. Ou não.'];
function newGame(){ $('intro').classList.add('beta'); $('intro').classList.remove('hide'); S.state='intro'; typewriter(BETA,()=>{ $('intro').classList.remove('beta'); newGame2(); }); }
function newGame2(){ S.cap=1; S.used={}; S.nexting=false; ['c2','c3','c4','c5'].forEach(k=>{S[k]=undefined;}); S.piano=false; S.ssd=false; S.marks=false; S.gap=false; [110,116.5,155.6].forEach(f=>tone(f,.05,2.5,'sawtooth',.08));
  $('intro').classList.remove('hide'); S.state='intro';
  setTimeout(()=>{ $('logo').classList.remove('hide'); tone(55,0,2.5,'sine',.4); setTimeout(()=>{ $('logo').classList.add('hide'); gameMusic();
    typewriter(['*São Caetano do Sul.* Segunda-feira, 16 de março. Oito e quarenta da manhã.','Nesta madrugada, *oito milhões e setecentos mil reais* saíram da *L.A. Group*. Uma startup que ensina o país a aprender... e que esqueceu de vigiar a si mesma.','*O coordenador de vendas desapareceu.* Um projeto foi apagado. E *seis pessoas* estiveram na última reunião.','Você é *Caio Morelli*. Vai andar por esses corredores, examinar o que ninguém quis ver e ouvir o que todos preferem calar.','*Cada escolha deixa um rastro.* Algumas não voltam atrás.','Confie com cuidado. *Alguém aqui já sabia.*','Toque ou clique no chão · andar\nToque ou clique na pessoa ou no objeto (ou E) · interagir\nEspaço · modo análise, duas vezes por capítulo\nToque ou clique na tela · avançar o texto\nToque ou clique na opção · escolher nas decisões\nRodinha do mouse ou pinça · zoom\nA seta rosa mostra o que dá pra examinar'],
      ()=>{ $('intro').classList.add('hide'); ['mm','chap','invB'].forEach(i=>$(i).classList.remove('hide')); S.state='play'; tutorial(()=>phoneIntro(()=>say([{t:'O lounge. A Lara está na poltrona do canto, enterrada no notebook.',th:1}]))); }); },1800); },900); }
// Celular em tela cheia: notificação, toque pra abrir, toque pra guardar.
function phoneMsg(o,cb){ const ph=$('phone'), nt=ph.querySelector('.nt'), hint=ph.querySelector('.hint'), lock=ph.querySelector('.lock'), chat=ph.querySelector('.chat'), bb=ph.querySelector('.bb');
  const CLK={1:'8:41',2:'10:31',3:'18:42',4:'2:07',5:'23:48'}, prev=S.state, hora=o.hora||CLK[S.cap||1]; S.state='phone'; S.busy=true;
  nt.querySelector('b').textContent=o.from; nt.querySelector('p').textContent=o.audio?'Mensagem de voz · '+o.audio:o.text; nt.querySelector('small span:last-child').textContent='agora';
  ph.querySelector('.lock .hr').textContent=o.relogio||hora; chat.querySelector('header span').textContent=o.from; chat.querySelector('.day').textContent='hoje, '+hora;
  bb.innerHTML=''; bb.classList.remove('vn','play'); if(o.audio){ bb.classList.add('vn'); bb.innerHTML='<i class="pl"></i><span class="wv">'+Array.from({length:26},(_,i)=>'<b style="height:'+(5+Math.round(Math.abs(Math.sin(i*1.7)+Math.sin(i*.6))*7))+'px"></b>').join('')+'</span><em>'+o.audio+'</em>'; } else bb.append(o.text); const sm=document.createElement('small'); sm.textContent=hora; bb.append(sm);
  hint.textContent='Toque pra abrir'; [nt,hint,chat,bb].forEach(e=>e.classList.remove('on')); lock.style.opacity=1; ph.classList.remove('hide'); let step=0;
  const ding=()=>{ tone(1318,0,.14,'sine',.09); tone(1760,.15,.22,'sine',.08); noise(.5,.04,140); };
  setTimeout(()=>ph.classList.add('on'),60);
  setTimeout(()=>{ ding(); ph.classList.add('buzz'); nt.classList.add('on'); setTimeout(()=>ph.classList.remove('buzz'),700); },900);
  setTimeout(()=>{ hint.classList.add('on'); step=1; },1600);
  ph.onclick=()=>{ if(step===1){ step=0; hint.classList.remove('on'); lock.style.opacity=0; chat.classList.add('on'); key(); setTimeout(()=>{ bb.classList.add('on'); tone(880,0,.08,'sine',.05); },450); setTimeout(()=>{ hint.textContent=o.audio?'Toque pra ouvir':'Toque pra guardar'; hint.classList.add('on'); step=2; },1500); }
    else if(step===2&&o.audio&&!bb.classList.contains('play')){ step=0; hint.classList.remove('on'); bb.classList.add('play'); tone(660,0,.06,'sine',.06);
      playVoice(o.partial,txt=>{ hint.textContent=txt; hint.classList.add('on','cap'); },()=>{ hint.classList.remove('cap');
        if(o.partial){ bb.classList.remove('play'); bb.innerHTML='<span class="del">Arquivo corrompido. O resto não abre.</span>'; noise(.4,.15,1200); }
        else { noise(.25,.08,3000); bb.classList.remove('play','vn'); bb.innerHTML='<span class="del">Esta mensagem foi apagada</span>'; tone(330,0,.25,'sine',.06); tone(220,.2,.35,'sine',.06); }
        hint.textContent='Toque pra fechar'; hint.classList.add('on'); step=3; }); }
    else if(step===2||step===3){ step=0; ph.classList.remove('on'); setTimeout(()=>{ ph.classList.add('hide'); S.state=prev==='phone'?'play':prev; cb&&cb(); },450); } };
  S.phoneNext=()=>ph.onclick(); }
// Mensagem de voz do Victor: toca o arquivo de verdade, com legenda embaixo; inteira, ela se apaga sozinha no fim
const VOICE_CAP=[[.5,'Se você está ouvindo isso,'],[2.7,'significa que eles já começaram a procurar por mim.'],[5.6,'Eu não fui levado. Eu saí.'],[7.7,'Copiei o Projeto Eclipse antes que alguém apagasse.'],[12.5,'Não tente me encontrar sem antes descobrir quem autorizou a transferência.'],[16.6,'Porque eu autorizei uma parte dela, sem saber.'],[19.1,'E você também, Caio.']];
let voiceBuf=null;
function playVoice(partial,onCap,done){ const end=partial?3.1:21.2; const caps=VOICE_CAP.filter(c=>c[0]<end); let src=null; const timers=[];
  if(mus)mus.gain.setTargetAtTime(.03,A.currentTime,.3);
  const start=()=>{ if(voiceBuf){ src=A.createBufferSource(); src.buffer=voiceBuf; const g=A.createGain(); g.gain.value=1.4; src.connect(g); g.connect(sfx); src.start(0,0,end); }
    caps.forEach(c=>timers.push(setTimeout(()=>onCap(c[1]),c[0]*1000))); timers.push(setTimeout(()=>{ if(src)try{src.stop();}catch(e){} done(); },end*1000+300)); };
  if(voiceBuf||!A)start(); else fetchBin('victor_audio.mp3').then(ab=>A.decodeAudioData(ab)).then(b=>{ voiceBuf=b; start(); }).catch(start); }
function phoneIntro(cb){ phoneMsg({from:'Número desconhecido',text:'Um de vocês já sabia.',hora:'8:41',relogio:'8:41'},()=>{ S.busy=false; pickup('msg',()=>say([{t:'"Um de vocês já sabia." Sem nome, sem foto. Só isso.',th:1},{t:'Quem mais recebeu essa mensagem?',th:1}],cb)); }); }
/* ---------- créditos e pós-créditos (prévia) ---------- */






$('bNext').onclick=()=>{ if(S.nexting||$('map').classList.contains('hide'))return; S.nexting=true; const n=(S.cap||1)+1; $('mtip').style.opacity=0; $('map').classList.add('hide'); loading(()=>{ S.nexting=false; if(START[n])START[n](); },true); };
