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
console.log(await p.evaluate(()=>{const m=__mm,S=m.S,P=__pd.PD;try{document.getElementById('tut').hidden=true;localStorage.setItem('mm_ptut3','1');localStorage.removeItem('mm_odpf')}catch(e){};m.DBG.pd=true;m.DBG.info=true;m.DBG.nodq=true;m.newGame();let g=0;while(g++<3000&&S.state!=='ready'){m.sim(1/60);if(S.state==='walkup')m.doSwing('contact');}
 S.inning=2;__pd.start(k=>{});let n=0;while(n++<3000&&P.ph!==0){m.step(1/60,1/60);if(P.ph===-1)P.t=m.now()-9;}S.juice=1;S.over=true;S.overOn=false;for(let i=0;i<60;i++)m.step(1/60,1/60);m.draw();return 'ph '+P.ph+' odForce '+P.odForce+' card hidden '+document.getElementById('podx').hidden+' cls '+document.getElementById('podx').className;}));
for(let i=0;i<20;i++){await p.evaluate(()=>{if(document.getElementById('podx').hidden)for(let k=0;k<6;k++)__mm.step(1/60,1/60);__mm.draw();});await p.waitForTimeout(60);}
console.log(await p.evaluate(()=>{const X=document.getElementById('podx'),r=X.getBoundingClientRect(),j=document.getElementById('pdjuice').getBoundingClientRect();return 'card '+X.className+' hidden '+X.hidden+' rect '+[r.top,r.bottom].map(Math.round)+' juice btn '+[j.top,j.bottom].map(Math.round)+' holds '+__ih();}));
await p.waitForTimeout(450);await p.screenshot({path:'odp.png',timeout:170000});
const r=await p.locator('#pdjuice').boundingBox();await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await p.waitForTimeout(250);
console.log(await p.evaluate(()=>'after tapping OVERDRIVE: card hidden '+document.getElementById('podx').hidden+' holds '+__ih()+' overOn '+__mm.S.overOn));
await b.close();})();
