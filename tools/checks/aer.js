// AERIAL HOMER SHOTS (Unity Q44): node aer.js OUTDIR up|side. Forces each of the five aerial shots (DBG.aerial, DBG.aerK 0 to 4) and shoots stills 1.5 s, 3.6 s and 5.0 s into the shot with the camera logged.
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
console.log(await p.evaluate(()=>{const m=__mm,S=m.S;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready')m.sim(1/60);return S.state;}));
for(const K of [0,1,2,3,4]){
 const a=await p.evaluate(K=>{try{const m=__mm,S=m.S,D=m.DBG;D.auto=true;D.shot='hr';D.aerial=true;D.trail=true;D.aerK=K;D.orbit=D.sat=D.lamp=D.rev=false;let g=0;while(g++<20000&&!(m.flight&&m.flight.aerT&&!m.flight.__seen))m.step(1,1/60); /* step, not sim: the aerial shot starts in the draw tick */if(!m.flight||!m.flight.aerT)return 'no aerial, state '+S.state;m.flight.__seen=1;window.__A=m.flight.aerT;return 'aerial K '+m.flight.aerK+' tf at start '+(m.flight.aerT-m.flight.t0).toFixed(2)+' hrT '+m.flight.tr.hrT.toFixed(2)+' land '+((m.flight.tr.land&&m.flight.tr.land.t)||0).toFixed(2)+' endT '+m.flight.play.endT.toFixed(2);}catch(e){return String(e.stack).slice(0,300);}},K);
 console.log('K'+K,a);
 for(const T of [1.5,3.6,5.0]){const q=await p.evaluate(T=>{const m=__mm,S=m.S;let g=0;while(g++<3000&&m.now()-window.__A<T)m.step(1,1/60);m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};const c=m.camera,d=new m.V3();c.getWorldDirection(d);const r=v=>Math.round(v*10)/10;const B=m.ballPos&&m.ballPos();
  const tx=id=>{const e=document.getElementById(id);if(!e||e.hidden)return '';const b=e.getBoundingClientRect();if(b.width<2||getComputedStyle(e).opacity==='0'||getComputedStyle(e).visibility==='hidden')return '';return e.innerText.replace(/\s+/g,' ').slice(0,40)+' @y'+Math.round(b.top)+'-'+Math.round(b.bottom);};
  return {t:r(m.now()-window.__A),st:S.state,cam:[r(c.position.x),r(c.position.y),r(c.position.z)],dir:[Math.round(d.x*100)/100,Math.round(d.y*100)/100,Math.round(d.z*100)/100],fov:r(c.fov),ball:B?[r(B.x),r(B.y),r(B.z)]:null,pop:tx('pop'),hrft:tx('hrft'),shotg:tx('shotg')};},T);
  console.log(' K'+K,'+'+T,JSON.stringify(q));await p.screenshot({path:OUT+'/aer_'+MODE+'_K'+K+'_'+T+'.jpg',type:'jpeg',quality:60,timeout:60000});}
 console.log(await p.evaluate(()=>{const m=__mm,S=m.S;let g=0;while(g++<20000&&!(S.state==='ready'&&(!m.flight||m.flight.done)))m.sim(1/60);return 'back to '+S.state+' '+g;}));}
await b.close();})();
