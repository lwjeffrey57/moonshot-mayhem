// Q54: force a plain homer off a light tower (rig-only patch adds DBG.shot='raw') and shoot stills
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.argv[2]||'.';
const L=(...a)=>fs.appendFileSync(OUT+'/log.txt',a.join(' ')+'\n');(async()=>{
const MODE=process.argv[3]||'up',BR=process.argv[4]==='brawl',STEP=+(process.argv[5]||12);const W=MODE==='up'?440:956,H=MODE==='up'?956:440;
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:W,height:H},hasTouch:true,isMobile:true,deviceScaleFactor:1});p.on('pageerror',e=>L('ERR:',e.message));
const N=__dirname+'/node_modules/three/',R=(require('path').resolve(__dirname,'../..')+'/');
await p.route('**/*',r=>{const u=r.request().url();
 if(u.includes('three.min.js'))return r.fulfill({path:N+'build/three.min.js',contentType:'text/javascript'});
 {const m=u.match(/examples\/js\/(.*)$/);if(m)return r.fulfill({path:N+'examples/js/'+m[1],contentType:'text/javascript'});}
 if(u==='http://local.test/'){let h=fs.readFileSync(__dirname+'/page.html','utf8');const a="else if(DBG.shot==='comeback'){",c="function wallV(";if(h.split(a).length!==2||h.split(c).length!==2)L('PATCH MISS');
  h=h.replace(a,"else if(DBG.shot==='raw'){phi=DBG.raw[0];la=DBG.raw[1];v=DBG.raw[2];kind='';}"+a).replace("let tr=simulate(p0,v0,spin,fopt);","let tr=simulate(p0,v0,spin,fopt);if(DBG.shot==='raw'){const D9=Math.PI/180;S9:for(const dp of [0,1,-1,2,-2,3,-3])for(const l9 of [28,32,24,36])for(let q=42;q<=76;q+=1){const a9=(DBG.raw[0]+dp)*D9,e9=l9*D9,w9=new V3(Math.sin(a9)*Math.cos(e9),Math.sin(e9),-Math.cos(a9)*Math.cos(e9)).multiplyScalar(q),t9=simulate(p0,w9,spin,fopt);if(t9.twT&&t9.hr){v0.copy(w9);tr=t9;window.__twhit=[DBG.raw[0]+dp,l9,q,t9.twT,t9.tag,t9.dist];break S9;}}}").replace(c,"window.__simu=(a,b)=>simulate(a,b);window.__twp=()=>TWP;"+c);return r.fulfill({body:h,contentType:'text/html'});}
 const f=decodeURIComponent(u.replace('http://local.test/','').split('?')[0]);
 if(f&&fs.existsSync(R+f)&&fs.statSync(R+f).isFile())return r.fulfill({path:R+f});
 r.abort();});
await p.addInitScript(()=>{window.__mmManual=true;});await p.goto('http://local.test/');
await p.waitForFunction('window.__mm&&__mm.MX.ready&&__mm.MX.pit&&__mm.RUN.list.length===4',{timeout:90000});
await p.waitForTimeout(9000);
const pick=[+(process.argv[6]||24),+(process.argv[7]||28),60];
await p.evaluate(pk=>{const m=__mm;window.__rr=m.renderer.render.bind(m.renderer);m.renderer.render=()=>{};m.DBG.auto=true;m.DBG.shot='raw';m.DBG.raw=[pk[0],pk[1],pk[2]];m.newGame&&m.newGame();},pick);
let seen=0,shots=0,log=[];const RF=()=>p.evaluate(()=>{const m=__mm,f=m.renderer.render;m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=f;});
for(let i=0;i<3000&&shots<10;i++){const s=await p.evaluate(()=>{const m=__mm;m.step(1,1/60);const e=document.getElementById('pop');return {t:e?e.innerText.replace(/\s+/g,' ').trim():''};});
 if(s.t&&log[log.length-1]!==s.t){log.push(i+':'+s.t);}
 if(/OUTTA|GONE|TOWER|IRONWORK/.test(s.t)&&!seen)seen=i;
 if(seen&&(i-seen)%50===40){await RF();await p.waitForTimeout(350);await p.screenshot({path:OUT+'/tw_'+shots+'.png'});const all=await p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>e.children.length===0&&e.offsetParent&&/TOWER|IRONWORK|GONE|FT/.test(e.textContent)).map(e=>e.id+'='+e.textContent.trim().slice(0,60)).join(' | '));L('shot',shots,'i',i,all);shots++;}}
L('twhit',JSON.stringify(await p.evaluate(()=>window.__twhit||0)));L('seen',seen,'calls',JSON.stringify(log));await b.close();})();
