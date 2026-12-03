// MOON HOP STILL (Unity Q24): node hop.js W H phone|pc OUTDIR
// Forces a no-doubter with the trot, the named plate clip, and shoots the plate shot 1.0 s into the clip (and the extra shots for loser / mw). Logs the camera.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const [W,H]=[+process.argv[2],+process.argv[3]],PC=process.argv[4]==='pc',OUT=process.argv[5]||'.';
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage(PC?{viewport:{width:W,height:H}}:{viewport:{width:W,height:H},hasTouch:true,isMobile:true});p.on('pageerror',e=>console.log('ERR:',e.message));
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
console.log(await p.evaluate(()=>new Promise(res=>{try{const m=__mm,S=m.S,D=m.DBG;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready')m.sim(1/60);D.auto=true;D.shot='gb';D.hop=true;
 let tries=0,out='';while(tries++<12){g=0;while(g++<20000&&!(S.state==='flight'&&m.flight&&m.flight.tr))m.sim(1/60);const F=m.flight,hT=F.tr.hopT;if(hT===undefined){out+='nohop ';g=0;while(g++<3000&&S.state==='flight')m.sim(1/60);continue;}
  g=0;while(g++<2000&&S.state==='flight'&&m.now()-F.t0<hT+.5)m.sim(1/60);out+='hopT '+(+hT).toFixed(2)+' state '+S.state+' tf '+(m.now()-F.t0).toFixed(2);if(S.state==='flight')break;}
 res(out);}catch(e){res(String(e.stack).slice(0,400));}})));
await p.evaluate(()=>{const m=__mm;m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};});await p.evaluate(()=>{const A=document.getElementById('hopc').getAnimations()[0];A.pause();A.currentTime=600;}); /* the page clock jumps while the rig fast-forwards, so the call's animation is parked at 0.6 s (full size, opaque) for the picture */
console.log(await p.evaluate(()=>{const e=document.getElementById('hopc'),r=e.getBoundingClientRect(),c=getComputedStyle(e),m=__mm;return JSON.stringify({cls:e.className,rect:[r.left,r.top,r.width,r.height].map(v=>+v.toFixed(0)),fs:c.fontSize,col:c.color,stroke:c.webkitTextStroke,sh:c.textShadow,op:c.opacity,ball:m.ballPos().toArray().map(v=>+v.toFixed(2)),tag:m.flight&&m.flight.tr&&m.flight.tr.tag});}));
await p.screenshot({path:`${OUT}/hop_${PC?'pc':'ph'}.jpg`,type:'jpeg',quality:74,timeout:60000});
await b.close();})();
