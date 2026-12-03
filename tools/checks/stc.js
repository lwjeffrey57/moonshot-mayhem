const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const [W,H,LEFT]=[+process.argv[2],+process.argv[3],process.argv[4]==='L'];
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:W,height:H},hasTouch:true,isMobile:true,deviceScaleFactor:3});p.on('pageerror',e=>console.log('ERR:',e.message));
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
const out=await p.evaluate(([LEFT,process_ARM])=>new Promise(res=>{try{const m=__mm,S=m.S;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready'){m.sim(1/60);if(g%7===0&&S.state!=='ready')m.doSwing('contact');}
 S.bases=[0,1,0];for(let k=0;k<12;k++)m.sim(1/60);
 let tries=0;while(tries++<12&&m.MX.lefty!==LEFT){S.bi=(S.bi+1)%9;try{m.toReady();}catch(e){}let z=0;while(z++<900&&S.state!=='ready')m.sim(1/60);}
 S.bases=[0,1,0];S.outs=0;try{m.hud();}catch(e){}for(let k=0;k<20;k++)m.sim(1/60);try{stealUI(true);}catch(e){}if(process_ARM){document.getElementById('stealbtn').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,pointerType:'touch'}));}
 setTimeout(()=>{const W=innerWidth,H=innerHeight,o={lefty:m.MX.lefty,state:S.state,bi:S.bi};for(const id of ['stealbtn','card','mutebtn','pausebtn','touch','apad','count','meters','juice']){const e=document.getElementById(id);if(!e)continue;const q=e.getBoundingClientRect();if(q.width<2)continue;o[id]={cx:+(100*(q.left+q.right)/2/W).toFixed(1),cy:+(100*(q.top+q.bottom)/2/H).toFixed(1),w:+(100*q.width/W).toFixed(1),h:+(100*q.height/H).toFixed(1),px:[q.left,q.top,q.right,q.bottom].map(Math.round)};}
 o.text=document.getElementById('stealbtn').textContent;o.cls=document.getElementById('stealbtn').className;res(JSON.stringify(o));},500);}catch(e){res(String(e.stack).slice(0,400));}}),[LEFT,process.argv[5]==='arm']);
console.log(W+'x'+H+(LEFT?' L ':' R '),out);
await p.screenshot({path:`stc_${process.argv[5]||'plain'}.png`,clip:{x:285,y:248,width:165,height:70},timeout:60000});
await b.close();})();
