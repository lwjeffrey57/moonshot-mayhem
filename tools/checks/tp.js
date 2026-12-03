// TYPOGRAPHY STILLS (Unity Q20): 3x crops, 1320 wide, phone upright, of the callouts drawn by the running game's own elements and CSS.
// node tp.js OUTDIR   (writes tp_*.jpg). The calls are raised through the game's own pop(); the #tim line and #shout are set by hand on the game's elements.
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.argv[2]||'.';
(async()=>{
const W=440,H=956;
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:W,height:H},hasTouch:true,isMobile:true,deviceScaleFactor:3});p.on('pageerror',e=>console.log('ERR:',e.message));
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
console.log(await p.evaluate(()=>new Promise(res=>{try{const m=__mm,S=m.S;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready')m.sim(1/60);
 for(let k=0;k<40;k++)m.sim(1/60);m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};res(S.state+' '+document.getElementById('hud').className+' fonts '+document.fonts.check('40px "Russo One"'));}catch(e){res(String(e.stack).slice(0,400));}})));
await p.evaluate(()=>document.fonts.ready);
const crop=async(name,id,pad)=>{const q=await p.evaluate(id=>{const e=document.getElementById(id),r=e.getBoundingClientRect(),c=getComputedStyle(id==='pop'?e.querySelector('.t'):e);return {top:r.top,h:r.height,w:r.width,left:r.left,cls:e.className,fs:c.fontSize,col:c.color,stroke:c.webkitTextStroke,sh:c.textShadow,ff:c.fontFamily.slice(0,40),op:getComputedStyle(e).opacity};},id);
 const y=Math.max(0,q.top-pad),h=Math.min(H-y,q.h+pad*2);console.log(name,JSON.stringify(q));
 await p.screenshot({path:OUT+'/tp_'+name+'.jpg',type:'jpeg',quality:82,clip:{x:0,y,width:W,height:h},timeout:60000});};
const POPS=[['perfect','PERFECT!','','hot perf'],['mashed','MASHED!','','hot'],['gone_pill','GONE!','431 FT · +2 RUNS','hot'],['strike_two','STRIKE TWO!','0-2','plain'],['cool','STRUCK OUT','SWINGING','cool']];
for(const [n,t,s,c] of POPS){await p.evaluate(([t,s,c])=>{window.__pop(t,s,c);},[t,s,c]);await p.waitForTimeout(600);await crop(n,'pop',70);await p.waitForTimeout(1500);}
await p.waitForTimeout(1200);
const TIMS=[['tim_on_time_l4','ON TIME · SQUARED UP','#ffe53b',4,0],['tim_on_time_l2','ON TIME · SQUARED UP','#f2f5ff',2,0],['tim_too_early_big','TOO EARLY!','#ff8a70',2,1]];
for(const [n,t,c,l,big] of TIMS){await p.evaluate(([t,c,l,big])=>{const e=document.getElementById('tim');e.className='';e.textContent=t;e.style.color=c;e.dataset.l=l;e.dataset.pd=0;e.dataset.rk=0;void e.offsetWidth;e.className=big?'go big':'go';},[t,c,l,big]);await p.waitForTimeout(450);await crop(n,'tim',90);await p.waitForTimeout(1500);}
const SH=[['shout_plate',"STUNT ON 'EM!",0],['shout_bag','TWO BAGS!',1]];
for(const [n,t,bb] of SH){await p.evaluate(([t,bb])=>{const e=document.getElementById('shout');e.textContent=t;e.classList.remove('go','b','lk');e.classList.toggle('b',!!bb);e.style.left='50%';e.style.top='250px';void e.offsetWidth;e.classList.add('go');},[t,bb]);await p.waitForTimeout(650);await crop(n,'shout',90);await p.waitForTimeout(1300);}
await b.close();})();
