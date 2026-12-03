const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR:',e.message));p.on('console',m=>{if(/failed|unavailable/.test(m.text()))console.log('C',m.text().slice(0,300))});
const N=__dirname+'/node_modules/three/',R=(require('path').resolve(__dirname,'../..')+'/');
await p.route('**/*',r=>{const u=r.request().url();
 if(u.includes('three.min.js'))return r.fulfill({path:N+'build/three.min.js',contentType:'text/javascript'});
 {const m=u.match(/examples\/js\/(.*)$/);if(m)return r.fulfill({path:N+'examples/js/'+m[1],contentType:'text/javascript'});}
 const f=u.split('/').pop();if(/^(lander\.txt|dome\.txt|ufo\.txt|soda\.txt|fuel\.txt|mc\.txt|sat\.txt|dish\.txt|dugout\.txt|rocket\.txt|tower\.txt|vboard\.txt|bat\.txt|clips\.json|ely\.txt|ely_clips(\.min)?\.json|park_clips\.json|ely_[dnsg]\.jpg|van\.txt|van_[dns]\.jpg|glove\.txt|exo\.txt|exo_(body|suit)\.jpg|moon_[dn]\.jpg|earth\.png|stars\.jpg|clap[12]\.mp3|sky\.jpg|sky_m\.jpg|crypto\.txt|alien\.txt|crypto_[dn]\.jpg|alien_[dn][01]\.jpg|(racer|zlorp|drake|maynar|jones|parker|exored|dreyar|david|jolleen|abe|romero|astra|brady|demon|olivia|dummy)(\.txt|_[dn][01]\.jpg))$/.test(f))return r.fulfill({path:R+f,contentType:f.endsWith('jpg')?'image/jpeg':'text/plain'});
 if(u==='http://local.test/')return r.fulfill({path:__dirname+'/page.html',contentType:'text/html'});
 r.abort();});
await p.addInitScript(()=>{try{localStorage.setItem('mm_od','1')}catch(e){}window.__mmManual=true;try{localStorage.setItem('mm_walk','0');localStorage.setItem('mm_games','50');}catch(e){}});await p.goto('http://local.test/');
await p.waitForFunction('window.__mm&&__mm.MX.ready&&__mm.MX.pit&&__mm.RUN.list.length===4&&__mm.fielders.filter(f=>f.defActs&&f.defActs.length).length>=7',{timeout:60000});
const NG=+process.argv[2]||10;
const FL=process.argv[3]||'';console.log(FL||'normal',await p.evaluate(([N,FL])=>{const m=__mm;if(FL==='rob')m.DBG.rob=true;else m.DBG.fl=FL;const S=m.S,c={},tags={},gs=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5;let runs=0,pa=0,contacts=0,seen=null,err=0;
 const add=(o,k)=>o[k]=(o[k]||0)+1;
 for(let game=0;game<N;game++){m.newGame();let g=0,lb=-1,ls=0,lbb=0;
  while(g++<400000){const st=S.state;try{m.sim(st==='pitch'?1/240:1/30);}catch(e){err++;if(err<3)add(c,'ERR '+e.message.slice(0,60));break;}
   if(S.state==='over'||S.state==='end'&&g>390000)break;const pt=m.pitch;
   if(S.state==='pitch'&&pt&&!pt._d){const rem=pt.dur-(m.now()-pt.t0);if(pt._lead===undefined){pt._lead=.07+gs()*.07;pt._sw=pt.inZone?Math.random()<.85:Math.random()<.3;pt._pw=Math.random()<.5;}
     if(rem<=pt._lead){pt._d=1;if(pt._sw){m.aim.x=pt.tx+gs()*.1;m.aim.y=pt.ty+gs()*.1;m.doSwing(pt._pw?'power':'contact');}}}
   const F=m.flight;if(F&&F!==seen){seen=F;contacts++;const pl=F.play;add(c,pl.type==='hit'?['1B','2B','3B'][pl.bases-1]:pl.type==='hr'?'HR':pl.type==='foul'?'foul':'out:'+pl.label);if(pl.tag)add(tags,pl.tag);if(F.tr.tag)add(tags,'tr:'+F.tr.tag);}
   if(S.bi!==lb){lb=S.bi;pa++;}}
  runs+=S.runs;}
 const keys=Object.keys(c).sort();return N+' games, '+pa+' PA, '+contacts+' balls in play/foul, runs/game '+(runs/N).toFixed(1)+'\n'+keys.map(k=>k+' '+c[k]+' ('+(c[k]/contacts*100).toFixed(1)+'%)').join(' | ')+'\nTAGS '+JSON.stringify(tags);},[NG,FL]));
await b.close();})();
