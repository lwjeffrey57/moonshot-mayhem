const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const MOB=process.argv[2]==='m';const p=await b.newPage(MOB?{viewport:{width:414,height:800},hasTouch:true,isMobile:true}:{viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR:',e.message));p.on('console',m=>{if(/failed|unavailable|not loaded|swap/.test(m.text()))console.log('C',m.text().slice(0,300))});
const N=__dirname+'/node_modules/three/',R=(require('path').resolve(__dirname,'../..')+'/');
await p.route('**/*',r=>{const u=r.request().url();
 if(u.includes('three.min.js'))return r.fulfill({path:N+'build/three.min.js',contentType:'text/javascript'});
 {const m=u.match(/examples\/js\/(.*)$/);if(m)return r.fulfill({path:N+'examples/js/'+m[1],contentType:'text/javascript'});}
 const f=u.split('/').pop();if(/^(lander\.txt|dome\.txt|ufo\.txt|soda\.txt|fuel\.txt|mc\.txt|sat\.txt|dish\.txt|dugout\.txt|rocket\.txt|tower\.txt|vboard\.txt|bat\.txt|clips\.json|ely\.txt|ely_clips(\.min)?\.json|park_clips\.json|ely_[dnsg]\.jpg|van\.txt|van_[dns]\.jpg|glove\.txt|exo\.txt|exo_(body|suit)\.jpg|moon_[dn]\.jpg|earth\.png|stars\.jpg|sky\.jpg|sky_m\.jpg|crypto\.txt|alien\.txt|crypto_[dn]\.jpg|alien_[dn][01]\.jpg|(racer|zlorp|drake|maynar|jones|parker|exored|dreyar|david|jolleen|abe|romero|astra|brady|demon|olivia|dummy)(\.txt|_[dn][01]\.jpg))$/.test(f))return r.fulfill({path:R+f,contentType:f.endsWith('jpg')?'image/jpeg':'text/plain'});
 if(u==='http://local.test/')return r.fulfill({path:__dirname+'/page.html',contentType:'text/html'});
 r.abort();});
await p.addInitScript(()=>{window.__mmManual=true;});await p.goto('http://local.test/');
await p.waitForFunction('window.__mm&&__mm.MX.ready&&__mm.MX.pit&&__mm.RUN.list.length===4&&__mm.fielders.filter(f=>f.defActs&&f.defActs.length).length>=7',{timeout:60000});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.waitForTimeout(11500);
console.log('first launch:',await p.evaluate(()=>{const T=document.getElementById('title');return 'home '+T.classList.contains('home')+' menu shown '+(getComputedStyle(document.getElementById('menu')).display!=='none')+' start "'+document.getElementById('start').textContent+'"';}));
await p.screenshot({path:'hm0'+(MOB?'m':'')+'.png'});
await p.evaluate(()=>{const m=__mm;try{document.getElementById('tut').hidden=true}catch(e){};m.newGame();document.getElementById('quit').click();});
await p.waitForTimeout(600);await p.screenshot({path:'hm1'+(MOB?'m':'')+'.png'});
console.log('after one game:',await p.evaluate(()=>{const T=document.getElementById('title');return 'home '+T.classList.contains('home')+' | '+document.getElementById('mdtext').textContent+' | '+document.getElementById('mdstate').textContent;}));
await p.click('#hset');await p.waitForTimeout(300);await p.screenshot({path:'hm2'+(MOB?'m':'')+'.png'});await p.click('#setback');
await p.click('#hlv');await p.waitForTimeout(300);await p.fill('#pfin','jose 9!');await p.screenshot({path:'hm3'+(MOB?'m':'')+'.png'});await p.click('#pfback');
console.log('profile name saved:',await p.evaluate(()=>localStorage.getItem('mm_name')+' | title shown '+!document.getElementById('title').hidden));
// play dailies for a week of dates
const out=await p.evaluate(()=>{try{const m=__mm,S=m.S,P=__pd.PD;m.DBG.pd=true;m.DBG.nodq=true;const R0=m.renderer.render;m.renderer.render=()=>{};const rows=[];const T0=Date.now();
 for(let d=1;d<=7;d++){if(Date.now()-T0>170000)break;const date='2026-12-0'+d,sp=__scn.daily(date);const z=__scn.start(sp);z.daily=true;let g=0;const dres=document.getElementById('dres');
  while(g++<120000&&dres.hidden){if(sp.pitch){m.step(1/30,1/30);const x=document.getElementById('podx');if(x&&!x.hidden)x.hidden=true;if(S.state==='pduel'&&P.ph===-1)P.t=m.now()-9;if(S.state==='pduel'&&P.ph===0){__pd.pick((Math.random()*4)|0);P.tx=(Math.random()<.5?-1:1)*.22;P.ty=.55+Math.random()*.6;__pd.tap();}else if(S.state==='pduel'&&P.ph===1){if(P.pwOn){if(m.now()-P.pwT>=.86)__pd.tap();}else if(m.now()-P.t>=.84*__pd.q().T)__pd.tap();}}
   else{m.sim(S.state==='pitch'?1/240:1/60);if(['walkup','pod','hbp','pchange','hbprun','brawl','trot','celebrate','celly2','qte'].includes(S.state))m.doSwing('contact');const pt=m.pitch;if(S.state==='pitch'&&pt&&!pt._d){const rem=pt.dur-(m.now()-pt.t0);if(rem<=.07){pt._d=1;if(pt.inZone){m.aim.x=pt.tx+(Math.random()-.5)*.1;m.aim.y=pt.ty+(Math.random()-.5)*.1;m.doSwing('power');}}}}}
  rows.push(date+' ['+sp.kind+'] '+(dres.hidden?'NEVER ENDED state '+S.state:document.getElementById('drhead').textContent+' stars '+document.getElementById('drstars').textContent.length+'/'+(document.getElementById('drstars').firstChild&&document.getElementById('drstars').firstChild.nodeType===3?document.getElementById('drstars').firstChild.length:0)+' | '+document.getElementById('drstreak').textContent.slice(0,60)+' | state '+S.state+' pitching '+P.on+' over-hidden '+document.getElementById('over').hidden+' pd '+getComputedStyle(document.getElementById('pd')).display+' scn '+(S.scn?'SET':'clear')));
  dres.hidden=true;}
 m.renderer.render=R0;return rows.join('\n');}catch(e){return String(e.stack).slice(0,400);}});
console.log(out);
// a real one from the menu, with the result screen
await p.evaluate(()=>{document.getElementById('title').hidden=false;__home.ui();});await p.click('#hday');await p.waitForTimeout(1500);await p.screenshot({path:'hm4a'+(MOB?'m':'')+'.png'});await p.waitForTimeout(5000);await p.screenshot({path:'hm4'+(MOB?'m':'')+'.png'});
console.log('daily from menu:',await p.evaluate(()=>{const S=__mm.S;return 'state '+S.state+' scn '+(S.scn&&S.scn.daily)+' banner "'+document.getElementById('dgoal').textContent+'" hidden '+document.getElementById('dgoal').hidden;}));
await p.evaluate(()=>{const S=__mm.S;__home.end(true,S.scn);});await p.waitForTimeout(500);await p.screenshot({path:'hm5'+(MOB?'m':'')+'.png'});
await p.click('#drmenu');await p.waitForTimeout(300);await p.screenshot({path:'hm6'+(MOB?'m':'')+'.png'});
console.log('back at menu:',await p.evaluate(()=>document.getElementById('mdstate').textContent+' | streak '+document.getElementById('mdstreak').textContent+' | banner hidden '+document.getElementById('dgoal').hidden));
await b.close();})();
