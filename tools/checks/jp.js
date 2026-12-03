const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const [W,H,LEFT]=[+process.argv[2],+process.argv[3],process.argv[4]==='L'];
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:W,height:H},hasTouch:true,isMobile:true});p.on('pageerror',e=>console.log('ERR:',e.message));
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
const PN=process.argv[5],FR=+process.argv[6]||0.6,ARM=process.argv[7]!=='noarm';
const out=await p.evaluate(([PN,FR,ARM])=>new Promise(res=>{try{const m=__mm,S=m.S;const R0=m.renderer.render.bind(m.renderer);m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready'){m.sim(1/60);if(g%7===0&&S.state!=='ready')m.doSwing('contact');}
 S.bi=4;try{m.toReady();}catch(e){}g=0;while(g++<900&&S.state!=='ready')m.sim(1/60);
 S.juice=Math.max(S.juice,.5);m.DBG.pn=PN;try{m.hud();}catch(e){}
 if(ARM){const tj=document.getElementById('tj');tj.click();}
 g=0;while(g++<900&&S.state!=='pitch')m.sim(1/60);let t0=m.now();const P=m.pitch;const dur=P?P.dur:.6;while(m.now()-t0<dur*FR)m.sim(1/60);
 m.renderer.render=R0;m.step(1,1/120);
 setTimeout(()=>{const W=innerWidth,H=innerHeight,o={pn:P&&P.P.n,state:S.state,juice:S.juice};for(const id of ['tp','tj','tc']){const e=document.getElementById(id);const q=e.getBoundingClientRect();o[id]={cls:e.className,cx:+(100*(q.left+q.right)/2/W).toFixed(1),cy:+(100*(q.top+q.bottom)/2/H).toFixed(1),w:+(100*q.width/W).toFixed(1)};}
 o.tpt=(document.getElementById('tpt')||{}).textContent;res(JSON.stringify(o));},200);}catch(e){res(String(e.stack).slice(0,500));}}),[PN,FR,ARM]);
console.log(PN,FR,out);
await p.screenshot({path:`jp_${PN}_${FR}.png`,timeout:90000});
await b.close();})();
