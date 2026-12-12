/* ---------- finais ---------- */
function ending(kind){ const P=provas(); if(P.n>=5)achievement('O verdadeiro investigador'); S.state='cut'; tension=false;
  const c2=S.c2||{}, lt=(c2.d3===0?1:0)+(c2.lara?1:0), et=elisaTrust();
  const scenes={
    verdade:['end_verdade',[{t:'Manhã de terça. O escritório cheio de gente que não trabalha ali: polícia, advogados, o conselho.',th:1},{n:'Ricardo',t:'(olhando a pasta) Procuração, câmera, registros originais. Você não me trouxe um nome, Caio. Trouxe um caso.'},{n:'Bruno',t:'(baixo) Os logs batem. Tudo passou por mim e eu não vi. Não vai acontecer de novo.'},{t:'A Bianca sai escoltada pelo hall dos elevadores. Não olha pra trás.',th:1},...(lt>=2?[{n:'Lara',t:'Onze buscas. Valeu cada uma, né?'}]:[]),...(et>=2?[{n:'Elisa',t:'Da próxima vez eu conto antes. Prometo.'}]:[]),{t:'O elevador abre de novo. O Victor sai, de barba por fazer, com a mesma roupa de sexta.',th:1},{n:'Victor',t:'Desculpa a demora. (ele olha pro piano) Alguém achou a música de sempre?'},{n:'Caio',t:'Achei.'},{n:'Victor',t:'Eu sabia que ia ser você.'},...(P.n>=5?[{n:'Victor',t:'Obrigado, Caio. De verdade.'}]:[])]],
    continua:['end_continua',[{t:'Manhã de terça. Reunião no aquário de vidro. O Ricardo fecha o notebook.',th:1},{n:'Ricardo',t:'Erro de sistema, transferência revertida em parte, seguro cobre o resto. O Victor pediu licença por tempo indeterminado. Caso encerrado.'},{t:'Ninguém discorda. A Bianca serve café pra todo mundo.',th:1},{n:'Bianca',t:'(ao passar pelo Caio, baixo) Viu? Não doeu nada.'},{t:'De madrugada, no monitor do Caio, uma notificação silenciosa: "Transferência agendada · R$ 2.300.000,00 · Vértice Participações".',th:1}]],
    cumplice:['end_cumplice',[{t:'Uma semana depois. O Caio na mesa que era do Victor.',th:1},{n:'Ricardo',t:'Bom trabalho com aquela confusão. Gosto de gente que resolve sem barulho.'},{t:'A Bianca deixa uma pilha de contratos na mesa.',th:1},{n:'Bianca',t:'Antes do almoço, tá? Nem precisa ler.'},{t:'O Caio assina. Na tela, verde-água sobre preto: "Novo acesso autorizado."',th:1}]]};
  const [img,lines]=scenes[kind];
  setTimeout(()=>cut(img,lines,()=>{ try{ localStorage.setItem('theacordo.final',JSON.stringify({e:kind,integ:S.integ,p:P.n,t:Date.now()})); const seen=JSON.parse(localStorage.getItem('theacordo.finais')||'[]'); if(!seen.includes(kind))seen.push(kind); localStorage.setItem('theacordo.finais',JSON.stringify(seen)); localStorage.removeItem(slotKey(SLOT)); }catch(e){}
    document.body.style.transition='opacity 1.6s'; document.body.style.opacity=0; if(mus)mus.gain.setTargetAtTime(0,A.currentTime,.6); setTimeout(()=>{ location.href='fim.html'; },1800); }),600); }
const START={2:startCap2,3:startCap3,4:startCap4,5:startCap5};



let last=performance.now();
/* ---------- modo análise (espaço): tudo em preto e branco, pontos coloridos por 4 segundos, 2 vezes por capítulo ---------- */
const SCAN_MAX=2, SCAN_MS=4000, SCAN_PTS=[];
const scanLeft=()=>{ S.scans=S.scans||{}; return SCAN_MAX-(S.scans[S.cap||1]||0); };
function scanUI(){ const b=$('scanB'); if(!b)return; const n=scanLeft(); b.querySelector('.d').innerHTML='<i class="'+(n>=1?'on':'')+'"></i><i class="'+(n>=2?'on':'')+'"></i>'; b.classList.toggle('off',n<=0); }
function scan(){ if(S.scanOn||S.state!=='play'||S.busy)return; if(scanLeft()<=0){ tone(160,0,.25,'square',.05); const b=$('scanB'); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); return; }
  S.scans[S.cap||1]=(S.scans[S.cap||1]||0)+1; S.scanOn=performance.now(); document.body.classList.add('scan'); scanUI();
  if(A){ tone(900,0,.5,'sine',.08,sfx,120); noise(.5,.06,400); for(let i=0;i<4;i++)tone(1400,.5+i*.9,.05,'sine',.05); } }
