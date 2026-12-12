/* ---------- minigame do piano ---------- */
const NOTES=[261.6,293.7,329.6,349.2,392,440,493.9,523.3], BAD=-1, SHARPS=[277.2,311.1,370,415.3,466.2], SPOS=[0,1,3,4,5], BADB=2; let badHits=0;
(function buildKeys(){ const k=$('keys'); k.innerHTML=NOTES.map((f,i)=>`<div class="w" data-i="${i}">${'asdfghjk'[i]}</div>`).join('')+SPOS.map((i,j)=>`<div class="b" data-b="${j}" style="left:${(i+1)*12.5-3.5}%"><span>${'wetyu'[j]}</span></div>`).join('')+'<div class="paper" id="kPaper"></div>';
  k.onpointerdown=e=>{const b=e.target.closest('.b'); if(b){pbkey(+b.dataset.b);return;} const w=e.target.closest('.w'); if(w)pkey(+w.dataset.i);}; })();
function pbkey(j){ const b=$('keys').querySelector(`.b[data-b="${j}"]`); if(b.classList.contains('out'))return; b.classList.add('down'); setTimeout(()=>b.classList.remove('down'),180); const f=SHARPS[j];
  if(j===BADB&&!S.bonus){ badHits++; pianoKey(f*1.04,true);
    if(badHits===1){ $('pmsg').textContent='Essa tecla preta soa estranha. E está meio solta.'; }
    else if(badHits===2){ $('pmsg').textContent='Ela balança no lugar. Dá pra puxar.'; b.classList.add('loose'); noise(.15,.05,900); }
    else { b.classList.remove('loose'); b.classList.add('out'); noise(.35,.07,500); tone(140,0,.18,'square',.05); const p=$('kPaper'); p.style.left=b.style.left; $('pmsg').textContent='A tecla sai na sua mão. Você vira ela...';
      setTimeout(()=>{ p.classList.add('on'); clue(); $('pmsg').innerHTML='Colado embaixo da tecla, um papel dobrado.'; },900); setTimeout(()=>bonusClue(),2300); }
    return; }
  pianoKey(f,false); }
 let pnBuf=null;
function loadPiano(){ if(pnBuf!==null||!A)return; pnBuf=0; fetchBin('piano_nota.mp3').then(ab=>A.decodeAudioData(ab)).then(b=>pnBuf=b).catch(()=>pnBuf=null); }
function pianoKey(f,detune){ loadPiano(); if(!pnBuf){ pnote(f,0,1.6,.14); return; } const hi=f>=420, base=hi?524.9:293.4, off=hi?2.3:0;
  const play=(rate,vol)=>{ const s=A.createBufferSource(); s.buffer=pnBuf; s.playbackRate.value=rate; const g=A.createGain(); g.gain.value=vol; s.connect(g); g.connect(sfx); s.start(0,off,2.25); };
  play(f/base,.9); if(detune){ play(f/base*1.03,.5); play(f/base*.985,.35); } }
