#!/usr/bin/env python3
"""Gera src/js/06-teste-capitulos.js com os saves de início de capítulo (tests/saves/capN.json)."""
import json, os, glob
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
saves = {}
for f in sorted(glob.glob(f'{R}/tests/saves/cap*.json')):
    n = int(os.path.basename(f)[3:-5]); d = json.load(open(f)); d['fresh'] = True; d.pop('name', None); saves[n] = d
js = """// Teste por capítulo (só para testar; remover antes de entregar o presente).
// Abre direto um capítulo com o estado de quem chegou nele jogando, num espaço de save separado (9),
// sem mexer nas partidas 1, 2 e 3. Entrada: botão "Testar capítulo" no menu, ou link com ?cap=N / #cap=N.
const TEST_SAVES=%s;
function testCap(n){ SLOT=9; stopMenu(); $('saves').classList.add('hide'); const T=$('title'); T.style.transition='opacity .6s ease-in-out'; T.style.opacity=0;
  setTimeout(()=>{ T.classList.add('hide'); T.style.opacity=1; if(n===1){ startNew(9,'Teste capítulo 1'); return; }
    const d=JSON.parse(JSON.stringify(TEST_SAVES[n])); d.t=Date.now(); d.name='Teste capítulo '+n; S.saveName=d.name; loading(()=>continueGame(d)); },600); }
function openTestCaps(){ const P=$('saves'), L=P.querySelector('.list'); P.querySelector('h3').textContent='Testar capítulo · escolha qual'; L.innerHTML=''; click();
  [[1,'A transferência'],[2,'Todos têm segredos'],[3,'O desaparecimento'],[4,'O acordo'],[5,'A última decisão']].forEach(([n,t])=>{ const b=document.createElement('button'); b.className='slot'; b.innerHTML=`<b>Capítulo ${n}</b><span>${t}</span>`; b.onclick=()=>testCap(n); L.appendChild(b); });
  P.classList.remove('hide'); }
(()=>{ const nav=$('title').querySelector('nav'), b=document.createElement('button'); b.id='bTest'; b.textContent='Testar capítulo'; b.onclick=openTestCaps; nav.appendChild(b); })();
const TESTCAP=(()=>{ try{ const m=(location.search+location.hash).match(/cap=(\\d)/); const n=m?+m[1]:0; return n>=1&&n<=5?n:0; }catch(_){ return 0; } })();
if(TESTCAP){ const _tt=toTitle; toTitle=function(){ _tt(); if(S.state==='title'&&TESTCAP){ const n=TESTCAP; setTimeout(()=>testCap(n),300); } }; }
""" % json.dumps(saves, ensure_ascii=False, separators=(',', ':'))
open(f'{R}/src/js/06-teste-capitulos.js', 'w').write(js)
print('capítulos com save:', sorted(saves))
