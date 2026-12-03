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
console.log(await p.evaluate(()=>{const m=__mm,S=m.S;try{document.getElementById('tut').hidden=true;document.getElementById('podx').hidden=true}catch(e){};const R0=m.renderer.render;m.renderer.render=()=>{};const out=[];
 for(let T=0;T<40&&out.length<4;T++){m.newGame();let g=0;while(g++<3000&&S.state!=='ready'){m.sim(1/60);if(S.state==='walkup')m.doSwing('contact');}S.bases=[1,0,0];__sync();for(let k=0;k<25;k++)m.step(1/60,1/60);const bi=S.bi,o0=S.outs;const b=document.getElementById('stealbtn');b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));b.click();if(!S.stealArm)continue;
  let n=0;while(n++<200000&&S.state!=='flight'&&S.bi===bi&&S.state!=='qte'){m.sim(S.state==='pitch'?1/240:1/60);const pt=m.pitch;if(S.state==='pitch'&&pt&&!pt._d){const rem=pt.dur-(m.now()-pt.t0);if(rem<=.07){pt._d=1;m.aim.x=pt.tx;m.aim.y=pt.ty+.09;m.doSwing('contact');}}}
  if(S.state!=='flight')continue;const pl=m.flight.play;if(!(pl.type==='out'&&pl.label==='GROUND OUT'))continue;
  let w=0;while(w++<4000&&S.bi===bi&&S.state!=='over'){m.sim(1/60);if(S.state==='walkup')break;}
  out.push('grounder dp='+!!pl.dp+' -> outs '+o0+'>'+S.outs+' bases '+S.bases+' pop "'+document.querySelector('#pop .s').textContent+'"');}
 m.renderer.render=R0;return out.join('\n')||'no hit-and-run grounder seen';}));
await b.close();})();
