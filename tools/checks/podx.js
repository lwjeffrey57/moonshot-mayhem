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
for(const skip of [false,true]){
console.log(await p.evaluate((skip)=>{const m=__mm,S=m.S;try{document.getElementById('tut').hidden=true;document.getElementById('podx').hidden=true;}catch(e){};const R0=m.renderer.render;m.renderer.render=()=>{};m.DBG.pod=true;m.DBG.info=true;m.newGame();__tutOff();let g=0;while(g++<200000&&S.state!=='pod'){m.sim(1/60);if(S.state==='walkup')m.doSwing('contact');__tutOff();}m.renderer.render=R0;for(let k=0;k<12;k++)m.step(1/60,1/60);if(skip){m.doSwing('contact');for(let k=0;k<5;k++)m.step(1/60,1/60);}return 'skip '+skip+' state '+S.state;},skip));
for(let i=0;i<30;i++){await p.evaluate(()=>{if(document.getElementById('podx').hidden)for(let k=0;k<6;k++)__mm.step(1/60,1/60);});await p.waitForTimeout(60);}
console.log(await p.evaluate(()=>'G '+JSON.stringify(Object.keys(__mm.S.bdgGame||{}).filter(k=>k[0]==='i'))+' holds '+__ih()+' pending '+__mm.S.podPending+' pOver '+__mm.S.pOver+' explainer shown: '+!document.getElementById('podx').hidden+' title '+document.getElementById('podxt').textContent+' state '+__mm.S.state));await p.keyboard.press('Enter');await p.waitForTimeout(300);console.log(await p.evaluate(()=>'closed: '+document.getElementById('podx').hidden));}
await b.close();})();
