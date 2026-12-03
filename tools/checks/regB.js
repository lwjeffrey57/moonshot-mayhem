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
// B. LANDING RING AFTER A CATCH: every caught ball, sampled each frame after the catch
console.log('B',await p.evaluate(()=>{try{const m=__mm,S=m.S;const R0=m.renderer.render;m.renderer.render=()=>{};m.newGame();const T0=Date.now();let g=0,outs=0,liners=0,bad=0,glow=0;
 while(g++<600000&&Date.now()-T0<170000&&outs<10){if(S.state==='over'||S.state==='end')m.newGame();m.sim(S.state==='pitch'?1/240:1/60);if(['walkup','pod','hbp','pchange','hbprun','brawl','trot','celebrate','celly2','qte'].includes(S.state))m.doSwing('contact');
  const pt=m.pitch;if(S.state==='pitch'&&pt&&!pt._d){const rem=pt.dur-(m.now()-pt.t0);if(rem<=.07){pt._d=1;m.aim.x=pt.tx+(Math.random()-.5)*.12;m.aim.y=pt.ty+(Math.random()-.5)*.12;m.doSwing(Math.random()<.5?'contact':'power');}}
  const F=m.flight;if(F&&F.play&&F.play.type==='out'&&F.play.air&&!F._seen){const tf=m.now()-F.t0;if(tf>=F.play.endT+.03){F._seen=1;outs++;if(F.play.label==='LINE OUT')liners++;m.draw();const s=__lr();if(/^true/.test(s))bad++;if(__ball&&m.ballGlow&&m.ballGlow.material.opacity>0)glow++;}}}
 m.renderer.render=R0;return 'caught balls '+outs+' (line-outs '+liners+'): ring still showing after the catch '+bad;}catch(e){return String(e.stack).slice(0,300);}}));
await b.close();})();