function pkey(i){ const w=$('keys').children[i]; w.classList.add('down'); setTimeout(()=>w.classList.remove('down'),180);
  let f=NOTES[i]; if(i===BAD){ badHits++; pianoKey(f*1.04,true);
    if(!S.bonus){ $('pmsg').textContent=badHits===1?'Essa tecla soa estranha.':badHits===2?'De novo. Tem alguma coisa travando ela por dentro.':''; if(badHits>=3)bonusClue(); } return; }
  pianoKey(f,false); }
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
function integToast(txt){ const el=$('integ'); el.style.color='var(--pink)'; $('crack').style.display='none'; $('integT').textContent=txt; el.classList.add('on'); setTimeout(()=>el.classList.remove('on'),2600); }
function openPiano(){ S.piano=true; $('keys').querySelectorAll('.b').forEach(b=>b.classList.remove('out','loose')); $('kPaper').classList.remove('on'); S.state='piano'; S.busy=true; S.gap=false; loadPiano(); document.body.classList.add('ov'); $('pmsg').innerHTML=S.bonus?'O papel com <b>14 · 03</b> continua no seu bolso.':'O piano do Bruno. Ninguém mais toca nele.'; $('piano').classList.remove('hide'); $('prompt').classList.add('hide'); if(mus)mus.gain.setTargetAtTime(.1,A.currentTime,.5); }
function closePiano(then){ $('piano').classList.add('hide'); if(mus)mus.gain.setTargetAtTime(.26,A.currentTime,1); document.body.classList.remove('ov'); S.state='play'; S.busy=false; then&&then(); }
$('pExit').onclick=()=>closePiano();
$('bCfg').onclick=()=>$('cfg').classList.remove('hide'); $('bBack').onclick=()=>$('cfg').classList.add('hide');
$('vMus').oninput=e=>{if(mus)mus.gain.value=+e.target.value;}; $('vSfx').oninput=e=>{if(sfx)sfx.gain.value=+e.target.value;}; $('vSlow').onchange=e=>S.slow=e.target.checked;
$('bNew').onclick=()=>{ try{localStorage.removeItem(SAVE_KEY);}catch(e){} stopMenu(); const T=$('title'); T.style.transition='opacity .8s ease-in-out'; T.style.opacity=0; setTimeout(()=>{ T.classList.add('hide'); T.style.opacity=1; newGame(); },800); };
$('bCont').onclick=()=>{ const d=loadSave(); if(!d)return; stopMenu(); const T=$('title'); T.style.transition='opacity .8s ease-in-out'; T.style.opacity=0; setTimeout(()=>{ T.classList.add('hide'); T.style.opacity=1; loading(()=>continueGame(d)); },800); };
function newGame(){ S.cap=1; S.used={}; S.nexting=false; ['c2','c3','c4','c5'].forEach(k=>{S[k]=undefined;}); S.piano=false; S.ssd=false; S.marks=false; S.gap=false; [110,116.5,155.6].forEach(f=>tone(f,.05,2.5,'sawtooth',.08));
  $('intro').classList.remove('hide'); S.state='intro';
  setTimeout(()=>{ $('logo').classList.remove('hide'); tone(55,0,2.5,'sine',.4); setTimeout(()=>{ $('logo').classList.add('hide'); gameMusic();
    typewriter(['*São Caetano do Sul.* Segunda-feira, 16 de março. Oito e quarenta da manhã.','Nesta madrugada, *oito milhões e setecentos mil reais* saíram da *L.A. Group*. Uma startup que ensina o país a aprender... e que esqueceu de vigiar a si mesma.','*O coordenador de vendas desapareceu.* Um projeto foi apagado. E *seis pessoas* estiveram na última reunião.','Você é *Caio Morelli*. Vai andar por esses corredores, examinar o que ninguém quis ver e ouvir o que todos preferem calar.','*Cada escolha deixa um rastro.* Algumas não voltam atrás.','Confie com cuidado. *Alguém aqui já sabia.*','Toque ou clique no chão · andar\nToque ou clique na pessoa ou no objeto · interagir\nToque ou clique na tela · avançar o texto\nToque ou clique na opção · escolher nas decisões\nRodinha do mouse ou pinça · zoom\nA seta rosa mostra o que dá pra examinar'],
      ()=>{ $('intro').classList.add('hide'); ['mm','chap','invB'].forEach(i=>$(i).classList.remove('hide')); S.state='play'; tutorial(()=>phoneIntro(()=>say([{t:'O lounge. A Lara está na poltrona do canto, enterrada no notebook.',th:1}]))); }); },1800); },900); }
// Celular em tela cheia: notificação, toque pra abrir, toque pra guardar.
function phoneMsg(o,cb){ const ph=$('phone'), nt=ph.querySelector('.nt'), hint=ph.querySelector('.hint'), lock=ph.querySelector('.lock'), chat=ph.querySelector('.chat'), bb=ph.querySelector('.bb');
  const CLK={1:'8:41',2:'10:31',3:'18:42',4:'2:07',5:'23:48'}, prev=S.state, hora=o.hora||CLK[S.cap||1]; S.state='phone'; S.busy=true;
  nt.querySelector('b').textContent=o.from; nt.querySelector('p').textContent=o.text; nt.querySelector('small span:last-child').textContent='agora';
  ph.querySelector('.lock .hr').textContent=o.relogio||hora; chat.querySelector('header span').textContent=o.from; chat.querySelector('.day').textContent='hoje, '+hora;
  bb.innerHTML=''; bb.append(o.text); const sm=document.createElement('small'); sm.textContent=hora; bb.append(sm);
  hint.textContent='Toque pra abrir'; [nt,hint,chat,bb].forEach(e=>e.classList.remove('on')); lock.style.opacity=1; ph.classList.remove('hide'); let step=0;
  const ding=()=>{ tone(1318,0,.14,'sine',.09); tone(1760,.15,.22,'sine',.08); noise(.5,.04,140); };
  setTimeout(()=>ph.classList.add('on'),60);
  setTimeout(()=>{ ding(); ph.classList.add('buzz'); nt.classList.add('on'); setTimeout(()=>ph.classList.remove('buzz'),700); },900);
  setTimeout(()=>{ hint.classList.add('on'); step=1; },1600);
  ph.onclick=()=>{ if(step===1){ step=0; hint.classList.remove('on'); lock.style.opacity=0; chat.classList.add('on'); key(); setTimeout(()=>{ bb.classList.add('on'); tone(880,0,.08,'sine',.05); },450); setTimeout(()=>{ hint.textContent='Toque pra guardar'; hint.classList.add('on'); step=2; },1500); }
    else if(step===2){ step=0; ph.classList.remove('on'); setTimeout(()=>{ ph.classList.add('hide'); S.state=prev==='phone'?'play':prev; cb&&cb(); },450); } };
  S.phoneNext=()=>ph.onclick(); }
