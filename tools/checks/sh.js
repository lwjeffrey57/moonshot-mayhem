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
console.log(await p.evaluate(()=>{try{const m=__mm,S=m.S,P=__pd.PD;try{document.getElementById('tut').hidden=true}catch(e){};m.renderer.render=()=>{};const out=[];const log=[];
 __mode.shot();const T0=Date.now();let g=0,lastNp=-1,lastR=1;const seen={};
 while(g++<3000000&&Date.now()-T0<150000&&document.getElementById('dres').hidden){m.sim(S.state==='pitch'?1/240:1/60);seen[S.state]=1;if(['walkup','pod','hbp','pchange','hbprun','brawl','trot','celebrate','celly2','qte','pask'].includes(S.state))m.doSwing('contact');
  const M=S.mode;if(M&&(M.np!==lastNp||M.round!==lastR)){lastNp=M.np;lastR=M.round;if(log.length<14)log.push('r'+M.round+' pitch '+M.np+' round '+M.rs+' total '+M.total+' | '+document.getElementById('tim').textContent+' | next: '+M.call.z.t+'/'+M.call.k);}
  const pt=m.pitch;if(S.state==='pitch'&&pt&&!pt._d){const rem=pt.dur-(m.now()-pt.t0);const z=M&&M.call?M.call.z:null,off=z?(z.a+z.b)/2/45*.045:0;if(rem<=.07-off){pt._d=1;if(Math.random()<.85){m.aim.x=pt.tx+(Math.random()-.5)*.1;m.aim.y=pt.ty+(Math.random()-.5)*.1+(M&&M.call&&M.call.k==='ground'?.05:M&&M.call&&M.call.k==='fly'?-.03:0);m.doSwing(M&&M.call&&M.call.k==='ground'?'contact':'power');}}}}
 out.push(log.join('\n'));out.push('END: '+document.getElementById('drtitle').textContent+' | '+document.getElementById('drhead').textContent+' | '+document.getElementById('drtext').textContent+' | '+document.getElementById('drstreak').textContent+' | state '+S.state+' mode '+S.mode+' balls/strikes '+S.balls+'/'+S.strikes+' inning '+S.inning+'\nstates: '+Object.keys(seen).join(','));
 return out.join('\n');}catch(e){return String(e.stack).slice(0,400);}}));
await p.evaluate(()=>{document.getElementById('dres').hidden=true;__mode.shot();const m=__mm,S=m.S;let g=0;while(g++<3000&&S.state!=='ready'){m.step(1/60,1/60);if(S.state==='walkup')m.doSwing('contact');}for(let k=0;k<30;k++)m.step(1/60,1/60);m.draw();});
await p.waitForTimeout(500);await p.screenshot({path:'sh1'+(MOB?'m':'')+'.png'});
await b.close();})();
