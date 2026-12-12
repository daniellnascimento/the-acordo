import asyncio,subprocess,time,sys
from playwright.async_api import async_playwright
srv=subprocess.Popen(['python3','-m','http.server','8773'],cwd='/tmp/t',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    pg=await b.new_page(viewport={'width':1100,'height':620}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8773/index.html'); await pg.wait_for_timeout(500)
    await pg.evaluate("localStorage.clear(); localStorage.setItem('theacordo.tut','1')")
    await pg.click('#splash'); await pg.wait_for_timeout(800); await pg.evaluate("window.__t.endTrailer()"); await pg.wait_for_timeout(500)
    st=lambda: pg.evaluate("()=>({s:__t.S.state,b:__t.S.busy,dlg:!document.getElementById('dlg').classList.contains('hide'),dec:!document.getElementById('dec').classList.contains('hide'),pk:!!__t.S.picking,txt:document.getElementById('dText').textContent,t:__t.S.c2&&__t.S.c2.t,pis:__t.c2pistas()})")
    log=[]
    async def drain(pick=0,maxn=120):
      for _ in range(maxn):
        x=await st()
        if x['s']=='fail': return x
        if x['pk']: await pg.keyboard.press('Enter'); await pg.wait_for_timeout(500); continue
        if x['dec']:
          bs=await pg.query_selector_all('#dOpts button')
          if bs: log.append('DEC '+await pg.inner_text('#dQ')); await bs[min(pick,len(bs)-1)].click(); await pg.wait_for_timeout(1700); continue
          await pg.wait_for_timeout(300); continue
        if x['dlg']: log.append(x['txt'][:70]); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(100); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(150); continue
        if x['s']=='play' and not x['b']: return x
        await pg.wait_for_timeout(300)
      return await st()
    async def act(k,pick=0):
      await pg.evaluate(f"()=>{{const h=__t.HS['{k}']; const sp=h.spot||h.at; __t.caio.g.position.set(sp.x,0,sp.z); __t.act('{k}');}}"); await pg.wait_for_timeout(300); return await drain(pick)
    await pg.evaluate("()=>{const t=window.__t; Object.assign(t.S,{ssd:true,badge:true,bonus:true,key:true,piano:true,d1:0,d2:0,cap:1}); t.INVx.push('msg','ssd','cracha','papel','chave'); document.querySelectorAll('.layer').forEach(l=>l.classList.add('hide')); t.START[2](); }")
    for _ in range(80):
      x=await st()
      if x['s']=='play' and x['t'] is not None: break
      await pg.keyboard.press('Enter'); await pg.wait_for_timeout(400)
    print('start',await drain()); await pg.screenshot(path='/tmp/t/c2_hud.png')
    # A: desk caught
    x=await act('cartao',1); print('desk',x['s']); await pg.wait_for_timeout(3500); await pg.screenshot(path='/tmp/t/c2_fail.png')
    await pg.click('#failBtn'); await pg.wait_for_timeout(600); print('after retry desk',await drain())
    # B: timer fail
    await pg.evaluate("__t.S.c2.t=1.5"); await pg.wait_for_timeout(2500); x=await drain(); print('timer',x['s'])
    await pg.wait_for_timeout(3500); await pg.click('#failBtn'); await pg.wait_for_timeout(600); x=await drain(); print('after retry chapter',x, await pg.evaluate("__t.INVx.join(',')"))
    # C: alarm path
    x=await act('alarme',0); await pg.wait_for_timeout(2500); await pg.screenshot(path='/tmp/t/c2_alarm.png'); print('alarm vis bianca',await pg.evaluate("__t.NPC2.bianca.g.visible"), 'away', await pg.evaluate("__t.S.c2.awayUntil>performance.now()"))
    x=await act('cartao'); print('card',await pg.evaluate("__t.S.c2.cartao"))
    x=await act('impressora'); print('pistas',x['pis'])
    await pg.wait_for_timeout(26000); x=await drain(); print('back',await pg.evaluate("__t.NPC2.bianca.g.visible"),x)
    for k in ['mesa','lara','bianca','nina','elisa']:
      x=await act(k,0 if k!='nina' else 1); print(k,x['s'],x['pis'],await pg.evaluate("JSON.stringify({s:__t.S.c2.socios,d4:__t.S.c2.d4,end:__t.S.c2.end})"))
    x=await drain()
    for _ in range(40):
      if not await pg.evaluate("document.getElementById('map').classList.contains('hide')"): break
      await pg.wait_for_timeout(500); await drain()
    print('map shown', not await pg.evaluate("document.getElementById('map').classList.contains('hide')"))
    await pg.wait_for_timeout(6000); await pg.screenshot(path='/tmp/t/c2_map.png')
    print('\n'.join(log[-30:])); print('ERRS',errs); await b.close()
asyncio.run(main()); srv.terminate()
