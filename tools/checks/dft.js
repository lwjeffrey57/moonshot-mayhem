// Q63: the trail cam feet counter color strip. node dft.js OUT [shot] -> stills when the count crosses 360/420/480/540 and a timing log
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
const SHOT=process.argv[4]||'out';const L=(...a)=>fs.appendFileSync(OUT+'/log.txt',a.join(' ')+'\n');
await p.evaluate(s=>{const m=__mm;window.__rr=m.renderer.render.bind(m.renderer);m.renderer.render=()=>{};m.DBG.auto=true;m.DBG.shot=s;m.DBG.trail=true;m.newGame&&m.newGame();},SHOT);
const RF=()=>p.evaluate(()=>{const m=__mm,f=m.renderer.render;m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=f;});
const marks=[360,420,480,540];let mi=0,t0=-1,last=-1,log=[];
for(let i=0;i<3000;i++){const s=await p.evaluate(()=>{const m=__mm;m.step(1,1/60);const e=document.getElementById('dft');const on=e&&e.style.display==='block';return {on,v:on?+e.firstChild.textContent:-1,c:on?e.firstChild.style.color:'',now:m.now(),st:m.S.state};});
 if(s.on&&t0<0)t0=s.now;
 if(s.on&&s.v!==last){last=s.v;if(log.length===0||s.v-log[log.length-1][1]>=20)log.push([+(s.now-t0).toFixed(2),s.v,s.c]);}
 if(s.on&&mi<marks.length&&s.v>=marks[mi]){await RF();await p.waitForTimeout(120);await p.screenshot({path:OUT+'/dft_'+marks[mi]+'.png'});L('shot',marks[mi],'at',s.v,(s.now-t0).toFixed(2),s.c);mi++;}
 if(t0>0&&!s.on&&last>0){L('off at',(s.now-t0).toFixed(2),'final',last);break;}}
L('ramp',JSON.stringify(log));await b.close();})();
