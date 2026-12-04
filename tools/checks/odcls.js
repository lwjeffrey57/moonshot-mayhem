// odhr class timing: is the Overdrive homer call ever orange for a frame; does blue hold to the end. node odcls.js OUT up [skip|x] [shows]
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.argv[2]||'.';
(async()=>{
const MODE=process.argv[3]||'up',BR=process.argv[4]==='brawl',STEP=+(process.argv[5]||12);const W=MODE==='up'?440:956,H=MODE==='up'?956:440;
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:W,height:H},hasTouch:true,isMobile:true,deviceScaleFactor:1});p.on('pageerror',e=>console.log('ERR:',e.message));
const N=__dirname+'/node_modules/three/',R=(require('path').resolve(__dirname,'../..')+'/');
await p.route('**/*',r=>{const u=r.request().url();
 if(u.includes('three.min.js'))return r.fulfill({path:N+'build/three.min.js',contentType:'text/javascript'});
 {const m=u.match(/examples\/js\/(.*)$/);if(m)return r.fulfill({path:N+'examples/js/'+m[1],contentType:'text/javascript'});}
 if(u==='http://local.test/')return r.fulfill({path:__dirname+'/page.html',contentType:'text/html'});
 const f=decodeURIComponent(u.replace('http://local.test/','').split('?')[0]);
 if(f&&fs.existsSync(R+f)&&fs.statSync(R+f).isFile())return r.fulfill({path:R+f});
 r.abort();});
await p.addInitScript(()=>{window.__mmManual=true;});await p.goto('http://local.test/');
await p.waitForFunction('window.__mm&&__mm.MX.ready&&__mm.MX.pit&&__mm.RUN.list.length===4',{timeout:90000});
await p.waitForTimeout(9000);
const SKIP=process.argv[4]==='skip',SHOWS=process.argv[5]==='shows';const L=(...a)=>fs.appendFileSync(OUT+'/odcls.txt',a.join(' ')+'\n');
await p.evaluate(([sk,sh])=>{const m=__mm;m.renderer.render=()=>{};m.DBG.auto=true;m.DBG.shot='hr';m.newGame&&m.newGame();m.S.over=true;m.S.overOn=true;m.S.juice=1;m.S.apoG=true;m.S.odUsed=sh?{}:{rev:1,lamp:1,sat:1,earth:1};},[SKIP,SHOWS]);
let prev='',tapped=false,n=0;
for(let i=0;i<2400;i++){const s=await p.evaluate(()=>{const m=__mm;m.step(1,1/60);const e=document.getElementById('pop'),h=document.getElementById('hud');return {st:m.S.state,t:e?e.innerText.replace(/\s+/g,' ').trim().slice(0,40):'',od:h.classList.contains('odhr'),fd:!!(m.flight&&m.flight.done),fod:!!(m.flight&&m.flight.od)};});
 const k=s.st+'|'+s.t+'|'+s.od+'|'+s.fd;if(k!==prev){prev=k;L(i,s.st,JSON.stringify(s.t),'odhr='+s.od,'done='+s.fd,'f.od='+s.fod);if(++n>60)break;}
 if(SKIP&&!tapped&&s.st==='trot'){tapped=true;await p.evaluate(()=>{const c=document.querySelector('canvas');c.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));window.dispatchEvent(new KeyboardEvent('keydown',{key:' ',code:'Space',bubbles:true}));});L(i,'TAP');}
 if(s.st==='ready'&&i>200&&n>3)break;}
await b.close();})();