function scanFrame(now){ const L=$('scanL'); if(!S.scanOn){ if(SCAN_PTS.length){ SCAN_PTS.forEach(d=>d.remove()); SCAN_PTS.length=0; } return; }
  const k=(now-S.scanOn)/SCAN_MS; if(k>=1||S.state==='fail'||S.state==='load'||S.state==='map'){ S.scanOn=0; document.body.classList.remove('scan'); if(A)tone(160,0,.45,'sine',.08,sfx,900); return; }
  const pts=[]; for(const key in HS){ const h=HS[key]; if(!h.on()||(!h.npc&&key!=='lara'&&hsDone(key)))continue; const ppl=!!h.npc||key==='lara'; if(ppl&&h.npc&&!h.npc.g.visible)continue;
    const p=ppl?(h.npc?h.npc.g.position:lara.g.position):h.at; pts.push([p.x,ppl?1.5:(h.y||1.2),p.z,ppl?'b':(h.lvl||'y')]); }
  while(SCAN_PTS.length<pts.length){ const d=document.createElement('i'); L.appendChild(d); SCAN_PTS.push(d); }
  SCAN_PTS.forEach((d,i)=>{ const q=pts[i]; if(!q){ d.style.display='none'; return; } const v=new THREE.Vector3(q[0],q[1],q[2]).project(cam); d.style.display=v.z<1?'block':'none'; d.className=q[3]; d.style.left=((v.x+1)/2*innerWidth)+'px'; d.style.top=((1-v.y)/2*innerHeight)+'px'; d.style.opacity=k>.85?(1-k)/.15:1; }); }
/* ---------- pausa ---------- */
function openPause(){ if(S.state!=='play'||!$('dlg').classList.contains('hide'))return; S.pausePrev=S.state; S.state='pause'; dest=null; path=[]; pend=null;
  $('pVol').value=Math.round((MASTER?MASTER.gain.value:VOL0)*100); $('pauseNote').textContent=S.cap===2&&S.c2&&S.c2.t!==undefined&&!S.c2.socios?'O relógio dos sócios não para, nem na pausa.':''; $('pause').classList.remove('hide'); }
function closePause(){ if(S.state!=='pause')return; $('pause').classList.add('hide'); S.state=S.pausePrev||'play'; }
function frame(now){ const dt=Math.min(.05,(now-last)/1000)*(S.slowmo?.15:1); last=now; move(dt); if(S.state==='play'&&!S.busy)S.idle+=dt;
  if(S.cap>=2)capFrame(now); else { glow.material.opacity=S.ssd?0:.35+.3*Math.sin(now/300); STEAM.forEach((m,i)=>{ const k=((now/1400)+i/4)%1; m.position.set(5.8+Math.sin(now/300+i)*.04,1.3+k*.75,2.68); m.material.opacity=.45*(1-k); m.scale.setScalar(1+k*2); }); marks.visible=true; { const dd=Math.hypot(caio.g.position.x-6,caio.g.position.z+4.4), near=dd<2.6; doorOpen+=((near?1:.55)-doorOpen)*.06; exitFloor.material.opacity=S.obj===2&&S.state==='play'?.18+.14*Math.sin(now/250):0; doorL.position.x=5.07-doorOpen*1.75; doorR.position.x=6.93+doorOpen*1.75; elevBtn.material.color.setHex(Math.sin(now/500)>0?0x7fffe8:0x2a6e66); } { const fresh=!S.talked||(S.ssd&&!S.lAsked); laraArrow.visible=S.state==='play'; laraArrow.position.set(lara.g.position.x,2.75+Math.sin(now/(fresh?160:400))*(fresh?.14:.05),lara.g.position.z); laraArrow.material.color.setHex(fresh?0xe8358a:0x00b7ac); laraArrow.material.opacity=fresh?1:.45; laraArrow.rotation.y=now/500; } } glints(now);
  if(S.state==='play'){ const ty=Math.atan2(caio.g.position.x-lara.g.position.x,caio.g.position.z-lara.g.position.z); if(!lara.seated)lara.g.rotation.y+=(ty-lara.g.rotation.y)*.04; drawMap(now); if(S.cap>=2)capDots(); }
  scanFrame(now); { const pb=$('pauseB'); if(pb)pb.classList.toggle('hide',!(S.state==='play'&&!$('invB').classList.contains('hide'))); }
  { const sb=$('scanB'); if(sb){ const show=S.state==='play'&&(!S.busy||!$('tut').classList.contains('hide'))&&!$('invB').classList.contains('hide'); sb.classList.toggle('hide',!show); if(show&&sb._cap!==S.cap){ sb._cap=S.cap; scanUI(); } } }
  if(S.state!=='trailer')camFollow(); const useT=S.state==='trailer'&&trailerFrame(now); if(useT){R.setRenderTarget(null);R.render(scene,tcam);} else { R.setRenderTarget(rt); R.render(scene,cam); R.setRenderTarget(null); R.render(post,pcam); } requestAnimationFrame(frame); }
requestAnimationFrame(frame);
$('scanB').onclick=e=>{ e.stopPropagation(); scan(); };
$('pauseB').onclick=e=>{ e.stopPropagation(); openPause(); };
$('pCont').onclick=()=>closePause();
$('pSave').onclick=()=>{ saveGame({done:false}); $('pSave').textContent='Jogo salvo'; setTimeout(()=>$('pSave').textContent='Salvar o jogo',1500); };
$('pQuit').onclick=()=>{ S.state=S.pausePrev||'play'; saveGame({done:false}); SS.set('theacordo.visto','1'); SS.set('theacordo.menu','1'); setTimeout(()=>location.reload(),150); };
// Voltando do Sair: vai direto ao menu, sem splash nem abertura (o som volta no primeiro toque).
if(SS.get('theacordo.menu')){ SS.del('theacordo.menu'); toTitle(); const ac=()=>{ try{ A.resume&&A.resume(); }catch(_){} removeEventListener('pointerdown',ac,true); removeEventListener('keydown',ac,true); }; addEventListener('pointerdown',ac,true); addEventListener('keydown',ac,true); }
$('pVol').oninput=e=>{ const v=e.target.value/100; if(MASTER)MASTER.gain.setTargetAtTime(v,A.currentTime,.05); try{ localStorage.setItem('theacordo.vol',v); }catch(_){} };
}
