import asyncio,subprocess,time,json
from playwright.async_api import async_playwright
srv=subprocess.Popen(['python3','-m','http.server','8771'],cwd='/tmp/t',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    pg=await b.new_page(viewport={'width':1100,'height':620}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8771/index.html'); await pg.wait_for_timeout(500)
    await pg.evaluate("localStorage.clear(); localStorage.setItem('theacordo.tut','1')")
    await pg.click('#splash'); await pg.wait_for_timeout(800); await pg.evaluate("window.__t.endTrailer()"); await pg.wait_for_timeout(800)
    st=lambda: pg.evaluate("()=>({s:__t.S.state,b:__t.S.busy,cap:__t.S.cap,dlg:!document.getElementById('dlg').classList.contains('hide'),dec:!document.getElementById('dec').classList.contains('hide'),pk:!!__t.S.picking,txt:document.getElementById('dText').textContent})")
    log=[]
    async def drain(pick=0,maxn=80):
      for _ in range(maxn):
        x=await st()
        if x['pk']: await pg.keyboard.press('Enter'); await pg.wait_for_timeout(500); continue
        if x['dec']:
          bs=await pg.query_selector_all('#dOpts button')
          if bs: log.append('DEC '+await pg.inner_text('#dQ')); await bs[min(pick,len(bs)-1)].click(); await pg.wait_for_timeout(1700); continue
          await pg.wait_for_timeout(300); continue
        if x['dlg']:
          log.append(x['txt'][:70]); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(120); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(150); continue
        if x['s']=='play' and not x['b']: return x
        await pg.wait_for_timeout(300)
      return await st()
    # new game
    await pg.evaluate("document.getElementById('bNew').click()"); 
    shot=0
    for _ in range(90):
      x=await st()
      if x['s']=='phone' and shot<2:
        await pg.wait_for_timeout(2300); await pg.screenshot(path=f'/tmp/t/n_phone{shot}.png'); shot+=1
      if x['s']=='play' and not x['b'] and not x['dlg']: break
      await pg.keyboard.press('Enter'); await pg.wait_for_timeout(400)
    await pg.screenshot(path='/tmp/t/n_lounge.png')
    print('start',await st())
    async def act(k):
      await pg.evaluate(f"()=>{{const h=__t.HS['{k}']; __t.caio.g.position.set(h.spot?h.spot.x:h.at.x,0,h.spot?h.spot.z:h.at.z); __t.act('{k}');}}"); await pg.wait_for_timeout(300)
    await act('lara'); print('lara',await drain(0))
    await act('coffee'); x=await st(); print('coffee:',x['txt']); await drain()
    await act('piano'); await pg.wait_for_timeout(500); print('piano state',(await st())['s']); await pg.screenshot(path='/tmp/t/n_piano.png')
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
    await act('marks'); await pg.wait_for_timeout(500); print('side',(await st())['s']); await pg.screenshot(path='/tmp/t/n_side.png')
    for h in ['planta','fresta','arranhoes','fresta','fresta']:
      await pg.click(f'#sscene .hs[data-h="{h}"]',force=True); await pg.wait_for_timeout(300); print(' ',h,'->',(await pg.inner_text('#smsg'))[:80])
    print('after ssd',await drain()); print('ssd',await pg.evaluate("__t.S.ssd"), 'used',await pg.evaluate("JSON.stringify(__t.S.used)"))
    # glint check
    await pg.wait_for_timeout(600)
    # inventory + inspect
    await pg.keyboard.press('i'); await pg.wait_for_timeout(400)
    box=await pg.evaluate("(()=>{const r=document.getElementById('invX').getBoundingClientRect();return [r.width,r.height]})()"); print('invX',box)
    await pg.screenshot(path='/tmp/t/n_inv.png')
    await pg.click('#slots div[data-i="ssd"]'); await pg.wait_for_timeout(600); await pg.mouse.move(300,200); await pg.wait_for_timeout(300)
    await pg.screenshot(path='/tmp/t/n_insp.png'); print('insp',await pg.evaluate("__t.S.insp"))
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
    print('after inv',await st())
    # exit, then try to talk during leaving
    await act('exit'); x=await drain(0); print('after exit',x)
    await act('lara'); print('lara during leaving',await st())
    for _ in range(30):
      if not await pg.evaluate("document.getElementById('map').classList.contains('hide')"): break
      await pg.wait_for_timeout(500)
    await pg.wait_for_timeout(9000); await pg.screenshot(path='/tmp/t/n_map.png')
    await pg.evaluate("document.getElementById('bNext').click(); document.getElementById('bNext').click();"); await pg.wait_for_timeout(300)
    await pg.evaluate("document.getElementById('bNext').click()")
    for i in range(12):
      await pg.wait_for_timeout(2000); x=await st(); print(' t',i,x['s'],x['cap'])
    print('cap after next',await st(), await pg.inner_text('#chap2 .ct') if await pg.query_selector('#chap2 .ct') else '')
    await pg.screenshot(path='/tmp/t/n_c2.png')
    print('\n'.join(log[:60])); print('ERRS',errs); await b.close()
asyncio.run(main()); srv.terminate()
