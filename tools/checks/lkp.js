const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const MOB=process.argv[2]==='m';const p=await b.newPage(MOB?{viewport:{width:414,height:800},hasTouch:true,isMobile:true}:{viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR:',e.message));p.on('console',m=>{if(/failed|unavailable|not loaded|swap/.test(m.text()))console.log('C',m.text().slice(0,300))});
const N=__dirname+'/node_modules/three/',R=(require('path').resolve(__dirname,'../..')+'/');
await p.route('**/*',r=>{const u=r.request().url();
 if(u.includes('three.min.js'))return r.fulfill({path:N+'build/three.min.js',contentType:'text/javascript'});
 {const m=u.match(/examples\/js\/(.*)$/);if(m)return r.fulfill({path:N+'examples/js/'+m[1],contentType:'text/javascript'});}
 const f=u.split('/').pop();if(/^(tower\.txt|vboard\.txt|bat\.txt|clips\.json|ely\.txt|ely_clips(\.min)?\.json|park_clips\.json|ely_[dnsg]\.jpg|van\.txt|van_[dns]\.jpg|glove\.txt|exo\.txt|exo_(body|suit)\.jpg|moon_[dn]\.jpg|earth\.png|stars\.jpg|sky\.jpg|sky_m\.jpg|crypto\.txt|alien\.txt|crypto_[dn]\.jpg|alien_[dn][01]\.jpg|(racer|zlorp|drake|maynar|jones|parker|exored|dreyar|david|jolleen|abe|romero|astra|brady|demon|olivia|dummy)(\.txt|_[dn][01]\.jpg))$/.test(f))return r.fulfill({path:R+f,contentType:f.endsWith('jpg')?'image/jpeg':'text/plain'});
 if(u==='http://local.test/')return r.fulfill({path:__dirname+'/page.html',contentType:'text/html'});
 r.abort();});
await p.addInitScript(()=>{window.__mmManual=true;});await p.goto('http://local.test/');
await p.waitForFunction('window.__mm&&__mm.MX.ready&&__mm.MX.pit&&__mm.RUN.list.length===4&&__mm.fielders.filter(f=>f.defActs&&f.defActs.length).length>=7',{timeout:60000});
const r=await p.evaluate(()=>{const m=__mm,S=m.S;try{document.getElementById('tut').hidden=true;localStorage.setItem('mm_lkx','1')}catch(e){};window.__R0=m.renderer.render;m.renderer.render=()=>{};m.newGame();const gs=()=>(Math.random()-.5)*.06;let g=0,seen='';
 const T0=Date.now();while(g++<900000&&Date.now()-T0<150000){if(S.state==='over'||S.state==='end')m.newGame();m.sim(S.state==='pitch'?1/240:1/60);if(m.flight&&m.flight.play&&m.flight.play.type==='hr'&&m.flight.admire)m.flight.admire=false;if(S.state==='celebrate'||S.state==='result'||(S.state==='flight'&&g%3===0))m.draw();if(S.state==='walkup')m.doSwing('contact');__LU.forEach(q=>{if(!q.lock)q.hs=1;});const pt=m.pitch;if(S.state==='pitch'&&pt&&!pt._d){const rem=pt.dur-(m.now()-pt.t0);if(rem<=.07){pt._d=1;m.aim.x=pt.tx+gs();m.aim.y=pt.ty+gs();m.doSwing('power');}}
  const L=__lk;window.__d=window.__d||{};if(L.pend)__d.pend=1;if(L.hr&&L.cel)__d.cel=(S.state+(L.plate?'P':''));if(S.state==='celebrate')__d.c=1;if(L.hr&&L.plate&&L.cel&&S.state==='celebrate'&&m.now()>L.t+.42&&m.now()-S.t>1.6){seen='clip '+L.clip+' opacity '+(()=>{let o=1;m.MX.obj.traverse(n=>{if(n.isMesh&&n.material&&n.material.opacity<o)o=n.material.opacity;});return o;})()+' visible '+m.MX.obj.visible+' plate cut at '+(m.now()-S.t).toFixed(2)+'s trot '+(m.flight&&m.flight.trot);break;}}
 m.renderer.render=__R0;for(let k=0;k<3;k++)m.step(1/60,1/60);m.draw();return JSON.stringify(window.__d)+seen+' state '+S.state+' a.vis '+(__lk.a&&__lk.a.visible);});
console.log(r);await p.waitForTimeout(400);await p.screenshot({path:'lkp'+(MOB?'m':'')+'.png',timeout:120000});await b.close();})();
