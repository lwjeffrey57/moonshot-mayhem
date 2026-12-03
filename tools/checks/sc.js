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
console.log(await p.evaluate(()=>{try{const m=__mm,S=m.S,P=__pd.PD;try{document.getElementById('tut').hidden=true;localStorage.setItem('mm_ptut3','1');localStorage.setItem('mm_odpf','1')}catch(e){};m.DBG.pd=true;m.DBG.nodq=true;m.DBG.info=false;m.renderer.render=()=>{};const out=[];
 const days=[];for(let i=1;i<=28;i++)days.push('2026-12-'+String(i).padStart(2,'0'));const specs=days.map(d=>__scn.daily(d));
 out.push('same date twice identical: '+(__scn.daily('2026-12-01').text===__scn.daily('2026-12-01').text));
 out.push('28 days -> '+new Set(specs.map(z=>z.text)).size+' different scenarios');
 const wk=specs.slice(6,13).map(z=>new Date(z.date+'T12:00:00').toDateString().slice(0,3)+' ['+z.kind+'] '+z.text);out.push('one week:\n  '+wk.join('\n  '));
 let won=0,lost=0,open=0,bad=0,pw=0,pl=0,po=0;const T0=Date.now();
 for(const z of specs.slice(0,14)){if(Date.now()-T0>200000)break;const st=__scn.start(z);
  if(z.pitch){const okSetup=P.on&&P.outs===z.sit.outs&&P.bases.join()===z.sit.bases.join()&&P.k===z.k;if(!okSetup)bad++;let n=0,r=null;
   while(n++<60000&&(r=__scn.check())===null){m.step(1/30,1/30);if(document.getElementById('podx')&&!document.getElementById('podx').hidden)document.getElementById('podx').hidden=true;if(S.state==='pduel'&&P.ph===-1)P.t=m.now()-9;
    if(S.state==='pduel'&&P.ph===0){__pd.pick((Math.random()*4)|0);const sx=Math.random()<.5?-1:1;P.tx=sx*.22;P.ty=.55+Math.random()*.6;__pd.tap();}
    else if(S.state==='pduel'&&P.ph===1){if(P.pwOn){if(m.now()-P.pwT>=.86)__pd.tap();}else if(m.now()-P.t>=.84*__pd.q().T)__pd.tap();}}
   if(r===true)pw++;else if(r===false)pl++;else po++;
   // let the half finish so the next scenario starts clean
   let k=0;while(k++<30000&&P.on){m.step(1/30,1/30);if(S.state==='pduel'&&P.ph===-1)P.t=m.now()-9;if(S.state==='pduel'&&P.ph===0){__pd.pick(0);P.tx=0;P.ty=.8;__pd.tap();}else if(S.state==='pduel'&&P.ph===1){__pd.tap();}}
   continue;}
  const okSetup=S.outs===z.sit.outs&&S.bases.join()===z.sit.bases.join()&&S.runs===z.score.runs&&S.opp===z.score.opp;if(!okSetup)bad++;
  let g=0,r=null;while(g++<200000&&(r=__scn.check())===null){m.sim(S.state==='pitch'?1/240:1/60);if(['walkup','pod','hbp','pchange','hbprun','brawl','trot','celebrate','celly2','qte'].includes(S.state))m.doSwing('contact');
   const pt=m.pitch;if(S.state==='pitch'&&pt&&!pt._d){const rem=pt.dur-(m.now()-pt.t0);if(rem<=.07){pt._d=1;if(pt.inZone){m.aim.x=pt.tx+(Math.random()-.5)*.1;m.aim.y=pt.ty+(Math.random()-.5)*.1;m.doSwing('power');}}}}
  if(r===true)won++;else if(r===false)lost++;else open++;}
 out.push('batting-type days played '+(won+lost+open)+': goal met '+won+', missed '+lost+', never resolved '+open);
 out.push('pitching-type days played '+(pw+pl+po)+': goal met '+pw+', missed '+pl+', never resolved '+po);out.push('wrong setup '+bad);
 m.newGame();out.push('normal game after: scn '+(S.scn?'STILL SET':'clear')+' inning '+S.inning+' outs '+S.outs+' bases '+S.bases+' pitching '+P.on);
 return out.join('\n');}catch(e){return String(e.stack).slice(0,400);}}));
await b.close();})();
