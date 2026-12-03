// BADGE STILLS (Unity Q25): node bdgs.js W H phone|pc OUTDIR [scale]
// Forces a no-doubter with the trot, the named plate clip, and shoots the plate shot 1.0 s into the clip (and the extra shots for loser / mw). Logs the camera.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const [W,H]=[+process.argv[2],+process.argv[3]],PC=process.argv[4]==='pc',OUT=process.argv[5]||'.',DSF=+process.argv[6]||1;
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage(PC?{viewport:{width:W,height:H},deviceScaleFactor:DSF}:{viewport:{width:W,height:H},hasTouch:true,isMobile:true,deviceScaleFactor:DSF});p.on('pageerror',e=>console.log('ERR:',e.message));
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
const M=()=>{const e=document.getElementById('bdg'),r=e.getBoundingClientRect(),c=getComputedStyle(e),q=s=>{const x=e.querySelector(s);if(!x)return null;const k=getComputedStyle(x),R=x.getBoundingClientRect();return {t:x.textContent.slice(0,30),fs:k.fontSize,ff:k.fontFamily.slice(0,22),ls:k.letterSpacing,col:k.color,w:+R.width.toFixed(0),h:+R.height.toFixed(0)};};return JSON.stringify({cls:e.className,hud:document.getElementById('hud').className.slice(0,60),rect:[r.left,r.top,r.width,r.height].map(v=>+v.toFixed(0)),bg:c.backgroundImage.slice(0,70),border:c.border,radius:c.borderRadius,shadow:c.boxShadow,i:q('i'),em:q('em'),b:q('b'),span:q('span')});};
const park=async(t)=>p.evaluate(t=>{const A=document.getElementById('bdg').getAnimations()[0];if(A){A.pause();A.currentTime=t;}},t);
const clipOf=async(id,pad)=>p.evaluate(([id,pad])=>{const r=document.getElementById(id).getBoundingClientRect();const y=Math.max(0,r.top-pad);return {x:0,y,width:innerWidth,height:Math.min(innerHeight-y,r.height+pad*2)};},[id,pad]);
const T=PC?'pc':(W>H?'side':'ph');
console.log(await p.evaluate(()=>new Promise(res=>{try{const m=__mm,S=m.S;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready')m.sim(1/60);for(let k=0;k<40;k++)m.sim(1/60);m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};res(S.state+' '+document.getElementById('hud').className);}catch(e){res(String(e.stack).slice(0,400));}})));
// the lead plate: the game's own path (__bdg re-earns the badge and fires its callout, which the plate swallows)
await p.evaluate(()=>{window.__bdg('sat');});await p.waitForTimeout(700);await park(1200);console.log('lead',await p.evaluate(M));
await p.screenshot({path:`${OUT}/bdg_${T}_lead.jpg`,type:'jpeg',quality:84,clip:await clipOf('bdg',60),timeout:60000});
await p.screenshot({path:`${OUT}/bdg_${T}_lead_full.jpg`,type:'jpeg',quality:60,timeout:60000});
// the normal plate: the same element by hand, as bdgShow fills it, without the lead class
await p.evaluate(()=>{const e=document.getElementById('bdg');e.classList.remove('go','lead');void e.offsetWidth;e.classList.add('go');});await p.waitForTimeout(300);await park(1200);console.log('normal',await p.evaluate(M));
await p.screenshot({path:`${OUT}/bdg_${T}_normal.jpg`,type:'jpeg',quality:84,clip:await clipOf('bdg',60),timeout:60000});
if(T==='ph'){
 // entrance frames
 for(const t of [120,280,430,2900]){await park(t);await p.screenshot({path:`${OUT}/bdg_${T}_anim_${t}.jpg`,type:'jpeg',quality:60,clip:{x:0,y:0,width:W,height:330},timeout:60000});}
 await p.evaluate(()=>{document.getElementById('bdg').classList.remove('go','lead');});
 // trophy case, a few earned
 await p.evaluate(()=>{const g=__ach.got();['sat','hop','slam','showboat','oppo'].forEach(k=>{if(k in g||true)g[k]=1;});document.getElementById('bdgbtn').click();});await p.waitForTimeout(500);
 console.log('case',await p.evaluate(()=>{const c=document.getElementById('bdgs'),ts=[...c.querySelectorAll('*')].filter(x=>x.children.length>=2&&x.querySelector('i')&&x.parentElement&&getComputedStyle(x.parentElement).display==='grid');const f=x=>{const r=x.getBoundingClientRect(),k=getComputedStyle(x);return {cls:x.className,w:+r.width.toFixed(0),h:+r.height.toFixed(0),op:k.opacity,border:k.border,bg:k.backgroundImage.slice(0,60),sh:k.boxShadow.slice(0,60),ifs:getComputedStyle(x.querySelector('i')).fontSize,ifilter:getComputedStyle(x.querySelector('i')).filter};};const on=ts.find(x=>getComputedStyle(x).opacity==='1'),off=ts.find(x=>getComputedStyle(x).opacity!=='1');return JSON.stringify({n:ts.length,cols:ts.length?getComputedStyle(ts[0].parentElement).gridTemplateColumns:'',on:on&&f(on),off:off&&f(off)});}));
 await p.screenshot({path:`${OUT}/bdg_${T}_case.jpg`,type:'jpeg',quality:78,timeout:60000});
 await p.locator('#bdgs .got').first().scrollIntoViewIfNeeded();await p.waitForTimeout(300);
 await p.screenshot({path:`${OUT}/bdg_${T}_case_earned.jpg`,type:'jpeg',quality:78,timeout:60000});
 await p.evaluate(()=>{document.getElementById('bdgs').hidden=true;});
 // FINAL
 console.log(await p.evaluate(()=>{const m=__mm,S=m.S;S.runs=7;S.opp=3;S.hits=11;S.hrs=3;S.longest=142;m.endGame();return 'final '+S.state;}));await p.waitForTimeout(1200);
 console.log('final plate',await p.evaluate(M));await park(1200);
 await p.screenshot({path:`${OUT}/bdg_${T}_final_with_plate.jpg`,type:'jpeg',quality:70,timeout:60000});
}
await b.close();})();
