import * as THREE from 'three';
{
const $=id=>document.getElementById(id);
const PIC={Caio:'art/av_caio.jpg',Lara:'art/av_lara.jpg',Victor:'art/av_victor.jpg',Bruno:'art/av_bruno.jpg',Ricardo:'art/av_ricardo.jpg',Bianca:'art/av_bianca.jpg',Nina:'art/av_nina.jpg',Elisa:'art/av_elisa.jpg'};
// função de cada um, aparece entre parênteses no nome durante a conversa
const ROLE={Caio:'Parcerias',Lara:'SDR',Bianca:'Closer',Nina:'Analista de marketing',Victor:'Coordenador de vendas',Elisa:'RevOps',Bruno:'Cofundador e CTO',Ricardo:'CEO e fundador'};
const who=n=>{ if(!n)return ''; const m=n.match(/^(\S+)(?: \((.+)\))?$/); if(!m||!ROLE[m[1]])return n; return m[1]+' ('+ROLE[m[1]]+(m[2]?' · '+m[2]:'')+')'; };
const S={talked:false,ssd:false,busy:false,integ:0,choice:null,slow:false,state:'splash',obj:0,idle:0};
const OBJ=[{t:'Falar com a Lara',p:()=>lara.g.position},{t:'Procurar pistas pelo lounge',p:()=>S.marks?pianoSpot:HS.marks.at},{t:'Sair pelo elevador',p:()=>HS.exit.at},{t:'',p:null}];

/* ---------- áudio procedural ---------- */
let A=null,mus,sfx,tension=false,pulseRate=.9,menuNodes=[];
let MASTER=null; const VOL0=(()=>{ try{ const v=parseFloat(localStorage.getItem('theacordo.vol')); return isNaN(v)?1:v; }catch(e){ return 1; } })();
// celular (iPhone/Android): o som só liga dentro de um toque; no iPhone a chave do silencioso também cala o Web Audio,
// então um <audio> mudo toca no primeiro toque pra colocar a página no modo mídia.
const unlockAudio=()=>{ try{ if(navigator.audioSession)navigator.audioSession.type='playback'; }catch(_){} try{ audio(); A.resume&&A.resume(); if(!unlockAudio.el){ const el=new Audio('data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA=='); el.loop=true; el.setAttribute('playsinline',''); el.play().catch(()=>{}); unlockAudio.el=el; } }catch(_){} };
['touchend','pointerup','keydown'].forEach(ev=>addEventListener(ev,unlockAudio,{capture:true,passive:true}));
function audio(){ if(A)return; try{ if(navigator.audioSession)navigator.audioSession.type='playback'; }catch(_){} A=new (window.AudioContext||window.webkitAudioContext)(); MASTER=A.createGain(); MASTER.gain.value=VOL0; MASTER.connect(A.destination); mus=A.createGain();mus.gain.value=.7;mus.connect(MASTER); sfx=A.createGain();sfx.gain.value=.8;sfx.connect(MASTER); }
function tone(f,t,d,type='sine',v=.2,dest=sfx,slide=0){ if(!A)return; const o=A.createOscillator(),g=A.createGain(); o.type=type;o.frequency.setValueAtTime(f,A.currentTime+t); if(slide)o.frequency.exponentialRampToValueAtTime(slide,A.currentTime+t+d); g.gain.setValueAtTime(0,A.currentTime+t);g.gain.linearRampToValueAtTime(v,A.currentTime+t+.01);g.gain.exponentialRampToValueAtTime(.0001,A.currentTime+t+d); o.connect(g);g.connect(dest);o.start(A.currentTime+t);o.stop(A.currentTime+t+d+.05); }
function noise(d,v=.15,hp=2000,dest=sfx){ if(!A)return; const b=A.createBuffer(1,A.sampleRate*d,A.sampleRate),c=b.getChannelData(0); for(let i=0;i<c.length;i++)c[i]=(Math.random()*2-1)*(1-i/c.length); const s=A.createBufferSource();s.buffer=b;const f=A.createBiquadFilter();f.type='highpass';f.frequency.value=hp;const g=A.createGain();g.gain.value=v;s.connect(f);f.connect(g);g.connect(dest);s.start(); }

let kbBuf=null, msBuf=null;
// Sons curtos ficam em arquivos dentro de snd/ (antes eram texto base64 dentro do código).
const fetchBin=f=>fetch('snd/'+f).then(r=>{ if(!r.ok)throw new Error(f); return r.arrayBuffer(); });
let sfxAsked=false;
function loadSfx(){ loadPista(); if(!A||sfxAsked)return; sfxAsked=true; Promise.all([fetchBin('kb.wav'),fetchBin('ms.wav')].map(p=>p.then(ab=>A.decodeAudioData(ab)))).then(([a,b])=>{ kbBuf=a; msBuf=b; }).catch(()=>{ sfxAsked=false; }); }
function slice(buf,i,len,vol,rate){ const s=A.createBufferSource(); s.buffer=buf; s.playbackRate.value=rate; const g=A.createGain(); g.gain.value=vol; s.connect(g); g.connect(sfx); s.start(0,i*len,len); }
let lastKey=0, lastClip=-1; const key=(force)=>{ if(!A)return; loadSfx(); const n0=A.currentTime; if(!force&&n0-lastKey<.06+Math.random()*.05)return; lastKey=n0; if(!kbBuf)return;
  let k; do{k=Math.floor(Math.random()*10);}while(k===lastClip); lastClip=k; slice(kbBuf,k,1874/22050,.55+Math.random()*.25,.94+Math.random()*.12); };
const click=()=>{ if(!A)return; loadSfx(); if(!msBuf)return; slice(msBuf,Math.floor(Math.random()*4),3307/22050,.7,.97+Math.random()*.06); };
const enterKey=()=>{ if(!A)return; loadSfx(); if(kbBuf)slice(kbBuf,9,1874/22050,.8,.82); };
let pBus=null; function pianoBus(){ if(pBus)return pBus; const dry=A.createGain(); dry.gain.value=.8; dry.connect(mus); const cv=A.createConvolver(), L=A.sampleRate*2.8, ir=A.createBuffer(2,L,A.sampleRate);
  for(let ch=0;ch<2;ch++){ const d=ir.getChannelData(ch); for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,3); } cv.buffer=ir; const wet=A.createGain(); wet.gain.value=.38; cv.connect(wet); wet.connect(mus);
  const inp=A.createGain(); inp.connect(dry); inp.connect(cv); pBus=inp; return pBus; }
