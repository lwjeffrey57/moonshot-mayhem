// HIT-BY-PITCH, TRIAL CAMERAS (Unity Q40, this session's suggestion, NOT what the game plays): node hba.js OUTDIR up|side. Same forced hit-by-pitch as hbq.js; at three moments (ball about 4 m out, about 1.5 m out, the hit) it draws the scene from two trial cameras.
// was: node hbq.js OUTDIR up|side [brawl] [framesPerStill]. Forces a hit-by-pitch (DBG.hbp), with DBG.nobrawl or DBG.brawl, and shoots a still every N frames with the camera's place, aim and lens logged.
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

const CAMS={A:[0.9,1.1,-2.4],B:[2.4,1.15,-0.6]},T=[-0.78,0.95,0];
const shoot=async tag=>{for(const k of Object.keys(CAMS)){const info=await p.evaluate(([P,T])=>{const m=__mm,c=m.camera;c.position.set(P[0],P[1],P[2]);c.lookAt(T[0],T[1],T[2]);c.updateProjectionMatrix();c.updateMatrixWorld(true);window.__rr.call(m.renderer,m.scene,c);const b=m.ballPos&&m.ballPos();return {st:m.S.state,fov:c.fov,ball:b?[+b.x.toFixed(2),+b.y.toFixed(2),+b.z.toFixed(2)]:null};},[CAMS[k],T]);
 console.log(tag,k,JSON.stringify(info));await p.screenshot({path:OUT+'/hba_'+MODE+'_'+tag+'_'+k+'.jpg',type:'jpeg',quality:62,timeout:60000});}};
const adv=async cond=>p.evaluate(cond=>{const m=__mm,S=m.S;let g=0;const f=new Function('m','S','return '+cond);while(g++<600&&!f(m,S))m.sim(1/120);return S.state+' '+g;},cond);
console.log(await adv("S.state==='pitch'&&m.ballPos()&&m.ballPos().z>-4.2"));await shoot('1far');
console.log(await adv("S.state!=='pitch'||m.ballPos().z>-1.6"));await shoot('2near');
console.log(await adv("S.state==='hbp'"));await shoot('3hit');
await p.evaluate(()=>{for(let k=0;k<30;k++)__mm.sim(1/120);});await shoot('4after');
await b.close();})();
