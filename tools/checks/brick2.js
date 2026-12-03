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
for(const where of ['btn','else']){
console.log(await p.evaluate(()=>{const m=__mm,S=m.S;try{document.getElementById('tut').hidden=true;document.getElementById('podx').hidden=true}catch(e){};m.DBG.info=true;m.DBG.hbp=true;m.DBG.brawl=undefined;m.newGame();let g=0;while(g++<200000&&S.state!=='hbprun'&&S.state!=='trot'){m.sim(S.state==='pitch'?1/240:1/60);if(['walkup','pod','pchange'].includes(S.state))m.doSwing('contact');}
 const st=S.state;window.__st0=m.now();return 'cutscene state '+st;}));
// force the explainer up in this cut-scene, the way it happened on the phone
await p.evaluate(()=>{const X=document.getElementById('podx');document.getElementById('podxt').textContent='PITCHER OVERDRIVE';X.hidden=false;X._t=performance.now()-1000;});
await p.evaluate(()=>{window.__hold=1;});
const r=await p.locator(where==='btn'?'#podxok':'#podxt').boundingBox();
if(where==='btn')await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);else await p.touchscreen.tap(30,700);
await p.waitForTimeout(200);
console.log(where,await p.evaluate(()=>'-> explainer hidden '+document.getElementById('podx').hidden+' holds '+__ih()+' state '+__mm.S.state+' title '+document.getElementById('podxt').textContent));if(await p.evaluate(()=>!document.getElementById('podx').hidden)){await p.waitForTimeout(600);const r2=await p.locator('#podxok').boundingBox();await p.touchscreen.tap(r2.x+r2.width/2,r2.y+r2.height/2);await p.waitForTimeout(200);console.log('  second card, tap GOT IT ->',await p.evaluate(()=>'hidden '+document.getElementById('podx').hidden+' holds '+__ih()));}}
await b.close();})();
