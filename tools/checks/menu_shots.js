// Stills and measurements of the menu screens (Q13). Usage: node menu_shots.js W H tag [touch|mouse] [all]
// e.g. node menu_shots.js 440 956 phone touch all ; node menu_shots.js 956 440 side touch ; node menu_shots.js 1280 720 pc mouse
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const [W,H,TAG]=[+process.argv[2],+process.argv[3],process.argv[4]||'x'];const TOUCH=(process.argv[5]||'touch')==='touch',ALL=process.argv[6]==='all';
const OUT=process.env.MENU_OUT||'/tmp/claude-0/-home-user-moonshot-mayhem/2b130757-8f1f-58de-aabf-f4d036bb9673/scratchpad/menus/';
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:W,height:H},hasTouch:TOUCH,isMobile:TOUCH});p.on('pageerror',e=>console.log('ERR:',e.message));
const N=__dirname+'/node_modules/three/',R=(require('path').resolve(__dirname,'../..')+'/');
await p.route('**/*',r=>{const u=r.request().url();
 if(u.includes('three.min.js'))return r.fulfill({path:N+'build/three.min.js',contentType:'text/javascript'});
 {const m=u.match(/examples\/js\/(.*)$/);if(m)return r.fulfill({path:N+'examples/js/'+m[1],contentType:'text/javascript'});}
 if(u==='http://local.test/')return r.fulfill({path:__dirname+'/page.html',contentType:'text/html'});
 const f=decodeURIComponent(u.replace('http://local.test/','').split('?')[0]);
 if(f&&fs.existsSync(R+f)&&fs.statSync(R+f).isFile())return r.fulfill({path:R+f});
 r.abort();});
await p.addInitScript(()=>{window.__mmManual=true;try{localStorage.setItem('mm_tutoff','1');}catch(e){}});await p.goto('http://local.test/');
await p.waitForFunction('window.__mm&&__mm.MX.ready&&__mm.MX.pit&&__mm.RUN.list.length===4',{timeout:120000});
await p.waitForFunction("document.getElementById('title').classList.contains('home')",{timeout:120000});
await p.waitForTimeout(2500);
const draw=()=>p.evaluate(()=>{try{__mm.step(1,1/120);}catch(e){return String(e);}});
const shot=async n=>{await draw();await p.waitForTimeout(350);await p.screenshot({path:OUT+TAG+'_'+n+'.jpg',type:'jpeg',quality:68,timeout:60000});console.log('shot',TAG+'_'+n);};
const rects=(sel)=>p.evaluate((sel)=>{const o={};for(const s of sel){const e=document.querySelector(s);if(!e){o[s]=null;continue;}const q=e.getBoundingClientRect(),c=getComputedStyle(e);o[s]=[Math.round(q.left),Math.round(q.top),Math.round(q.width),Math.round(q.height),c.fontSize,c.fontFamily.slice(0,22),c.display];}return JSON.stringify(o);},sel);
const click=id=>p.evaluate(id=>document.getElementById(id).click(),id);
// 1. home
await shot('home');
console.log('HOME',await rects(['#menu','.htop','#hset','#hlv','.hcard','.hcrest','.hhero','.hemb','.hslide h3','#hplay','#hcap','.hdots','.htabs','#thome','#hprev','#hnext']));
if(ALL||true){for(const i of [1,3,6]){await p.evaluate(i=>{const H=document.getElementById('hhero');H.scrollTo({left:(i+1)*H.clientWidth,behavior:'auto'});H.dispatchEvent(new Event('scroll'));},i);await p.waitForTimeout(400);await shot('home_mode'+i);}
 await p.evaluate(()=>{const H=document.getElementById('hhero');H.scrollTo({left:H.clientWidth,behavior:'auto'});H.dispatchEvent(new Event('scroll'));});await p.waitForTimeout(300);}
