const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const MOB=process.argv[2]==='m';const p=await b.newPage(MOB?{viewport:{width:414,height:800},hasTouch:true,isMobile:true}:{viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR:',e.message));p.on('console',m=>{if(/failed|unavailable|not loaded|swap/.test(m.text()))console.log('C',m.text().slice(0,300))});
const N=__dirname+'/node_modules/three/',R=(require('path').resolve(__dirname,'../..')+'/');
await p.route('**/*',r=>{const u=r.request().url();
 if(u.includes('three.min.js'))return r.fulfill({path:N+'build/three.min.js',contentType:'text/javascript'});
 {const m=u.match(/examples\/js\/(.*)$/);if(m)return r.fulfill({path:N+'examples/js/'+m[1],contentType:'text/javascript'});}
 const f=u.split('/').pop();if(/^(dugout\.txt|rocket\.txt|tower\.txt|vboard\.txt|bat\.txt|clips\.json|ely\.txt|ely_clips(\.min)?\.json|park_clips\.json|ely_[dnsg]\.jpg|van\.txt|van_[dns]\.jpg|glove\.txt|exo\.txt|exo_(body|suit)\.jpg|moon_[dn]\.jpg|earth\.png|stars\.jpg|sky\.jpg|sky_m\.jpg|crypto\.txt|alien\.txt|crypto_[dn]\.jpg|alien_[dn][01]\.jpg|(racer|zlorp|drake|maynar|jones|parker|exored|dreyar|david|jolleen|abe|romero|astra|brady|demon|olivia|dummy)(\.txt|_[dn][01]\.jpg))$/.test(f))return r.fulfill({path:R+f,contentType:f.endsWith('jpg')?'image/jpeg':'text/plain'});
 if(u==='http://local.test/')return r.fulfill({path:__dirname+'/page.html',contentType:'text/html'});
 r.abort();});
await p.addInitScript(()=>{window.__mmManual=true;});await p.goto('http://local.test/');
await p.waitForFunction('window.__mm&&__mm.MX.ready&&__mm.MX.pit&&__mm.RUN.list.length===4&&__mm.fielders.filter(f=>f.defActs&&f.defActs.length).length>=7',{timeout:60000});
console.log(await p.evaluate(()=>{const m=__mm,S=m.S;try{document.getElementById('tut').hidden=true}catch(e){};m.DBG.mash=true;m.newGame();let g=0;while(g++<3000&&S.state!=='ready'){m.sim(1/60);if(S.state==='walkup')m.doSwing('contact');}S.bases=[1,0,0];S.balls=1;S.strikes=1;__sync();for(let k=0;k<25;k++)m.step(1/60,1/60);m.draw();const b=document.getElementById('stealbtn'),r=b.getBoundingClientRect();return 'state '+S.state+' btn '+b.className+' '+b.textContent+' rect '+[r.left,r.top,r.right,r.bottom].map(Math.round);}));
await p.screenshot({path:'steal'+(MOB?'m':'')+'.png'});
const r=await p.locator('#stealbtn').boundingBox();if(MOB)await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);else await p.mouse.click(r.x+r.width/2,r.y+r.height/2);
console.log(await p.evaluate(()=>{const m=__mm,S=m.S;const a='armed '+S.stealArm+' btn '+document.getElementById('stealbtn').textContent+' state '+S.state;let n=0;while(n++<3000&&!S.stealCut&&S.state!=='qte'){m.sim(1/120);}window.__s0=S.stealCut&&S.stealCut.R&&S.stealCut.R.s;return a+' -> cut '+(S.stealCut&&S.stealCut.k)+' state '+S.state+' count '+S.balls+'-'+S.strikes;}));
console.log(await p.evaluate(()=>{const m=__mm,S=m.S;let n=0;while(n++<400&&S.stealCut&&m.now()-S.stealCut.r0<.6)m.step(1/60,1/60);m.draw();return 'runner s '+__s0+' -> '+S.stealCut.R.s.toFixed(2)+' vis '+S.stealCut.R.fig.root.visible;}));await p.screenshot({path:'stealrun'+(MOB?'m':'')+'.png',timeout:170000});await p.evaluate(()=>{const m=__mm,S=m.S;let n=0;while(n++<400&&S.stealCut&&m.now()-S.stealCut.t<.75)m.step(1/60,1/60);m.draw();});await p.screenshot({path:'stealcut'+(MOB?'m':'')+'.png'});
console.log(await p.evaluate(()=>{const m=__mm,S=m.S;let n=0;while(n++<2000&&!(S.state==='qte'&&__QT.ph==='input'))m.sim(1/60);return S.state+' '+__QT.kind+' '+__QT.ph;}));
for(let i=0;i<40;i++){await p.keyboard.press('Space');await p.evaluate(()=>{for(let k=0;k<4;k++)__mm.sim(1/60);});}
console.log(await p.evaluate(()=>{const m=__mm,S=m.S;let n=0;while(n++<1500&&S.state==='qte')m.sim(1/60);for(let k=0;k<30;k++)m.step(1/60,1/60);return 'after: '+S.state+' bases '+S.bases+' outs '+S.outs+' count '+S.balls+'-'+S.strikes;}));
await b.close();})();
