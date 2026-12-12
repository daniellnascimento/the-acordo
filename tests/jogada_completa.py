"""Jogada completa, do Novo jogo ao final, como um jogador faria.

Passa pelos 5 capítulos usando os botões reais entre capítulos (Próximo capítulo),
recarrega a página no meio (Continuar) para checar que capítulo fechado não volta,
testa a zona restrita do capítulo 3, o X do quadro no capítulo 4 e registra
qualquer erro de JavaScript, travamento ou tela fora do esperado.

Uso: python3 jogada_completa.py [final]   (final: 0 = entregar, 1 = guardar, 2 = aceitar a proposta)
"""
import asyncio, subprocess, time, sys, json
from playwright.async_api import async_playwright

PORT = 8781
ROOT = '/tmp/t'
FINAL = int(sys.argv[1]) if len(sys.argv) > 1 else 0
START = int(sys.argv[2]) if len(sys.argv) > 2 else 1
PROBLEMAS = []
LOG = []

def nota(msg):
    print(msg, flush=True); LOG.append(msg)

def problema(msg):
    print('!! ' + msg, flush=True); PROBLEMAS.append(msg)

VISTO = set()
async def main():
    srv = subprocess.Popen(['python3', '-m', 'http.server', str(PORT)], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 1280, 'height': 720})
        erros = []
        pg.on('pageerror', lambda e: erros.append(str(e)))
        await pg.goto(f'http://localhost:{PORT}/index.html'); await pg.wait_for_timeout(600)
        await pg.evaluate("localStorage.clear(); localStorage.setItem('theacordo.v','4'); localStorage.setItem('theacordo.tut','1')")

        async def st():
            return await pg.evaluate("""()=>({s:__t.S.state,b:__t.S.busy,cap:__t.S.cap,
              dlg:!document.getElementById('dlg').classList.contains('hide'), dec:!document.getElementById('dec').classList.contains('hide'),
              pk:!!__t.S.picking, ovl:!document.getElementById('ovl').classList.contains('hide'),
              map:!document.getElementById('map').classList.contains('hide'), fail:!document.getElementById('fail').classList.contains('hide'),
              ph:!document.getElementById('phone').classList.contains('hide'), txt:document.getElementById('dText').textContent})""")

        async def adv(escolha=0, n=200):
            """Avança falas, celular e itens. Para quando o jogador fica livre, num painel, no mapa ou numa decisão."""
            for _ in range(n):
                x = await st()
                if x['fail']: return 'fail'
                if x['map'] and x['s'] == 'map': return 'map'
                if x['ovl']: return 'ovl'
                if x['s'] in ('piano', 'piano2'): return 'painel'
                if x['dec']:
                    bs = await pg.query_selector_all('#dOpts button')
                    if bs:
                        q = await pg.inner_text('#dQ'); nota(f'   decisão: {q} -> opção {min(escolha, len(bs)-1)+1}')
                        
                        try: await bs[min(escolha, len(bs)-1)].click(timeout=3000)
                        except Exception: nota("   (a decisão fechou sozinha: o relógio acabou)")
                        await pg.wait_for_timeout(1500); continue
                if x['ph']:
                    if await pg.evaluate("!!document.querySelector('#phone .bb.vn')"): VISTO.add('audio_no_celular')
                    await pg.wait_for_timeout(700); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(500); continue
                if x['pk'] or x['dlg'] or x['s'] in ('intro', 'cut'):
                    await pg.keyboard.press('Enter'); await pg.wait_for_timeout(120); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(160); continue
                if x['s'] == 'play' and not x['b']: return 'livre'
                await pg.wait_for_timeout(300)
            x = await st(); problema(f'travou esperando: {x}'); return 'travou'

        async def usar(k, escolha=0, esperado=None):
            ok = await pg.evaluate("k=>!!__t.HS[k]&&__t.HS[k].on()", k)
            if not ok:
                problema(f'cap {(await st())["cap"]}: ponto "{k}" indisponível quando o jogador iria usar'); return 'off'
            await pg.evaluate("k=>{const h=__t.HS[k],s=h.spot||h.at; __t.caio.g.position.set(s.x,0,s.z); __t.act(k);}", k)
            await pg.wait_for_timeout(350); r = await adv(escolha)
            nota(f'  {k} -> {r}')
            if esperado and r != esperado: problema(f'"{k}" terminou em {r}, esperado {esperado}')
            return r

        async def proximo_capitulo(n):
            for _ in range(40):
                if (await st())['map']: break
                await pg.wait_for_timeout(500); await adv()
            await pg.wait_for_timeout(7000)
            await pg.screenshot(path=f'{ROOT}/jg_mapa{n-1}.png')
            sv = await pg.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('theacordo.save.')).map(k=>localStorage.getItem(k)).find(v=>JSON.parse(v).cap==%d)" % n)
            if sv: open(f'{ROOT}/save_cap{n}.json','w').write(sv)
            t0 = time.time(); await pg.click('#bNext')
            for _ in range(80):
                x = await st()
                if x['cap'] == n and x['s'] in ('intro', 'play', 'cut', 'chap2'): break
                await pg.wait_for_timeout(250)
            nota(f'== capítulo {n}: carregou em {time.time()-t0:.1f}s')
            if time.time() - t0 > 6: problema(f'carregamento do capítulo {n} demorou {time.time()-t0:.1f}s')
            r = await adv(); x = await st()
            if x['cap'] != n: problema(f'esperava capítulo {n}, veio {x["cap"]}')
            return r

        await pg.click('#splash'); await pg.wait_for_timeout(900); await pg.evaluate('__t.endTrailer()'); await pg.wait_for_timeout(600)
        if START > 1 and False:
            await pg.click('#bTest'); await pg.wait_for_timeout(400); await pg.click(f'#saves .slot:nth-child({START})'); t0 = time.time()
            for _ in range(80):
                x = await st()
                if x['cap'] == START and x['s'] in ('intro', 'play', 'cut', 'chap2'): break
                await pg.wait_for_timeout(250)
            nota(f'== capítulo {START} pelo Testar capítulo: carregou em {time.time()-t0:.1f}s'); await adv()
        if START <= 1:
            # ---------- capítulo 1 ----------
            t0 = time.time(); await pg.evaluate("document.getElementById('bNew').click()"); await pg.wait_for_timeout(500)
            await pg.screenshot(path=f'{ROOT}/jg_saves.png')
            await pg.click('#saves .slot'); await pg.wait_for_timeout(300); await pg.fill('#saveName', 'Teste do Claude'); await pg.screenshot(path=f'{ROOT}/jg_nome.png'); await pg.click('#saveGo')
            viu_celular = False
            for _ in range(120):
                x = await st()
                if x['ph'] and not viu_celular:
                    viu_celular = True; await pg.wait_for_timeout(2200); await pg.screenshot(path=f'{ROOT}/jg_celular.png')
                if x['s'] == 'play' and not x['b'] and not x['dlg']: break
                await pg.keyboard.press('Enter'); await pg.wait_for_timeout(350)
            nota(f'== capítulo 1 começou ({time.time()-t0:.0f}s, celular na abertura: {viu_celular})')
            if not viu_celular: problema('abertura sem o celular')
            if 'msg' not in await pg.evaluate('__t.INVx'): problema('mensagem anônima não entrou no inventário')
            await pg.screenshot(path=f'{ROOT}/jg_lounge.png')
            # arranhões visíveis desde o começo
            if not await pg.evaluate('__t.SC!==undefined'): pass
            # foto e função no diálogo
            await usar('lara')
            # modo análise: duas vezes por capítulo, a terceira é negada
            for i in range(3):
                await pg.keyboard.press(' '); await pg.wait_for_timeout(700)
                sc = await pg.evaluate("[document.body.classList.contains('scan'), document.querySelectorAll('#scanL i.r,#scanL i.y,#scanL i.b').length, [...document.querySelectorAll('#scanL i')].filter(d=>d.style.display!=='none').map(d=>d.className).join(',')]")
                nota(f'  análise {i+1}: ativa={sc[0]} pontos={sc[1]} ({sc[2]})')
                if i == 0: await pg.screenshot(path=f'{ROOT}/jg_analise.png')
                if i < 2 and not sc[0]: problema(f'análise {i+1} não ligou')
                if i == 2 and sc[0]: problema('terceira análise não deveria ligar')
                await pg.wait_for_timeout(3700)
            # clicar no chão da cozinha: anda até lá, não trava
            await pg.evaluate("()=>{__t.caio.g.position.set(2,0,0.5)}"); await pg.wait_for_timeout(300)
            xy = await pg.evaluate("(()=>{const v=new __t.caio.g.position.constructor(4.5,0,0.3).project(__t.cam);return [(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]})()")
            await pg.mouse.click(xy[0], xy[1]); await pg.wait_for_timeout(2600)
            pos = await pg.evaluate("[__t.caio.g.position.x,__t.caio.g.position.z,__t.S.busy]")
            nota(f'  clique no chão da cozinha: Caio em ({pos[0]:.1f},{pos[1]:.1f}), ocupado={pos[2]}')
            if abs(pos[0]-4.5) > .6 or abs(pos[1]-0.3) > .6: problema(f'clique no chão da cozinha não levou o Caio até lá: {pos}')
            await adv()
            xy = await pg.evaluate("(()=>{const v=new __t.caio.g.position.constructor(4.4,1.05,2.4).project(__t.cam);return [(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]})()")
            await pg.mouse.click(xy[0], xy[1]); await pg.wait_for_timeout(2200)
            dl = await pg.evaluate("!document.getElementById('dlg').classList.contains('hide')")
            nota(f'  tocar no balcão da cozinha abriu a interação: {dl}')
            if not dl: problema('tocar no balcão da cozinha não interagiu')
            await adv()
            await pg.mouse.click(xy[0], xy[1]); await pg.wait_for_timeout(1200)
            dl = await pg.evaluate("!document.getElementById('dlg').classList.contains('hide')")
            nota(f'  tocar de novo, já parado no balcão, interagiu: {dl}')
            if not dl: problema('parado em cima do ponto, o toque não interagiu (travado)')
            await adv()
            await usar('coffee'); await usar('marks')
            for h in ['arranhoes', 'fresta', 'fresta']:
                await pg.click(f'#sscene .hs[data-h="{h}"]', force=True); await pg.wait_for_timeout(300)
            await adv()
            if not await pg.evaluate('__t.S.ssd'): problema('SSD não foi encontrado pela lateral do piano')
            await usar('piano'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300); await adv()
            await usar('exit', 0)

        if START <= 2:
            # ---------- capítulo 2 ----------
            await (proximo_capitulo(2) if START < 2 else asyncio.sleep(0))
            await pg.screenshot(path=f'{ROOT}/jg_c2.png')
            t_ini = await pg.evaluate('__t.S.c2.t'); nota(f'  relógio dos sócios: {t_ini:.0f}s')
            await usar('alarme', 0); await pg.wait_for_timeout(1500)
            r = await pg.evaluate("(__t.act('nina'), !document.getElementById('dlg').classList.contains('hide'))")
            if r: problema('depois do alarme ainda dá pra puxar conversa com a Nina')
            await pg.wait_for_timeout(5500)
            vis = await pg.evaluate("['bianca','nina','elisa'].map(k=>__t.NPC2[k].g.visible)")
            nota(f'  depois do alarme, visíveis (bianca, nina, elisa): {vis}'); await pg.screenshot(path=f'{ROOT}/jg_c2_alarme.png')
            if any(vis): problema('alguém não saiu pela porta de emergência')
            await usar('cartao'); await usar('impressora')
            p = await pg.evaluate('__t.c2pistas()'); t2 = await pg.evaluate('__t.S.c2.t'); nota(f'  pistas: {p}, relógio: {t2:.0f}s')
            await pg.wait_for_timeout(18000); await adv()
            for k in ['mesa', 'lara', 'bianca', 'nina', 'elisa']:
                r = await usar(k, 1 if k == 'nina' else 0)
                if r == 'map': break
            r = await adv()

            # ---------- recarregar no mapa: Continuar deve abrir o capítulo 3 do zero ----------
            for _ in range(40):
                if (await st())['map']: break
                await pg.wait_for_timeout(500); await adv()
            save = await pg.evaluate("localStorage.getItem('theacordo.save.'+(%d>1?9:1))" % START + "")
            if START > 1: await pg.evaluate("v=>localStorage.setItem('theacordo.save.1',v)", save)
            open(f'{ROOT}/save_cap3.json','w').write(save)
            nota(f'  save ao fechar o cap 2: {json.loads(save).get("cap")} fresh={json.loads(save).get("fresh")}')
            await pg.reload(); await pg.wait_for_timeout(800)
            await pg.click('#splash'); await pg.wait_for_timeout(900); await pg.evaluate('__t.endTrailer()'); await pg.wait_for_timeout(600)
            await pg.evaluate("document.getElementById('bCont').click()"); await pg.wait_for_timeout(500)
            await pg.screenshot(path=f'{ROOT}/jg_continuar.png'); nota('  saves na tela: ' + str(await pg.evaluate("[...document.querySelectorAll('#saves .slot b')].map(b=>b.textContent)")))
            await pg.click('#saves .slot'); await pg.wait_for_timeout(2500)
            for _ in range(60):
                x = await st()
                if x['s'] in ('play',) and not x['b']: break
                await adv(); await pg.wait_for_timeout(300)
            x = await st(); nota(f'== depois de Continuar: capítulo {x["cap"]}, mapa visível: {x["map"]}')
            if x['cap'] != 3 or x['map']: problema(f'Continuar depois do cap 2 foi para cap {x["cap"]} (mapa {x["map"]}) em vez do cap 3 do zero')

        if START <= 3:
            # ---------- capítulo 3 ----------
            await pg.screenshot(path=f'{ROOT}/jg_c3.png')
            # zona restrita antes da hora: anda até a porta da sala do Victor e espera
            await pg.evaluate("()=>{__t.caio.g.position.set(-5,0,-2.0)}")
            on = False
            for _ in range(10):
                await pg.wait_for_timeout(400); await adv()
                await pg.evaluate("()=>{if(__t.caio.g.position.z>-2.5)__t.caio.g.position.set(-5,0,-2.0)}")
                on = await pg.evaluate("document.getElementById('wanted').classList.contains('on')")
                if on: break
            await pg.screenshot(path=f'{ROOT}/jg_c3_alerta.png')
            nota(f'  alerta de área restrita aceso: {on}')
            if not on: problema('zona restrita do Victor não acendeu o alerta')
            await pg.wait_for_timeout(3500); await adv()
            z = await pg.evaluate("__t.caio.g.position.z"); nota(f'  depois do alerta, Caio em z={z:.1f}')
            if z > -3.0: problema('Caio não foi tirado da zona restrita')
            await usar('monitor', 1); await usar('pc')
            await usar('foto')
            r = await usar('cortica')
            if r == 'ovl':
                for i in [2, 3, 0]:
                    await pg.click(f'#ovlB .pn[data-i="{i}"]'); await pg.wait_for_timeout(200)
                await pg.screenshot(path=f'{ROOT}/jg_c3_cortica.png'); await pg.click('#ovlX'); await pg.wait_for_timeout(300); await adv()
            # cofre: um erro, depois o código certo (sobram tentativas)
            r = await usar('cofre')
            if r == 'ovl':
                for k in ['1', '2', '3', '4', 'OK']:
                    await pg.click(f'#ovlB .keys button[data-k="{k}"]'); await pg.wait_for_timeout(120)
                msg = await pg.inner_text('#kpM'); nota(f'  cofre, 1º erro: {msg}')
                await pg.screenshot(path=f'{ROOT}/jg_c3_cofre.png')
                for k in ['1', '4', '0', '3', 'OK']:
                    await pg.click(f'#ovlB .keys button[data-k="{k}"]'); await pg.wait_for_timeout(120)
                await pg.wait_for_timeout(1500); await adv()
                if not await pg.evaluate('__t.S.safeOpen'): problema('cofre não abriu com 1403 no capítulo 3')
            # quadro de força: trancado, chave atrás do extintor, disjuntores D1 a D4 (câmeras e fechaduras), depois religar
            for k in ['pt1', 'pt2', 'pt3', 'pt4']: await usar(k)
            r = await usar('forca')
            if r == 'ovl':
                for i, dgt in enumerate([2, 9, 0, 6]):
                    for _ in range(dgt): await pg.click(f'#cdW button[data-i="{i}"][data-d="1"]')
                await pg.screenshot(path=f'{ROOT}/jg_c3_cadeado.png')
                await pg.click('#cdGo'); await pg.wait_for_timeout(1400)
                if not await pg.evaluate("!!__t.S.c3.cadeado"): problema('cadeado do quadro não abriu com 2906')
                r = 'ovl' if await pg.evaluate("!document.getElementById('ovl').classList.contains('hide')") else 'livre'
            if r == 'ovl':
                for i in [0, 1, 2, 3]:
                    await pg.click(f'#ovlB .sw[data-i="{i}"]'); await pg.wait_for_timeout(150)
                await pg.screenshot(path=f'{ROOT}/jg_c3_forca.png')
                await pg.click('#fcGo'); await pg.wait_for_timeout(600); await adv()
                st3 = await pg.evaluate("[__t.S.c3.camOff>performance.now(), !!__t.S.c3.fech, __t.SC.c3.doors.ti.open]")
                nota(f'  quadro: câmeras desligadas={st3[0]}, fechaduras={st3[1]}, porta da TI aberta={st3[2]}')
                await pg.screenshot(path=f'{ROOT}/jg_c3_camoff.png')
                if not (st3[0] and st3[1] and st3[2]): problema('quadro de força não desligou câmeras e fechaduras')
                await usar('forca')
                st4 = await pg.evaluate("[__t.S.c3.forcaOn, __t.S.c3.camOff>performance.now(), __t.SC.c3.doors.ti.open]")
                nota(f'  depois de religar: ligado={st4[0]}, câmeras off={st4[1]}, TI aberta={st4[2]}')
                if st4[0] or st4[1]: problema('religar o quadro não voltou as câmeras')
            await usar('lounge')
            await usar('elisa')
            stealth = await pg.evaluate('__t.S.c3.stealth')
            nota(f'  fase das câmeras: {bool(stealth)}')
            await pg.evaluate("()=>{__t.caio.g.position.set(5,0,-1.1)}"); await pg.wait_for_timeout(1400); await adv()
            await usar('servidor', 0); await usar('elisa', 0)
            await pg.wait_for_timeout(2500); await adv()
            # o capítulo só fecha saindo pela porta da frente
            if await pg.evaluate("!!__t.S.c3.ready"): await usar('saida')
            else: problema('capítulo 3 não liberou a saída pela porta')

        if START <= 4:
            # ---------- capítulo 4 ----------
            await (proximo_capitulo(4) if START < 4 else asyncio.sleep(0))
            r = await usar('quadro')
            if r == 'ovl':
                await pg.screenshot(path=f'{ROOT}/jg_c4_quadro.png')
                box = await pg.evaluate("(()=>{const r=document.getElementById('ovlX').getBoundingClientRect();return [r.width,r.height,r.top]})()")
                nota(f'  X do quadro: {box}')
                await pg.click('#ovlX'); await pg.wait_for_timeout(500)
                if not await pg.evaluate("document.getElementById('ovl').classList.contains('hide')"): problema('X do quadro não fechou o painel')
                await adv()
            r = await usar('cofre')
            if r == 'ovl':
                for k in ['1', '4', '0', '3', 'OK']:
                    await pg.click(f'#ovlB .keys button[data-k="{k}"]'); await pg.wait_for_timeout(150)
                await pg.wait_for_timeout(1500); await adv()
            r = await usar('pasta', 1); await pg.wait_for_timeout(5000); await adv(1)
            r = await usar('quadro')
            if r == 'ovl':
                await pg.click('#ovlB .face.can[data-n="Bianca"]'); await adv()

        if START <= 5:
            # ---------- capítulo 5 ----------
            await (proximo_capitulo(5) if START < 5 else asyncio.sleep(0))
            await usar('quadro5')
            r = await usar('banco')
            if r == 'ovl':
                for i, dgt in enumerate([2, 1, 4]):
                    for _ in range(dgt): await pg.click(f'#cdW button[data-i="{i}"][data-d="1"]')
                await pg.click('#cdGo'); await pg.wait_for_timeout(1200)
                if not await pg.evaluate("!!__t.S.c5.open"): problema('banco do piano não abriu com 214')
                await adv()
            r = await usar('pasta')
            if r == 'ovl':
                for n in ['Caio', 'Lara', 'Bianca', 'Nina', 'Victor', 'Elisa']:
                    await pg.click(f'#ovlB .tb button[data-n="{n}"]'); await pg.wait_for_timeout(250)
                await pg.click('#ovlX')
            nota(f'  provas: {await pg.evaluate("JSON.stringify(__t.provas())")}')
            for _ in range(30):
                try: r = await adv(FINAL)
                except Exception: pass
                if 'fim.html' in pg.url: break
                await pg.wait_for_timeout(400)
            for _ in range(160):
                if 'fim.html' in pg.url: break
                try:
                    x = await st()
                    if x['dec']: await pg.keyboard.press(str(FINAL + 1))
                    elif x['dlg'] or x['ph']: await pg.keyboard.press('Enter')
                except Exception: pass
                await pg.wait_for_timeout(400)
            nota(f'  áudio do Victor apareceu no celular: {"audio_no_celular" in VISTO}')
            if 'audio_no_celular' not in VISTO: problema('áudio do Victor não apareceu no celular')
            nota(f'== final: {pg.url.split("/")[-1]} {await pg.evaluate("localStorage.getItem(`theacordo.final`)")}')
            if 'fim.html' not in pg.url: problema('não chegou na tela de créditos')
            await pg.wait_for_timeout(1500); await pg.screenshot(path=f'{ROOT}/jg_fim.png')
        await b.close()
    srv.terminate()
    for e in erros: problema('erro de JavaScript: ' + e)
    print('\n==== RESUMO ====')
    print('problemas:', len(PROBLEMAS))
    for p_ in PROBLEMAS: print(' -', p_)

asyncio.run(main())