function pnote(f,t=0,d=3.2,v=.11,bus){ if(!A)return; const t0=A.currentTime+Math.max(0,t), out=A.createGain(), lp=A.createBiquadFilter();
  out.gain.setValueAtTime(0,t0); out.gain.linearRampToValueAtTime(v,t0+.006); out.gain.exponentialRampToValueAtTime(v*.3,t0+.4); out.gain.exponentialRampToValueAtTime(.0001,t0+d);
  lp.type='lowpass'; lp.frequency.setValueAtTime(Math.min(9000,f*9),t0); lp.frequency.exponentialRampToValueAtTime(Math.max(500,f*2),t0+d); out.connect(lp); lp.connect(bus||pianoBus());
  [[1,1],[2,.45],[3,.2],[4,.1],[5,.05],[6,.025]].forEach(([h,a],i)=>{ const o=A.createOscillator(), g=A.createGain(); o.frequency.value=f*h*(1+i*.0007); o.detune.value=(Math.random()-.5)*5; g.gain.value=a; o.connect(g); g.connect(out); o.start(t0); o.stop(t0+d+.1); }); }
const bell=()=>enterKey(), step=()=>noise(.06,.05,180);
document.addEventListener('pointerdown',e=>{ if(e.target.closest('button,.it,#slots div,#invB,#pick,#keys,#map .node,#title li,.opt,#mon,#bNext,[data-i]'))click(); },true);
 let pistaBuf=null;
function loadPista(){ if(pistaBuf!==null||!A)return; pistaBuf=0; fetchBin('pista_clue.mp3').then(ab=>A.decodeAudioData(ab)).then(x=>pistaBuf=x).catch(()=>pistaBuf=null); }
let lastClue=0; const clue=()=>{ if(!A)return; loadPista(); const n=A.currentTime; if(n-lastClue<1.2)return; lastClue=n;
  if(pistaBuf){ const s=A.createBufferSource(); s.buffer=pistaBuf; const g=A.createGain(); g.gain.value=1; s.connect(g); g.connect(sfx); s.start(); }
  else [220,277,330,440].forEach((f,i)=>tone(f,i*.04,1.4,'triangle',.12));
  [[880,0,.9,.09],[1318.5,.07,1.1,.08],[1760,.14,1.3,.06],[2637,.2,1.4,.035]].forEach(([f,t,d,v])=>tone(f,t,d,'sine',v)); noise(.6,.035,3000); };
