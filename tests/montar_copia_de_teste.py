s=open('/home/claude/o-acordo/repo/docs/index.html').read()
s=s.replace('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js','./node_modules/three/build/three.module.js')
hook="window.__t={S,START,endTrailer,HS,INV,caio,loading,leaveLounge,openInv,closeInv,openSide,openPiano,closePiano,newGame,get act(){return act;},startCap2,provas,get INVx(){return INV;},fail,c2Retry,get TW(){return TW;},NPC2,c2pistas,sitLara,lara};\n"
assert s.count('let last=performance.now();')==1
s=s.replace('let last=performance.now();',hook+'let last=performance.now();')
open('/tmp/t/index.html','w').write(s)
