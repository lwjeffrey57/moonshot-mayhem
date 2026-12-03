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
// A. BLACK SCREEN AFTER AN OUT: ball in play while pitching, next hitter's body still loading. The mound hold must NOT engage.
console.log('A',await p.evaluate(()=>{try{const m=__mm,S=m.S,P=__pd.PD;try{document.getElementById('tut').hidden=true;localStorage.setItem('mm_ptut3','1')}catch(e){};m.DBG.pd=true;m.DBG.nodq=true;m.DBG.info=false;const R0=m.renderer.render;m.renderer.render=()=>{};const out=[];
 m.newGame();let g=0;while(g++<3000&&S.state!=='ready'){m.sim(1/60);if(S.state==='walkup')m.doSwing('contact');}
 let checks=0,bad=0,kcheck=0,kbad=0;
 for(let H=0;H<10&&(checks<6||kcheck<2);H++){S.inning=2;let done=null;__pd.start(k=>{done=k;});let n=0,lastK=P.k,lastOuts=0,lastKs=0;
  while(done===null&&n++<60000){m.step(1/30,1/30);if(document.getElementById('podx')&&!document.getElementById('podx').hidden)document.getElementById('podx').hidden=true;
   if(S.state==='pduel'&&P.ph===-1&&P.wk&&P.k!==lastK){ /* a new hitter was just called: pretend his body is not here yet */
     const viaK=(P.ks||0)>lastKs;lastK=P.k;lastKs=P.ks||0;P.wkPend=true;P.needBody=99;P.bodyBy=m.now()+1.2;let on=0;for(let i=0;i<10;i++){m.step(1/60,1/60);if(__pd.kcel())on++;}
     const pitVis=!!(m.MX.pit&&m.MX.pit.obj&&m.MX.pit.obj.visible);
     if(viaK){kcheck++;if(on&&!pitVis)kbad++;}else{checks++;if(on)bad++;}
     P.needBody=0;P.wkPend=false;}
   if(S.state==='pduel'&&P.ph===-1)P.t=m.now()-9;
   if(S.state==='pduel'&&P.ph===0){__pd.pick((Math.random()*4)|0);P.tx=(Math.random()-.5)*.5;P.ty=.5+Math.random()*.6;__pd.tap();}else if(S.state==='pduel'&&P.ph===1){const e=m.now()-P.t;if(P.pwOn||e>=.84*__pd.q().T)__pd.tap();}}
  let w=0;while(w++<4000&&S.state!=='ready'){m.sim(1/60);if(S.state==='walkup')m.doSwing('contact');}}
 m.renderer.render=R0;return 'after ball in play: '+checks+' hitter changes, mound hold wrongly on in '+bad+' | after strikeouts: '+kcheck+' checked, hold with no pitcher visible '+kbad;}catch(e){return String(e.stack).slice(0,300);}}));
await b.close();})();
