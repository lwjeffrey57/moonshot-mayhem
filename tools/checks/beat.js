// BEAT IT OUT AT FIRST (Unity Q43): node beat.js OUTDIR up|side safe|out. Forces the race to first (DBG.qte='beat1' on a ground ball with the bases empty), mashes Space for SAFE or does nothing for OUT, and shoots a still every 0.2 s with the camera logged. One extra still at the call from this session's trial camera (not what the game plays).
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.argv[2]||'.';
(async()=>{
const MODE=process.argv[3]||'up',WIN=process.argv[4]==='safe',STEP=+(process.argv[5]||12);const W=MODE==='up'?440:956,H=MODE==='up'?956:440;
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
console.log(await p.evaluate(()=>{try{const m=__mm,S=m.S,D=m.DBG;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready')m.sim(1/60);
 D.auto=true;D.shot='gb';D.qte='beat1';g=0;let seen=[];while(g++<60000&&S.state!=='qte'){m.sim(1/60);if(seen[seen.length-1]!==S.state)seen.push(S.state);if(S.bases&&S.bases.some(Boolean)){S.bases=[0,0,0];}}
 window.__t0=m.now();return 'state '+S.state+' kind '+(window.__QT&&window.__QT.kind)+' frames '+g+' path '+seen.slice(-8).join('>');}catch(e){return String(e.stack).slice(0,400);}}));
const TRIALS=[['A',[23.5,1.5,-25.5],[19.0,1.0,-19.2]],['B',[23.2,2.4,-23.2],[17.5,0.9,-17.5]],['C',[21.5,1.4,-26.5],[18.6,1.0,-19.0]]];
let n=0;
while(n<60){const q=await p.evaluate(([WIN])=>{const m=__mm,S=m.S;for(let k=0;k<2;k++){for(let j=0;j<6;j++)m.sim(1/60);if(WIN&&S.state==='qte'){const e=new KeyboardEvent('keydown',{code:'Space',key:' ',bubbles:true});window.dispatchEvent(e);document.dispatchEvent(new KeyboardEvent('keyup',{code:'Space',key:' ',bubbles:true}));}}
 m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};const c=m.camera,d=new m.V3();c.getWorldDirection(d);const r=v=>Math.round(v*100)/100,Q=window.__QT||{};
 const tx=id=>{const e=document.getElementById(id);if(!e||e.hidden)return '';const b=e.getBoundingClientRect();if(b.width<2||getComputedStyle(e).opacity==='0'||getComputedStyle(e).visibility==='hidden')return '';return e.innerText.replace(/\s+/g,' ').slice(0,40)+' @y'+Math.round(b.top)+'-'+Math.round(b.bottom);};
 return {t:r(m.now()-window.__t0),st:S.state,cam:[r(c.position.x),r(c.position.y),r(c.position.z)],dir:[r(d.x),r(d.y),r(d.z)],fov:r(c.fov),fill:r(Q.fill||0),run:[r(Q.rx||0),r(Q.rz||0)],pop:tx('pop'),shout:tx('shout')};},[WIN]);
 n++;const nm=String(n).padStart(3,'0');console.log(nm,JSON.stringify(q));
 await p.screenshot({path:OUT+'/beat_'+MODE+(WIN?'_safe':'_out')+'_'+nm+'.jpg',type:'jpeg',quality:60,timeout:60000});
 if(q.run[0]>17.6&&q.st==='qte'&&(globalThis.__tr=(globalThis.__tr||0)+1)<=5){for(const [tn,P,T] of TRIALS){await p.evaluate(([P,T,F])=>{const m=__mm,c=m.camera;c.position.set(P[0],P[1],P[2]);c.up.set(0,1,0);c.lookAt(T[0],T[1],T[2]);c.fov=F;c.updateProjectionMatrix();c.updateMatrixWorld(true);window.__rr.call(m.renderer,m.scene,c);},[P,T,MODE==='up'?68:42]);await p.screenshot({path:OUT+'/beat_'+MODE+(WIN?'_safe':'_out')+'_trial'+tn+'_'+globalThis.__tr+'.jpg',type:'jpeg',quality:60,timeout:60000});}}
 if(q.st!=='qte'&&n>8)break;}
await b.close();})();
