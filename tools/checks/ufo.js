// THE SAUCER AFTER THE CATCH (Unity Q50): node ufo.js OUTDIR up|side. Forces the FIRST CONTACT Overdrive homer (DBG.sat + DBG.ufo) and shoots stills from the catch (satHit) to the exit.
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
console.log(await p.evaluate(()=>{const m=__mm,S=m.S,D=m.DBG;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready')m.sim(1/60);
 D.auto=true;D.shot='hr';D.sat=true;D.ufo=true;D.aerial=false;const f0=m.flight;g=0;while(g++<30000&&!(m.flight&&m.flight!==f0&&m.flight.satHit)){if(!m.flight||m.flight===f0||!m.flight.sat){S.over=true;S.overOn=true;S.juice=1;S.apoG=true;S.odUsed={};}m.step(1,1/60);}
 const F=m.flight;window.__H=F&&F.satHit;return JSON.stringify({g,st:S.state,ufo:F&&F.ufo,sat:F&&F.sat,orb:F&&F.orb&&Math.round((F.satHit-F.orb)*100)/100});}));
for(const T of [-0.6,0.1,0.5,0.9,1.25,1.5,1.75]){
 if(T<0){continue;}
 const q=await p.evaluate(T=>{const m=__mm,S=m.S;let g=0;while(g++<3000&&m.now()-window.__H<T)m.step(1,1/120);m.renderer.render=window.__rr;m.step(1,1/240);m.renderer.render=()=>{};const c=m.camera,d=new m.V3();c.getWorldDirection(d);const r=v=>Math.round(v*10)/10;const B=m.ballPos();let U=null;m.scene.traverse(o=>{});const pop=document.getElementById('pop');
  return {t:Math.round((m.now()-window.__H)*100)/100,st:S.state,cam:[r(c.position.x),r(c.position.y),r(c.position.z)],dir:[r(d.x),r(d.y),r(d.z)],fov:r(c.fov),ball:[r(B.x),r(B.y),r(B.z)],bv:m.ballVisible(),pop:pop.innerText.replace(/\s+/g,' ').slice(0,50)};},T);
 await p.waitForTimeout(350);console.log('+'+T,JSON.stringify(q));await p.screenshot({path:OUT+'/ufo_'+MODE+'_'+T+'.jpg',type:'jpeg',quality:70});}
await b.close();})();