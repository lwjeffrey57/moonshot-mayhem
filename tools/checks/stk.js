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
console.log(await p.evaluate(()=>{try{const K=__streak,out=[];let bad=0;const eq=(name,got,want)=>{const ok=JSON.stringify(got)===JSON.stringify(want);if(!ok)bad++;out.push((ok?'ok  ':'BAD ')+name+(ok?'':' got '+JSON.stringify(got)+' want '+JSON.stringify(want)));};
 const day=(n)=>{const d=new Date(Date.UTC(2026,11,1+n));return d.toISOString().slice(0,10);};
 // 1. seven days in a row -> streak 7, one freeze earned
 let z=K.fresh();let ev;for(let i=0;i<7;i++){ev=K.play(z,2,day(i)).ev;}eq('7 straight days: streak',z.n,7);eq('7 straight days: freeze earned',[z.freezes,ev.earned],[1,1]);
 // 2. replay same day does not double count, keeps best stars
 K.play(z,1,day(6));eq('same-day replay: streak unchanged',z.n,7);eq('same-day replay: best stars kept',z.stars[day(6)],2);K.play(z,3,day(6));eq('same-day better score kept',z.stars[day(6)],3);
 // 3. miss one day with a freeze -> streak survives, freeze spent
 eq('view after 1 missed day',K.view(z,day(8)).state,'frozen');ev=K.play(z,1,day(8)).ev;eq('missed day covered: streak',z.n,8);eq('missed day covered: freeze spent',[z.freezes,ev.used],[0,1]);
 // 4. miss a day with no freeze -> streak resets to 1
 eq('view with no freeze',K.view(z,day(10)).state,'broken');ev=K.play(z,0,day(10)).ev;eq('no freeze: streak restarts',[z.n,ev.broke],[1,true]);eq('best is remembered',z.best,8);
 // 5. freezes cap at three
 z=K.fresh();for(let i=0;i<35;i++)K.play(z,1,day(i));eq('35 days: streak',z.n,35);eq('freezes capped at 3',z.freezes,3);
 // 6. three missed days with three freezes survive; four do not
 let a=JSON.parse(JSON.stringify(z));K.play(a,1,day(38));eq('3 missed days, 3 freezes: survives',[a.n,a.freezes],[36,0]);let b2=JSON.parse(JSON.stringify(z));K.play(b2,1,day(39));eq('4 missed days: broken',b2.n,1);
 // 7. a full year
 z=K.fresh();for(let i=0;i<365;i++)K.play(z,1,day(i));eq('365 days',[z.n,z.best,z.total],[365,365,365]);eq('star history is trimmed',Object.keys(z.stars).length<=40,true);
 // 8. survives save and load, and a corrupt save does not crash
 K.save(z);eq('save and load',K.load().n,365);localStorage.setItem('mm_streak1','{not json');eq('corrupt save -> fresh',K.load().n,0);localStorage.removeItem('mm_streak1');
 // 9. month and year boundaries
 eq('gap across a year end',K.gap('2026-12-31','2027-01-01'),1);eq('gap across a leap day',K.gap('2028-02-28','2028-03-01'),2);
 return out.join('\n')+'\n'+(bad?bad+' BAD':'ALL OK');}catch(e){return String(e.stack).slice(0,400);}}));
await b.close();})();