function phoneIntro(cb){ phoneMsg({from:'Número desconhecido',text:'Um de vocês já sabia.',hora:'8:41',relogio:'8:41'},()=>{ S.busy=false; pickup('msg',()=>say([{t:'"Um de vocês já sabia." Sem nome, sem foto. Só isso.',th:1},{t:'Quem mais recebeu essa mensagem?',th:1,fx:clue}],cb)); }); }
$('bAgain').onclick=()=>location.reload();
/* ---------- créditos e pós-créditos (prévia) ---------- */
const CAST2=[['lucas','Caio Morelli','Parcerias','Lucas Belber'],['luanna','Lara Nogueira','SDR','Luanna'],['beatriz','Bianca Ferraz','Closer','Beatriz Silva'],['julia','Nina Duarte','Analista de marketing','Julia'],['gustavo','Victor Salles','Coordenador de vendas','Gustavo Prianti'],['raissa','Elisa Martins','RevOps','Raissa Rios'],['juliab','Sofia Alencar','Visual designer','Júlia Bueno'],['ivan','Bruno Valente','Cofundador e CTO','Ivan'],['danilo','Ricardo Hayashi','CEO e fundador','Danilo']];
function creditsMusic(){ const a=new Audio('snd/creditos.mp3'); a.preload='auto'; let g=null;
  try{ const s=A.createMediaElementSource(a); g=A.createGain(); g.gain.value=1; s.connect(g); g.connect(mus); }catch(e){}
  a.play().catch(()=>{}); return ()=>{ if(g)g.gain.setTargetAtTime(0,A.currentTime,1.2); else a.volume=0; setTimeout(()=>a.pause(),5000); }; }

function playEnding(){ stopMenu(); $('title').classList.add('hide'); const c=$('credits'); c.classList.remove('hide'); S.state='credits';
  $('roll').innerHTML=`<h1 style="font-size:clamp(70px,11vw,130px);margin-bottom:40px"><span class="lg"><span class="the">The</span><span class="ac">acordo</span><span class="cf">Confidencial</span></span></h1><p class="lead">The Acordo é uma história de ficção. A L.A. Group, os personagens e tudo o que aconteceu naquela segunda-feira foram inventados, inspirados em pessoas reais.</p><div class="sec neon">elenco</div><div class="cast">${CAST2.map(p=>`<div><img src="art/f_${p[0]}.jpg" alt=""><b>${p[1]}</b><span>${p[2]}</span><em>${['Lara Nogueira','Bianca Ferraz','Nina Duarte','Elisa Martins','Sofia Alencar'].includes(p[1])?'Inspirada':'Inspirado'} em ${p[3]}</em></div>`).join('')}</div>
   <p class="lead">Nenhum dos personagens existe de verdade. Mas cada um deles carrega um pouquinho de alguém que existe.</p>
   <div class="sec neon">equipe</div><div class="staff"><div><span>Criação, direção criativa, direção de arte e direção de som</span><b>Daniel Nascimento</b></div><div><span>Roteiro</span><b>Luanna</b></div><div><span>Música dos créditos</span><b>At Night With Closed Eyes<small style="display:block;font-weight:400;opacity:.75;margin-top:4px">Escrita e tocada por Ivan Seidel</small></b></div></div>
   <div class="q">Qualquer semelhança com pessoas reais não é mera coincidência.</div>`;
  const stop=creditsMusic(), roll=$('roll'); roll.style.transition='none'; roll.style.transform='translateY(0)'; requestAnimationFrame(()=>{ const H=roll.scrollHeight+innerHeight; const dur=Math.round(H/60); roll.style.transition=`transform ${dur}s linear`; roll.style.transform=`translateY(-${H}px)`; setTimeout(()=>{ stop(); postCredits(); },dur*1000+800); });
   }
function postCredits(){ const p=$('post'), m=$('mon'); setTimeout(()=>{ // computador ligando
    noise(2.5,.03,600,mus); tone(880,1.2,.15,'square',.05,sfx); tone(1320,1.4,.12,'square',.04,sfx); p.classList.add('on'); },3000);
  setTimeout(()=>m.querySelector('.fold').style.opacity=1,5200); setTimeout(()=>{ key(1); m.querySelector('.win').style.opacity=1; },7400);
  setTimeout(()=>{ const t='Todos fizeram exatamente o que esperávamos.'; let i=0; const iv=setInterval(()=>{ $('pmsg2').textContent=t.slice(0,++i); if(t[i-1]!==' ')key(); if(i>=t.length)clearInterval(iv); },120); },9600);
  setTimeout(()=>{ m.querySelector('.win').style.opacity=0; m.classList.add('zoom'); tone(41.2,0,6,'sawtooth',.08,mus); },16500);
  setTimeout(()=>{ m.style.opacity=0; m.style.transition='opacity 1s'; $('last').style.opacity=1; tone(41.2,0,5,'sine',.4,mus); },21500);
  setTimeout(()=>{ $('last').style.opacity=0; },27500); setTimeout(()=>location.reload(),31000); }
$('bEnd').onclick=playEnding;
$('bNext').onclick=()=>{ if(S.nexting||$('map').classList.contains('hide'))return; S.nexting=true; const n=(S.cap||1)+1; $('mtip').style.opacity=0; $('map').classList.add('hide'); loading(()=>{ S.nexting=false; if(START[n])START[n](); },true); };
