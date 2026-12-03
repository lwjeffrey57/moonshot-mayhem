// ORBIT HOMER STILLS (Unity Q21): node orb.js W H phone|pc OUTDIR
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
const cam=()=>{const m=__mm,c=m.camera,F=m.flight,d=new c.position.constructor();c.getWorldDirection(d);return JSON.stringify({st:m.S.state,rev:!!(F&&F.rev),orb:!!(F&&F.orb),revOn:!!(F&&F.revOn),pos:c.position.toArray().map(v=>+v.toFixed(2)),dir:d.toArray().map(v=>+v.toFixed(3)),fov:+c.fov.toFixed(1),ball:m.ballPos().toArray().map(v=>+v.toFixed(1)),hud:document.getElementById('hud').className.slice(0,80)});};
console.log(await p.evaluate(()=>new Promise(res=>{try{const m=__mm,S=m.S,D=m.DBG;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready')m.sim(1/60);D.auto=true;D.shot='hr';D.rev=true;D.trail=true;S.over=true;S.overOn=true;S.juice=1;S.apoG=true;
 g=0;while(g++<20000&&!(m.flight&&m.flight.rev))m.sim(1/60);res('rev flight after '+g+' '+S.state);}catch(e){res(String(e.stack).slice(0,400));}})));
const fw=async n=>p.evaluate(n=>{const m=__mm;for(let k=0;k<n;k++)m.sim(1/60);},n);
const shot=async tag=>{await p.evaluate(()=>{const m=__mm;m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};});console.log(tag,await p.evaluate(cam));await p.screenshot({path:`${OUT}/orb_${PC?'pc':'ph'}_${tag}.jpg`,type:'jpeg',quality:72,timeout:60000});};
await fw(40);await shot('a_off_the_bat');await fw(55);await shot('b_leaving');await fw(40);await shot('c_leaving_late');
await p.evaluate(()=>{const m=__mm;let g=0;while(g++<600&&!(m.flight&&m.flight.revOn))m.sim(1/60);});await fw(70);await shot('d_space_early');await fw(120);await shot('e_space_mid');await fw(120);await shot('f_space_late');
await b.close();})();
