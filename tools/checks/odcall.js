// OVERDRIVE CALL STYLE, CLEAN (Unity Q47): node odcall.js OUTDIR. Puts the same three calls on screen plain and then with #hud.odhr on, and crops the call. The single and the out in blue are a TRIAL: the web build only turns homers blue.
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
console.log(await p.evaluate(()=>{const m=__mm,S=m.S;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready')m.sim(1/60);m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};return S.state;}));
for(const [tag,t,s2,cls] of [['homer','GONE!','452 FT · +1 RUN','hot'],['single','SINGLE!','UP THE MIDDLE',''],['out','OUT!','FLY OUT · CF','plain']]){for(const od of [0,1]){
 await p.evaluate(([t,s2,cls,od])=>{document.getElementById('hud').classList.toggle('odhr',!!od);window.__pop(t,s2,cls,true);},[t,s2,cls,od]);await p.waitForTimeout(500);
 const q=await p.evaluate(()=>{const pop=document.getElementById('pop'),b=pop.getBoundingClientRect(),tt=pop.querySelector('.t'),ss=pop.querySelector('.s');const c=tt?getComputedStyle(tt):null;return {y:[Math.round(b.top),Math.round(b.bottom)],font:c&&c.fontSize,color:c&&c.color,shadow:c&&c.textShadow.slice(0,160),s:ss?getComputedStyle(ss).color+' | '+getComputedStyle(ss).borderTopColor:''};});
 console.log(tag,od,JSON.stringify(q));await p.screenshot({path:OUT+'/call_'+tag+'_'+od+'.jpg',type:'jpeg',quality:72,clip:{x:0,y:150,width:440,height:230}});await p.waitForTimeout(1900);}}
await b.close();})();