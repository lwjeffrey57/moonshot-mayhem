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
console.log(await p.evaluate(()=>{try{const m=__mm,S=m.S,P=__pd.PD;try{document.getElementById('tut').hidden=true}catch(e){};m.DBG.pd=true;m.renderer.render=()=>{};const out=[];
 const play=(stop)=>{let g=0;const T0=Date.now();const seen={};while(g++<2000000&&Date.now()-T0<110000&&!stop()){m.sim(S.state==='pitch'?1/240:1/60);seen[S.state]=1;if(['walkup','pod','hbp','pchange','hbprun','brawl','trot','celebrate','celly2','qte','pask'].includes(S.state))m.doSwing('contact');
   const pt=m.pitch;if(S.state==='pitch'&&pt&&!pt._d){const rem=pt.dur-(m.now()-pt.t0);if(rem<=.07+(Math.random()-.5)*.06){pt._d=1;m.aim.x=pt.tx+(Math.random()-.5)*.1;m.aim.y=pt.ty+(Math.random()-.5)*.1;m.doSwing('power');}}}return Object.keys(seen).join(',');};
 // batting practice: 14 plate appearances
 __mode.start('bp');let st=play(()=>S.mode&&S.mode.pa>=14);out.push('PRACTICE after '+S.mode.pa+' PAs: inning '+S.inning+' outs '+S.outs+' pitching '+P.on+' bases '+S.bases+' banner "'+document.getElementById('dgoal').textContent+'" over-hidden '+document.getElementById('over').hidden+'\n  states seen: '+st);
 document.getElementById('quit').click();out.push('quit: state '+S.state+' banner hidden '+document.getElementById('dgoal').hidden);
 // derby
 __mode.start('derby');st=play(()=>!document.getElementById('dres').hidden);out.push('DERBY: '+document.getElementById('drhead').textContent+' | '+document.getElementById('drtext').textContent+' | '+document.getElementById('drstreak').textContent+' | '+document.getElementById('drach').textContent+'\n  state '+S.state+' mode '+S.mode+' title "'+document.getElementById('drtitle').textContent+'" states seen: '+st);
 document.getElementById('dragain').click();out.push('swing again: mode '+(S.mode&&S.mode.id)+' outs '+(S.mode&&S.mode.outs)+' dres hidden '+document.getElementById('dres').hidden);
 document.getElementById('quit').click();m.newGame();out.push('normal game after: mode '+S.mode+' inning '+S.inning);return out.join('\n');}catch(e){return String(e.stack).slice(0,400);}}));
await p.evaluate(()=>{__mm.newGame();document.getElementById('quit').click();});await p.waitForTimeout(400);await p.screenshot({path:'md1'+(MOB?'m':'')+'.png'});
if(MOB){await p.setViewportSize({width:375,height:667});await p.waitForTimeout(300);await p.screenshot({path:'md2m.png'});console.log('small phone: buttons bottom '+await p.evaluate(()=>Math.round(document.querySelector('.mfoot').getBoundingClientRect().bottom)+' of '+innerHeight+', logo top '+Math.round(document.querySelector('#title .logo').getBoundingClientRect().top)));}
await b.close();})();