const up=()=>{tone(523,0,.25,'triangle',.15,sfx,1046);tone(784,.08,.4,'sine',.08);};
const down=()=>{tone(220,0,.5,'sawtooth',.12,sfx,90);noise(.2,.08,400);};
const tick=()=>tone(1800,0,.03,'square',.06);
// "whoosh" curto com brilho: toca quando aparece Integridade, Item encontrado ou uma conquista
const sting=()=>{ if(!A)return; noise(.35,.05,2500); tone(1318.5,.05,.5,'sine',.05); tone(1975.5,.12,.6,'sine',.035); };
const PHONE=matchMedia('(pointer:coarse)').matches;
function drone(freqs,cut,vol){ if(PHONE){ freqs=freqs.concat(freqs.map(f=>f*2),freqs.map(f=>f*4)); cut=Math.max(cut,1400); vol=vol*.8; } return freqs.map((f,i)=>{const o=A.createOscillator(),g=A.createGain(),l=A.createBiquadFilter();o.type='sawtooth';o.frequency.value=f;o.detune.value=i*9;l.type='lowpass';l.frequency.value=cut;g.gain.value=vol;o.connect(l);l.connect(g);g.connect(mus);o.start();return{o,g};}); }
let menuT=null;
const PH=[[[220,0],[261.6,1.1],[246.9,2.2],[164.8,3.3],[174.6,4.8]],[[220,0],[329.6,1.1],[293.7,2.2],[261.6,3.3],[246.9,4.4]],[[174.6,0],[220,1.1],[261.6,2.2],[246.9,3.6],[207.7,4.8]]]; let pianoT=null, phI=0;
function pianoPhrase(v=.1){ if(PHONE)v*=1.8; const ph=PH[phI++%PH.length]; pnote(ph[0][0]/2,0,6,v*.7); ph.forEach(([f,t])=>pnote(f,t,3.6,v)); }
function menuMusic(){ menuNodes=drone([41.2,61.7,98],300,.045); const pl=()=>{ pianoPhrase(.09); pianoT=setTimeout(pl,8000); }; pianoT=setTimeout(pl,1200);
  const hb=()=>{ tone(52,0,.25,'sine',.4,mus); tone(48,.28,.3,'sine',.3,mus); if(PHONE){ tone(208,0,.2,'triangle',.08,mus); tone(192,.28,.25,'triangle',.06,mus); } if(Math.random()<.35)tone(1318+Math.random()*400,0,2.5,'sine',.02,mus); menuT=setTimeout(hb,1500); }; hb(); }
/* ---------- abertura: "At Night With Closed Eyes", composição de Ivan Seidel, versão melancólica ---------- */
let opAud=null, opG=null;

function stopOpening(){ if(!opAud||opAud.paused)return; opG.gain.setTargetAtTime(0,A.currentTime,.25); const a=opAud; setTimeout(()=>{ a.pause(); opG.gain.setTargetAtTime(1,A.currentTime,.01); },1200); }
function stopMenu(){ clearTimeout(menuT); clearTimeout(pianoT); menuNodes.forEach(n=>{n.g.gain.setTargetAtTime(0,A.currentTime,.4);n.o.stop(A.currentTime+2);}); menuNodes=[]; }
function gameMusic(){ drone([55,82.4,110],380,.045); const pl=()=>{ if(!tension){ if(S.ssd||S.marks){ const r=[220,207.7,174.6,164.8][Math.floor(Math.random()*4)]; pnote(r,0,4,.07); pnote(r*1.059,.05,4,.04); } else if(Math.random()<.7) pianoPhrase(.065); } setTimeout(pl,9000+Math.random()*5000); }; setTimeout(pl,4000);
  const loop=()=>{ const late=S.ssd||S.marks; if(S.state!=='intro'&&S.state!=='piano'&&S.state!=='fail'){ const tgt=tension?.6:late?.36:.24; mus.gain.setTargetAtTime(tgt,A.currentTime,1.6); } if(late&&!S.lateOn){S.lateOn=1; drone([110,116.5],900,.018);} const f=tension?73.4:late?61.7:55; tone(f,0,.35,'sine',tension?.35:.22,mus); if(PHONE)tone(f*4,0,.25,'triangle',tension?.09:.06,mus); tone(f*2,0,.12,'square',.025,mus); if(tension&&Math.random()<.5)noise(.08,.05,6000,mus); if(late&&Math.random()<.18)tone(1318+Math.random()*300,0,1.8,'sine',.015,mus); setTimeout(loop,(tension?pulseRate*.55:late?.43:.6)*1000); }; loop(); }
