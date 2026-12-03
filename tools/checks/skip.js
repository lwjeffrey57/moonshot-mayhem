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
console.log(await p.evaluate(()=>{try{const m=__mm,S=m.S;try{document.getElementById('tut').hidden=true}catch(e){};m.renderer.render=()=>{};m.DBG.info=false;m.newGame();const kinds={};let hrs=0,g=0,taps=0,t0=0;
 while(g++<900000&&hrs<14&&S.state!=='over'){m.sim(S.state==='pitch'?1/240:1/60);if(g%40===0)m.draw();if(['walkup','pod','hbp','pchange','hbprun','brawl'].includes(S.state))m.doSwing('contact');
  if(S.state==='ready'||S.state==='windup'||S.state==='pitch'){S.juice=1;S.over=true;S.overOn=true;}const pt=m.pitch;
  if(S.state==='pitch'&&pt&&!pt._d){const rem=pt.dur-(m.now()-pt.t0);if(rem<=.07){pt._d=1;if(pt.inZone){m.aim.x=pt.tx;m.aim.y=pt.ty-.02;m.doSwing('power');}}}
  const F=m.flight;if(S.state==='flight'&&F&&!F.done&&F.play&&F.play.type==='hr'){if(!F._c){F._c=1;hrs++;const k=F.ufo?'ufo':F.sat?'sat':F.rev?'rev':F.lamp?'lamp':F.orbit?'earth':F.trailCam?'trail':'plain';kinds[k]=(kinds[k]||0)+1;F._tap=m.now()+.5+Math.random()*3;}if(m.now()>F._tap){m.doSwing('contact');taps++;F._tap=m.now()+.2;}}
  if(S.state==='celebrate'||S.state==='trot'){m.doSwing('contact');}}
 return 'homers '+hrs+' kinds '+JSON.stringify(kinds)+' taps '+taps+' final state '+S.state+' inning '+S.inning+' runs '+S.runs+' steps '+g;}catch(e){return String(e.stack).slice(0,500);}}));
await b.close();})();
