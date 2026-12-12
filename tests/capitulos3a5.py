import asyncio,subprocess,time,sys
from playwright.async_api import async_playwright
srv=subprocess.Popen(['python3','-m','http.server','8770'],cwd='/tmp/t',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
CH=sys.argv[1] if len(sys.argv)>1 else 'a'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    pg=await b.new_page(viewport={'width':1100,'height':620}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8770/index.html'); await pg.wait_for_timeout(500)
    await pg.evaluate("localStorage.setItem('theacordo.tut','1')")
    await pg.click('#splash'); await pg.wait_for_timeout(800); await pg.evaluate("window.__t.endTrailer()"); await pg.wait_for_timeout(500)
    await pg.evaluate("()=>{const t=window.__t; Object.assign(t.S,{ssd:true,badge:true,bonus:true,key:true,piano:true,d1:0,d2:0,c2:{p1:1,p2:1,d7:0,d4:0,d3:0,lara:1,elisa:1,d6:0}}); t.INV.push('ssd','cracha','papel','acordo','cartao','print','registros'); document.querySelectorAll('.layer').forEach(l=>l.classList.add('hide')); t.START[3](); }")
    async def st(): return await pg.evaluate("()=>({s:window.__t.S.state,b:window.__t.S.busy,dec:!document.getElementById('dec').classList.contains('hide'),pk:!!window.__t.S.picking,dlg:!document.getElementById('dlg').classList.contains('hide'),ovl:!document.getElementById('ovl').classList.contains('hide')})")
    async def adv(n=80):
      for i in range(n):
        x=await st()
        if x['ovl']: return 'ovl'
        if x['s'] in ('intro',) or x['pk'] or (x['dlg'] and not x['dec']): await pg.keyboard.press('Enter')
        elif x['dec']: return 'dec'
        elif x['s']=='play' and not x['b']: return 'free'
        elif x['s']=='map': return 'map'
        await pg.wait_for_timeout(250)
      return 'timeout:'+str(x)
    async def choose(i): await pg.keyboard.press(str(i+1)); await pg.wait_for_timeout(700)
    async def go(k,c=None):
      await pg.evaluate("k=>{const t=window.__t,h=t.HS[k],s=h.spot||h.at; t.caio.g.position.set(s.x,0,s.z);}",k); await pg.wait_for_timeout(250)
      await pg.evaluate("k=>window.__t.act(k)",k); await pg.wait_for_timeout(300); r=await adv()
      while r=='dec' and c is not None:
        await choose(c); r=await adv()
      print(k,r); return r
    async def nextChap():
      await pg.wait_for_timeout(2000); await pg.screenshot(path=f'/tmp/t/f_map{CH}.png'); await pg.click('#bNext'); await pg.wait_for_timeout(9500+6500); print('after next',await adv(120))
    await pg.wait_for_timeout(6000); print('start',await adv(120)); await pg.screenshot(path='/tmp/t/f3a.png')
    await go('monitor',1); await go('pc'); await go('foto'); await go('lounge'); await go('proposta'); await go('proposta'); await go('cofre')
    await go('elisa'); await pg.wait_for_timeout(500); await pg.screenshot(path='/tmp/t/f3b.png')
    await pg.evaluate("()=>{window.__t.caio.g.position.set(5,0,-1.1)}"); await pg.wait_for_timeout(1200); print('ti',await adv())
    await go('servidor',0); await go('elisa',0)
    await pg.wait_for_timeout(2500); print('end3',await adv(120), await pg.evaluate("JSON.stringify(window.__t.S.c3)"))
    await nextChap(); await pg.screenshot(path='/tmp/t/f4a.png')
    r=await go('quadro'); 
    if r=='ovl': await pg.screenshot(path='/tmp/t/f4q.png'); await pg.click('#ovlX'); print('q close',await adv())
    r=await go('cofre')
    if r=='ovl':
      for k in ['1','4','0','3','OK']: await pg.click(f'#ovlB .keys button[data-k="{k}"]'); await pg.wait_for_timeout(150)
      await pg.screenshot(path='/tmp/t/f4k.png'); await pg.wait_for_timeout(1500); print('cofre',await adv())
    r=await go('pasta',1); await pg.wait_for_timeout(5000); r=await adv(120)
    while r=='dec': await choose(1); r=await adv(120)
    print('after bianca',r, await pg.evaluate("JSON.stringify(window.__t.S.c4)"))
    r=await go('quadro')
    if r=='ovl': await pg.screenshot(path='/tmp/t/f4p.png'); await pg.click('#ovlB .face.can[data-n="Bianca"]'); print('pin',await adv(120))
    print('c4',await pg.evaluate("JSON.stringify(window.__t.S.c4)"))
    await nextChap(); await pg.screenshot(path='/tmp/t/f5a.png')
    await go('d701'); await go('d702'); await go('d703'); await go('d704'); await pg.screenshot(path='/tmp/t/f5b.png')
    r=await go('pasta')
    if r=='ovl':
      for n in ['Caio','Lara','Bianca','Nina','Victor','Elisa']: await pg.click(f'#ovlB .tb button[data-n="{n}"]'); await pg.wait_for_timeout(300)
      await pg.screenshot(path='/tmp/t/f5t.png'); await pg.click('#ovlX'); 
    await pg.wait_for_timeout(1000); r=await adv(150); print('video->',r); await pg.screenshot(path='/tmp/t/f5d.png')
    print('provas',await pg.evaluate("JSON.stringify(window.__t.provas())"))
    for i in range(10):
      if r=='dec': break
      await pg.wait_for_timeout(500); r=await adv(60)
    print('final dec',r); await pg.screenshot(path='/tmp/t/f5dec.png')
    if r=='dec': await choose(int(sys.argv[2]) if len(sys.argv)>2 else 0)
    for i in range(160):
      try:
        if 'fim.html' in pg.url: break
        x=await st()
        if x['dec']: await pg.keyboard.press('1')
        elif x['dlg']: await pg.keyboard.press('Enter')
      except Exception as e: pass
      await pg.wait_for_timeout(400)
      if i==8: await pg.screenshot(path='/tmp/t/f5e.png')
    print('url',pg.url, await pg.evaluate("localStorage.getItem('theacordo.final')")); await pg.wait_for_timeout(1500); await pg.screenshot(path='/tmp/t/fim.png')
    print('ERR',errs[:6]); await b.close()
asyncio.run(main()); srv.terminate()
