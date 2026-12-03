// OVERDRIVE CALL STYLE (Unity Q47): node od.js OUTDIR up|side. An Overdrive homer as the web styles it (#hud.odhr), then a grounder and a fly out with the same class forced on as a trial (the web only styles homers), then a plain homer for comparison.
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
console.log(await p.evaluate(()=>{const m=__mm,S=m.S;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready')m.sim(1/60);return S.state;}));
for(const [tag,shot,od,force,ev] of (process.argv[4]==='trial'?[['trial_hit','wall',0,1,'res'],['trial_out','gb',0,1,'res'],['trial_out2','gb',0,1,'res']]:[['hr_outta','hr',1,0,'clr'],['hr_gone','hr',1,0,'cel'],['hit','wall',1,1,'res'],['out','gb',1,1,'res'],['plain_hr','hr',0,0,'cel'],['plain_hit','wall',0,0,'res']])){
 const a=await p.evaluate(([shot,od,force,ev])=>{const m=__mm,S=m.S,D=m.DBG;D.auto=true;D.shot=shot;D.aerial=false;D.trail=true;D.orbit=D.sat=D.lamp=D.rev=false;const hud=document.getElementById('hud');
  const f0=m.flight;let g=0;while(g++<20000&&!(m.flight&&m.flight!==f0&&S.state==='flight')){if(S.state==='over')return 'game over';if(od){S.over=true;S.overOn=true;S.juice=1;S.apoG=true;S.odUsed={rev:1,lamp:1,sat:1,earth:1};}else{S.over=false;S.overOn=false;}m.step(1,1/60);}
  const F=m.flight;if(!F||F===f0)return 'no flight';if(force)hud.classList.add('odhr');g=0;const ok=()=>ev==='clr'?F.clr:ev==='cel'?S.state==='celebrate':S.state!=='flight';while(g++<6000&&!ok())m.step(1,1/60);for(let i=0;i<(ev==='clr'?30:6);i++)m.step(1,1/60);return {g,st:S.state,od:!!F.od,type:F.play&&F.play.type};},[shot,od,force,ev]);
 await p.waitForTimeout(450);
 const q=await p.evaluate(()=>{const m=__mm;m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};const pop=document.getElementById('pop'),hud=document.getElementById('hud');const b=pop.getBoundingClientRect(),t=pop.querySelector('.t'),s=pop.querySelector('.s');const cs=t?getComputedStyle(t):null;return {cls:hud.className.slice(0,80),pop:pop.innerText.replace(/\s+/g,' ').slice(0,70),op:getComputedStyle(pop).opacity,y:[Math.round(b.top),Math.round(b.bottom)],font:cs?cs.fontSize:'',color:cs?cs.color:'',s:s?getComputedStyle(s).color+' '+getComputedStyle(s).borderTopColor:''};});
 console.log(tag,JSON.stringify(a),JSON.stringify(q));await p.screenshot({path:OUT+'/od_'+MODE+'_'+tag+'.jpg',type:'jpeg',quality:70});
 console.log(await p.evaluate(()=>{const m=__mm,S=m.S;document.getElementById('hud').classList.remove('odhr');S.over=false;S.overOn=false;let g=0;while(g++<30000&&!(S.state==='ready'&&(!m.flight||m.flight.done))&&S.state!=='over')m.sim(1/60);return 'back '+S.state+' '+g;}));}
await b.close();})();