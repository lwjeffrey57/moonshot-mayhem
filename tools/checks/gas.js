// GASSED CHIP (Unity Q45): node gas.js OUTDIR up|side. Enters the pitching half (DBG.pd), drops stamina to 20 percent in the aim phase and shoots the chip, then a fresh arm for comparison.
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
const q=await p.evaluate(()=>{const m=__mm,S=m.S,P=__pd.PD;try{document.getElementById('tut').hidden=true;localStorage.setItem('mm_ptut3','1');localStorage.removeItem('mm_pchg');}catch(e){};m.DBG.pd=true;m.DBG.nodq=true;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready'){m.sim(1/60);if(S.state==='walkup')m.doSwing('contact');}S.inning=2;__pd.start(k=>{});g=0;let z=0;while(g++<9000&&z<8){m.step(1/30,1/30);if(S.state==='pduel'&&P.ph===-1)P.t=m.now()-9;z=(S.state==='pduel'&&P.ph===0&&!P.wk&&!P.gt)?z+1:0;}
 const shot=()=>{m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};};const rc=id=>{const e=document.getElementById(id);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.left),Math.round(b.top),Math.round(b.right),Math.round(b.bottom),getComputedStyle(e).opacity];};
 S.pStam=.2;for(let i=0;i<20;i++)m.step(1,1/60);shot();return {st:S.state,ph:P.ph,stam:S.pStam,g,gas:rc('pdgas'),ids:[...document.querySelectorAll('#pd *[id]')].filter(e=>{const b=e.getBoundingClientRect();return b.width>2&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity!=='0'&&!e.hidden;}).map(e=>{const b=e.getBoundingClientRect();return e.id+':'+[Math.round(b.left),Math.round(b.top),Math.round(b.right),Math.round(b.bottom)].join(',');}).join(' ')};});
console.log(JSON.stringify(q));await p.screenshot({path:OUT+'/gas_'+MODE+'.jpg',type:'jpeg',quality:70});
console.log(JSON.stringify(await p.evaluate(()=>{const m=__mm,S=m.S;S.pStam=.9;for(let i=0;i<20;i++)m.step(1,1/60);m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};const e=document.getElementById('pdgas');return {stam:S.pStam,on:e&&e.classList.contains('on')};})));await p.screenshot({path:OUT+'/fresh_'+MODE+'.jpg',type:'jpeg',quality:70});
await b.close();})();