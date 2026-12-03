// KRAKENS PITCHING CHANGE STILLS (Unity Q32): node pcg.js W H phone|pc OUTDIR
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
const cam=()=>{const m=__mm,c=m.camera,d=new c.position.constructor();c.getWorldDirection(d);const w=document.getElementById('walk'),ws=document.getElementById('wspot');return JSON.stringify({st:m.S.state,e:+(m.now()-m.S.t).toFixed(2),pos:c.position.toArray().map(v=>+v.toFixed(2)),dir:d.toArray().map(v=>+v.toFixed(3)),fov:+c.fov.toFixed(1),pop:(document.querySelector('#pop .t')||{}).textContent+' / '+(document.querySelector('#pop .s')||{textContent:''}).textContent,popcls:document.getElementById('pop').className,walk:w?w.className+':'+w.textContent.replace(/\s+/g,' ').slice(0,80):'',wspot:ws?ws.textContent.slice(0,40):'',hud:document.getElementById('hud').className.slice(0,60),pName:m.S.pName});};
console.log(await p.evaluate(()=>new Promise(res=>{try{const m=__mm,S=m.S,D=m.DBG;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready')m.sim(1/60);const p0=S.pName;D.auto=true;D.shot='gb';D.pc=true;
 g=0;while(g++<40000&&S.state!=='pchange')m.sim(1/60);D.pc=false;res('pchange after '+g+' '+S.state+' old '+p0+' new '+S.pName);}catch(e){res(String(e.stack).slice(0,400));}})));
for(const t of [0.4,1.4,2.5,3.1,4.0,4.3,4.8]){await p.evaluate(t=>{const m=__mm;let g=0;while(g++<3000&&m.S.state==='pchange'&&m.now()-m.S.t<t)m.sim(1/60);},t);
 await p.evaluate(()=>{const m=__mm;m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};document.getElementById('pop').getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=600;});});await p.waitForTimeout(700);
 console.log(t,await p.evaluate(cam));await p.screenshot({path:`${OUT}/pcg_${PC?'pc':'ph'}_${String(t).replace('.','_')}.jpg`,type:'jpeg',quality:72,timeout:60000});}
console.log('after',await p.evaluate(()=>{const m=__mm;let g=0;while(g++<600&&m.S.state==='pchange')m.sim(1/60);return m.S.state+' '+(m.now()-m.S.t).toFixed(2);}));
await b.close();})();
