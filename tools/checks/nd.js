// The STOP-THE-NEEDLE bar: measurements and stills. node nd.js W H [pc] [kind]   (writes nd_WxH_run.jpg, nd_WxH_gold.jpg, nd_WxH_red.jpg)
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const [W,H]=[+process.argv[2],+process.argv[3]],PC=process.argv[4]==='pc',KIND=process.argv[5]||'plate';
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
await p.addInitScript(()=>{window.__mmManual=true;try{localStorage.setItem('mm_qte','1');}catch(e){}});await p.goto('http://local.test/');
await p.waitForFunction('window.__mm&&__mm.MX.ready&&__mm.MX.pit&&__mm.RUN.list.length===4',{timeout:90000});
await p.waitForTimeout(9000);
const meas=()=>{const o={};for(const id of ['qte','qtt','qmw','qsg','qso','qsn','qsl','qtm','qtb','pausebtn','mutebtn','count','card']){const e=document.getElementById(id);if(!e)continue;const q=e.getBoundingClientRect();if(q.width<1)continue;o[id]=[q.left,q.top,q.width,q.height].map(v=>+v.toFixed(1));}return o;};
const out=await p.evaluate((KIND)=>new Promise(res=>{try{const m=__mm,S=m.S;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready'){m.sim(1/60);if(g%7===0&&S.state!=='ready')m.doSwing('contact');}
 S.bases=[0,0,1];m.DBG.stop=true;S.state='result';S.goK=KIND;S.goD=1;document.getElementById('gobtn').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));const QT=__QT;g=0;while(g++<2400&&!(S.state==='qte'&&QT.ph==='input'))m.sim(1/60);
 for(let k=0;k<26;k++)m.sim(1/60);
 res(JSON.stringify({state:S.state,ph:QT.ph,stop:QT.stop,D:QT.D,sg:QT.sg,so:QT.so,sx:QT.sx,sv:QT.sv,sa:QT.sa,sp:QT.sp,lim:QT.lim,sw:QT.sw,hud:document.getElementById('hud').className}));}catch(e){res(String(e.stack).slice(0,400));}}),KIND);
console.log(W+'x'+H,out);
const shot=async tag=>{await p.evaluate(()=>{const m=__mm;m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};});console.log(tag,JSON.stringify(await p.evaluate(meas)));await p.screenshot({path:`nd_${W}x${H}_${tag}.jpg`,type:'jpeg',quality:72,timeout:60000});};
await shot('run');
// stopped on gold: the press is real (qteKey), the 0.35 s take-down is held off so the picture can be taken
await p.evaluate(()=>{const QT=__QT;window.__st=window.setTimeout;window.setTimeout=()=>0;QT.hist.length=0;QT.sx=QT.so[0]+QT.so[1]/2;});await p.keyboard.press('Space');await p.evaluate(()=>{window.setTimeout=window.__st;});
console.log('after gold press',await p.evaluate(()=>JSON.stringify({cls:document.getElementById('qsn').className,ok:__QT.ok,gold:__QT.gold,ph:__QT.ph})));
await shot('gold');
await b.close();})();