// 2. settings
await click('mset');await shot('settings');console.log('SET',await rects(['#opts','#wk','#sens1','#resetbtn','#credits','#setback','#godiag']));await click('setback');
if(ALL){
 await click('msquad');await shot('squad_batters');console.log('SQ',await rects(['.sqhead','#sqteam','.sqtabs','#sqlist','.sqc','.sqc .cd','.sqbench','.htabs.sqt']));
 await p.evaluate(()=>document.querySelector('#sqlist .sqc').click());await shot('player_card');console.log('BC',await rects(['#bcin','#bcup','#bcx']));await click('bcx');
 await click('sqtp');await shot('squad_pitchers');await click('sqtb');await click('sqback');
 await click('mprof');await shot('profile');console.log('PF',await rects(['#prof .ohead','#pfin','#pfteam','#pfweek','#pfstats','#pfstats .slab','#pfbdg','#pfback']));
 await click('pfcel');await shot('celebrations');console.log('CEL',await rects(['#cels .ohead','#celnote','#cellist','#cellist button','#celback']));await click('celback');
 await click('pfbdg');await shot('trophies');console.log('BDG',await rects(['#bdgs h2','#bdgtree','#bdgl','#bdgl div','#bdgs .cta']));await p.evaluate(()=>document.querySelector('#bdgs .cta').click());await click('pfback');
 await click('hinv');await shot('invite');console.log('INV',await rects(['#inv .logo .b','#invbox','#invme','#invshare','#invlad div','#invin','#invgo','#invback']));await click('invback');
 await click('mderby');await shot('derby_pick');console.log('DP',await rects(['#dpick .ohead','#dplist','#dplist button','#dpback']));await click('dpback');
}
// 3. a game, paused
const st=await p.evaluate(()=>{const m=__mm,S=m.S;const rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<4000&&S.state!=='ready'){m.sim(1/60);}m.renderer.render=rr;return S.state;});
console.log('state after newGame',st);
await p.evaluate(()=>document.getElementById('pausebtn').click());await shot('pause');
console.log('PAUSE',await rects(['#pause','#pause .logo','#pause .logo .b','#resume','#psetbtn','#quit','#pause>.tag','#pausebtn']));
await click('psetbtn');await shot('pause_settings');console.log('PSET',await rects(['#pset','#cambtn','#sens2','#howbtn','#psetback']));await click('psetback');
await click('resume');
// 4. between halves: CHANGE SIDES?
const st2=await p.evaluate(()=>{const m=__mm,S=m.S;m.DBG.pd=true;const rr=m.renderer.render;m.renderer.render=()=>{};let g=0;while(g++<20000&&S.state!=='pask'&&S.state!=='pduel'&&S.state!=='over'){if(S.state==='ready'||S.state==='windup'||S.state==='pitch'){S.outs=2;S.strikes=2;S.balls=0;}m.sim(1/60);if(g%45===0&&S.state==='pitch')m.doSwing('power');}m.renderer.render=rr;return S.state+' inn '+S.inning+' g '+g;});
console.log('state for halves',st2);
if(st2.startsWith('pask')){await shot('change_sides');console.log('ASK',await rects(['#pdask','#pdask b','#pdyes','#pdno']));}
// 5. FINAL
await p.evaluate(()=>{const m=__mm,S=m.S;try{document.getElementById('pdask').hidden=true;}catch(e){}S.runs=7;S.opp=3;S.hits=11;S.hrs=3;S.longest=463;S.bestStreak=4;m.endGame();});
await shot('final');console.log('FINAL',await rects(['#over','#over .logo .b','#rating .res','#rating .gr','#rating .st','#rating .ti','#final','#final .slab','#again','#overmenu']));
if(ALL){ // a mode result card (daily)
 await click('overmenu');await p.evaluate(()=>{try{window.__home.end(true,{spec:{text:'Runner on second, one out. Drive him in.',kind:'x'},bi0:99,hrs0:0,runs0:0});}catch(e){console.log(e);}});await shot('daily_result');console.log('DRES',await rects(['#drtitle','#drhead','#drstars','#drtext','#drstreak','#drxp','#dragain','#drmenu']));}
await b.close();})();
