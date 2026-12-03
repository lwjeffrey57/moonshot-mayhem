const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const [W,H,LEFT]=[+process.argv[2],+process.argv[3],process.argv[4]==='L'];
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:W,height:H},hasTouch:true,isMobile:true});p.on('pageerror',e=>console.log('ERR:',e.message));
const N=__dirname+'/node_modules/three/',R=(require('path').resolve(__dirname,'../..')+'/');
await p.route('**/*',r=>{const u=r.request().url();
 if(u.includes('three.min.js'))return r.fulfill({path:N+'build/three.min.js',contentType:'text/javascript'});
 {const m=u.match(/examples\/js\/(.*)$/);if(m)return r.fulfill({path:N+'examples/js/'+m[1],contentType:'text/javascript'});}
 if(u==='http://local.test/')return r.fulfill({path:__dirname+'/page.html',contentType:'text/html'});
 const f=decodeURIComponent(u.replace('http://local.test/','').split('?')[0]);
 if(f&&fs.existsSync(R+f)&&fs.statSync(R+f).isFile())return r.fulfill({path:R+f});
 r.abort();});
await p.addInitScript(()=>{window.__mmManual=true;});await p.goto('http://local.test/');
await p.waitForFunction('window.__mm&&__mm.MX.ready&&__mm.MX.pit&&__mm.RUN.list.length===4',{timeout:90000});
await p.waitForTimeout(9000);
const RV=+process.argv[5];
const out=await p.evaluate(([LEFT,RV])=>new Promise(res=>{try{const m=__mm,S=m.S;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready'){m.sim(1/60);if(g%7===0&&S.state!=='ready')m.doSwing('contact');}
 m.DBG.hbp=true;m.DBG.nobrawl=true;S.bi=4;try{m.toReady();}catch(e){}const MR=Math.random;let seen=[];g=0;while(g++<9000&&S.state!=='hbprun'){if(/^hbp/.test(S.state))Math.random=()=>RV;m.sim(1/60);if(seen[seen.length-1]!==S.state)seen.push(S.state);if(S.state==='ready'&&S.balls+S.strikes>0&&g%5===0)m.doSwing('contact');}
 Math.random=MR;for(let k=0;k<40;k++)m.sim(1/60);m.renderer.render=m.__r||(()=>{});
 setTimeout(()=>{const W=innerWidth,H=innerHeight,o={seen:seen.join('>'),state:S.state};for(const id of ['walk','pop','statfx','card','touch','apad']){const e=document.getElementById(id);if(!e)continue;const q=e.getBoundingClientRect();if(q.width<2)continue;o[id]={cx:+(100*(q.left+q.right)/2/W).toFixed(1),cy:+(100*(q.top+q.bottom)/2/H).toFixed(1),w:+(100*q.width/W).toFixed(1),h:+(100*q.height/H).toFixed(1),hid:e.hidden};}
 o.walkText=document.getElementById('walk').innerText.replace(/\s+/g,' ');o.popText=document.getElementById('pop').innerText.replace(/\s+/g,' ');res(JSON.stringify(o));},300);}catch(e){res(String(e.stack).slice(0,400));}}),[LEFT,RV]);
console.log(W+'x'+H,RV,out);
await p.screenshot({path:`hbp_${W}x${H}_${RV}.png`,timeout:60000});
await b.close();})();
