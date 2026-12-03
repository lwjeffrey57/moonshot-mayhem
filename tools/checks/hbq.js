// HIT-BY-PITCH SHOT STILLS (Unity Q40): node hbq.js OUTDIR up|side [brawl] [framesPerStill]. Forces a hit-by-pitch (DBG.hbp), with DBG.nobrawl or DBG.brawl, and shoots a still every N frames with the camera's place, aim and lens logged.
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
console.log(await p.evaluate(BR=>new Promise(res=>{try{const m=__mm,S=m.S;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready'){m.sim(1/60);if(g%7===0&&S.state!=='ready')m.doSwing('contact');}
 m.DBG.hbp=true;if(BR)m.DBG.brawl=true;else m.DBG.nobrawl=true;S.bi=4;try{m.toReady();}catch(e){}
 g=0;while(g++<3000&&S.state!=='ready')m.sim(1/60);g=0;while(g++<3000&&S.state==='ready')m.sim(1/60);window.__t0=m.now();res('left ready -> '+S.state+' after '+g+' frames');}catch(e){res(String(e.stack).slice(0,400));}}),BR));
let n=0,last='',gone=0;
while(n<110){const q=await p.evaluate(STEP=>{const m=__mm,S=m.S;for(let k=0;k<STEP;k++)m.sim(1/60);m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};
 const c=m.camera,d=new c.position.constructor();c.getWorldDirection(d);const r=v=>Math.round(v*100)/100;
 const tx=id=>{const e=document.getElementById(id);if(!e||e.hidden)return '';const b=e.getBoundingClientRect();if(b.width<2||getComputedStyle(e).opacity==='0'||getComputedStyle(e).visibility==='hidden')return '';return e.innerText.replace(/\s+/g,' ').slice(0,60)+' @y'+Math.round(b.top)+'-'+Math.round(b.bottom);};
 return {t:r(m.now()-window.__t0),st:S.state,cam:[r(c.position.x),r(c.position.y),r(c.position.z)],dir:[r(d.x),r(d.y),r(d.z)],fov:r(c.fov),pop:tx('pop'),walk:tx('walk'),statfx:tx('statfx'),shout:tx('shout'),card:tx('card')};},STEP);
 n++;const nm=String(n).padStart(3,'0');console.log(nm,JSON.stringify(q));
 await p.screenshot({path:OUT+'/hb_'+MODE+(BR?'_br':'')+'_'+nm+'.jpg',type:'jpeg',quality:60,timeout:60000});
 if(q.st==='ready'&&n>6){if(++gone>2)break;}}
await b.close();})();
