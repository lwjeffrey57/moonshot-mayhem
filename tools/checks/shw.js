// OVERDRIVE HOMER AND SHOW STILLS (Unity Q26 to Q28): node shw.js W H phone|pc sat|earth|lamp|chase|aerial|sky OUTDIR t1,t2,...  (seconds after contact; logs camera, ball size on screen)
// Forces a no-doubter with the trot, the named plate clip, and shoots the plate shot 1.0 s into the clip (and the extra shots for loser / mw). Logs the camera.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const [W,H]=[+process.argv[2],+process.argv[3]],PC=process.argv[4]==='pc',CLIP=process.argv[5],OUT=process.argv[6]||'.';
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage(PC?{viewport:{width:W,height:H}}:{viewport:{width:W,height:H},hasTouch:true,isMobile:true,deviceScaleFactor:3});p.on('pageerror',e=>console.log('ERR:',e.message));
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
const TIMES=(process.argv[7]||'0.6,1.3,2.6').split(',').map(Number);
const cam=()=>{const m=__mm,c=m.camera,F=window.__F,B=m.ballPos(),bl=window.__ball,dc=c.position.distanceTo(B),v=B.clone().project(c),H=innerHeight,W=innerWidth,sc=bl?bl.scale.x:1,px=2*.05*sc/(2*dc*Math.tan(c.fov*Math.PI/360))*H;
 return JSON.stringify({tf:+(m.now()-F.t0).toFixed(2),st:m.S.state,ft:Math.round(F.play.dist*3.281),fl:['lamp','lampHit','orbit','orb','sat','satHit','rev','trailCam','aerial','sky','admire','ufo','lamp','apollo'].filter(k=>F[k]).join(','),pos:c.position.toArray().map(v=>+v.toFixed(1)),fov:+c.fov.toFixed(1),ball:B.toArray().map(v=>+v.toFixed(1)),vis:bl?bl.visible:null,dc:+dc.toFixed(1),ballScale:+sc.toFixed(2),ballPx:+px.toFixed(1),sx:Math.round((v.x*.5+.5)*W),sy:Math.round((-v.y*.5+.5)*H),hud:document.getElementById('hud').className.slice(0,60),pop:(document.querySelector('#pop .t')||{}).textContent,bdg:document.getElementById('bdg').className+':'+(document.querySelector('#bdg b')||{}).textContent});};
console.log(await p.evaluate(([K])=>new Promise(res=>{try{const m=__mm,S=m.S,D=m.DBG;window.__rr=m.renderer.render;m.renderer.render=()=>{};let tries=0,out='';
 while(tries++<14){m.newGame();let g=0;while(g++<3000&&S.state!=='ready')m.sim(1/60);D.auto=true;D.shot='hr';D.trail=true;S.over=true;S.overOn=true;S.juice=1;S.apoG=true;D.orbit=D.sat=D.lamp=D.rev=false;D.aerial=false;D.sky=false;
  if(K==='sat')D.sat=true;else if(K==='lamp')D.lamp=true;else if(K==='earth')D.orbit=true;else{S.odUsed={rev:1,lamp:1,sat:1,earth:1};D.admire='';if(K==='aerial')D.aerial=true;if(K==='sky')D.sky=true;}
  g=0;while(g++<20000&&!(S.state==='flight'&&m.flight&&m.flight.play&&m.flight.play.type==='hr'))m.sim(1/60);const F=m.flight;for(let k=0;k<12;k++)m.sim(1/60);
  window.__F=F;window.__T0=F.t0;const ok=K==='sat'?F.sat:K==='lamp'?F.lamp:K==='earth'?(F.orbit&&!F.sat&&!F.rev):K==='chase'?(F.trailCam&&!F.aerial&&!F.sky&&!F.orbit):K==='aerial'?F.aerial:K==='sky'?F.sky:true;out+=(ok?'ok ':'miss ');if(ok)break;g=0;while(g++<3000&&S.state==='flight')m.sim(1/60);}
 res(out+' tries '+tries);}catch(e){res(String(e.stack).slice(0,400));}}),[CLIP]));
for(const t of TIMES){await p.evaluate(t=>{const m=__mm;let g=0;while(g++<3000&&m.now()-window.__T0<t)m.sim(1/60);},t);
 await p.evaluate(()=>{const m=__mm;m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};const A=document.getElementById('bdg').getAnimations()[0];if(A&&A.playState!=='paused'){A.pause();A.currentTime=1200;}const q=document.getElementById('pop');q.getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=500;});});
 const j=await p.evaluate(cam);console.log(t,j);const o=JSON.parse(j);const tag=`${OUT}/shw_${CLIP}_${String(t).replace('.','_')}`;
 await p.screenshot({path:tag+'.jpg',type:'jpeg',quality:72,timeout:60000});
 if(o.vis&&o.sx>0&&o.sx<W&&o.sy>0&&o.sy<H){const x=Math.max(0,Math.min(W-150,o.sx-75)),y=Math.max(0,Math.min(H-150,o.sy-75));await p.screenshot({path:tag+'_ball3x.jpg',type:'jpeg',quality:80,clip:{x,y,width:150,height:150},timeout:60000});}}
await b.close();})();
