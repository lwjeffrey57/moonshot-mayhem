// JETS FROM BELOW, TRIAL SHOTS (Unity Q41, this session's suggestion, NOT what the game plays): node jets.js OUTDIR up|side. Forces a homer with the flyover (DBG.fly) and draws the scene from three trial cameras at stadium level at set times on the jets' clock (seconds after the pass starts).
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
console.log(await p.evaluate(()=>{try{const m=__mm,S=m.S,D=m.DBG;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready')m.sim(1/60);
 for(let k=0;k<60*36;k++)m.sim(1/60); /* the flyover will not come inside the game's first 30 s */ g=0;while(g++<3000&&S.state!=='ready')m.sim(1/60);D.auto=true;D.shot='hr';D.fly=true;D.aerial=false;D.orbit=D.sat=D.lamp=D.rev=false;
 g=0;while(g++<6000&&!(m.flight&&m.flight.tr&&m.flight.tr.hr&&m.now()-m.flight.t0>=m.flight.tr.hrT))m.sim(1/120);const F=m.flight;window.__C=F.t0+F.tr.hrT;return 'cleared: state '+S.state+' aerial '+!!F.aerial+' orbit '+!!F.orbit+' hrT '+F.tr.hrT.toFixed(2)+' frames '+g;}catch(e){return String(e.stack).slice(0,400);}}));
const FOV=MODE==='up'?68:42;
const SHOTS=[['1_dugout',1.5,[38,1.6,-20],MODE==='up'?[10,75,-150]:[10,85,-150]],['1b_foulline',1.5,[26,1.5,-10],MODE==='up'?[10,75,-150]:[10,85,-150]],['1b_foulline',2.3,[26,1.5,-10],MODE==='up'?[10,75,-150]:[10,85,-150]],['2_plate',2.6,[0,1.2,9],MODE==='up'?[18,98,-104]:[0,94,-109]],['2_plate',2.9,[0,1.2,9],MODE==='up'?[18,98,-104]:[0,94,-109]],['3_track',3.5,[0,1.6,-112],[5,100,80]],['3_track',4.0,[0,1.6,-112],[5,100,80]]];
for(const [nm,e,P,T] of SHOTS){const info=await p.evaluate(([e,P,T,FOV])=>{const m=__mm;let g=0;while(g++<3000&&m.now()-(window.__C+.5)<e)m.sim(1/120);
  m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{}; /* one real frame: the jets are moved by the draw tick */
  let o=null;m.scene.children.forEach(c=>{if(c.visible&&c.position.y>90&&c.position.z>-690&&c.position.z<340&&Math.abs(c.position.x)<20&&c.children.length>=3&&c.scale.x>1.6&&c.scale.x<1.8)o=c;});
  const c=m.camera;c.position.set(P[0],P[1],P[2]);c.up.set(0,1,0);c.lookAt(T[0],T[1],T[2]);c.fov=FOV;c.updateProjectionMatrix();c.updateMatrixWorld(true);window.__rr.call(m.renderer,m.scene,c);
  let scr=null,jp=null;if(o){jp=[+o.position.x.toFixed(1),+o.position.y.toFixed(1),+o.position.z.toFixed(1)];const v=o.position.clone().project(c);scr=[+(v.x*.5+.5).toFixed(2),+(-v.y*.5+.5).toFixed(2),v.z<1];}return JSON.stringify({e:+(m.now()-(window.__C+.5)).toFixed(2),jet:jp,screen:scr,state:m.S.state});},[e,P,T,FOV]);
 console.log(nm,e,info);await p.screenshot({path:OUT+'/jets_'+MODE+'_'+nm+'_e'+e+'.jpg',type:'jpeg',quality:62,timeout:60000});}
await b.close();})();
