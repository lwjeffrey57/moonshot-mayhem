// PLATE CELEBRATION STILLS (Unity Q22, Q23): node cel.js W H phone|pc CLIP [loser|mw] OUTDIR
// Forces a no-doubter with the trot, the named plate clip, and shoots the plate shot 1.0 s into the clip (and the extra shots for loser / mw). Logs the camera.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const [W,H]=[+process.argv[2],+process.argv[3]],PC=process.argv[4]==='pc',CLIP=process.argv[5],FL=process.argv[6]||'',OUT=process.argv[7]||'.';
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
const cam=()=>{const m=__mm,c=m.camera,T=m.TROT,d=new c.position.constructor();c.getWorldDirection(d);return JSON.stringify({st:m.S.state,clip:T.clip,cele:!!T.cele,cut:!!T.cut,mw:!!T.mw,pcut:!!T.pcut,celT:T.celT,e:+(m.now()-m.S.t).toFixed(2),pos:c.position.toArray().map(v=>+v.toFixed(2)),dir:d.toArray().map(v=>+v.toFixed(3)),fov:+c.fov.toFixed(1)});};
console.log(await p.evaluate(([CLIP,FL])=>new Promise(res=>{try{const m=__mm,S=m.S,D=m.DBG;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();D.auto=true;D.shot='hr';D.admire='admire';D.cel=CLIP;if(FL==='loser')D.loser=true;if(FL==='mw')D.mw=true;if(FL==='las'||FL==='lasmw')D.laser=true;if(FL==='lasmw')D.mw=true;
 let g=0;while(g++<20000&&!(S.state==='trot'&&m.TROT.R))m.sim(1/60);res('trot after '+g+' '+S.state+' celT '+m.TROT.celT+' mw '+m.TROT.mw+' pcut '+m.TROT.pcut);}catch(e){res(String(e.stack).slice(0,400));}}),[CLIP,FL]));
const to=async(t)=>p.evaluate(t=>{const m=__mm,S=m.S;let g=0;while(g++<3000&&S.state==='trot'&&m.now()-S.t<t)m.sim(1/60);},t);
const shot=async tag=>{await p.evaluate(()=>{const m=__mm;m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};});console.log(tag,await p.evaluate(cam));await p.screenshot({path:`${OUT}/cel_${PC?'pc':'ph'}_${CLIP}${FL?'_'+FL:''}_${tag}.jpg`,type:'jpeg',quality:72,timeout:60000});};
const celT=await p.evaluate(()=>__mm.TROT.celT);
await to(1.6);await shot('trot');
if(FL==='mw'||FL==='lasmw'){await to(celT-1.6);await shot('moonwalk');}
await to(celT+1.0);await shot('plate');
if(FL==='loser'){await to(celT+3.0);await shot('pitcher');}
await b.close();})();
