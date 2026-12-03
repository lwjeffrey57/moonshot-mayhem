// LEFT-HANDED PITCHER (Unity Q48): node lefty.js OUTDIR. Stills of the mound man right-handed, then with a left-hander set, from the front, from behind and from the box.
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.argv[2]||'.';
(async()=>{
const MODE=process.argv[3]||'up',BR=process.argv[4]==='brawl',STEP=+(process.argv[5]||12);const W=640,H=640;
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:W,height:H},hasTouch:true,isMobile:true,deviceScaleFactor:1});p.on('pageerror',e=>console.log('ERR:',e.message));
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
console.log(await p.evaluate(()=>{const m=__mm,S=m.S;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready')m.sim(1/60);return S.state+' '+JSON.stringify(S.pName);}));
for(const [tag,pn] of [['R',null],['L',['LEE',48,'L',11,'']]]){
 for(const [v,cp,la] of [['front',[0.5,1.5,-15.6],[0,1.25,-18.4]],['back',[-0.5,1.7,-21.2],[0,1.3,-18.4]],['box',null,null]]){
  const q=await p.evaluate(([pn,cp,la])=>{const m=__mm,S=m.S;if(pn)S.pName=pn;for(let i=0;i<30;i++)m.step(1,1/60);const c=m.camera;if(cp){m.step(1,1/120);c.position.set(cp[0],cp[1],cp[2]);c.lookAt(la[0],la[1],la[2]);c.fov=30;c.updateProjectionMatrix();window.__rr.call(m.renderer,m.scene,c);}else{m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};}const P=m.MX.pit;return {st:S.state,pn:JSON.stringify(S.pName),sx:P&&P.obj?Math.round(P.obj.scale.x*100)/100:null};},[pn,cp,la]);
  console.log(tag,v,JSON.stringify(q));await p.screenshot({path:OUT+'/lh_'+tag+'_'+v+'.jpg',type:'jpeg',quality:70});}}
await b.close();})();