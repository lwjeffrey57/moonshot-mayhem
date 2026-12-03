// PROPS OUTSIDE THE PARK (Unity Q29): node prp.js OUTDIR  (dumps the hit boxes from the running game, then free-camera stills)
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR:',e.message));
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
console.log(await p.evaluate(()=>{const m=__mm,S=m.S;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready'){m.sim(1/60);if(g%7===0&&S.state!=='ready')m.doSwing('contact');}for(let k=0;k<30;k++)m.sim(1/60);return S.state;}));
const game=async name=>{await p.evaluate(()=>{const m=__mm;m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};});await p.screenshot({path:name,type:'jpeg',quality:70});};
const free=async(name,pos,look,fov)=>{await p.evaluate(([pos,look,fov])=>{const m=__mm,c=m.camera;document.getElementById('hud').style.visibility='hidden';const f0=c.fov;c.position.set(...pos);c.fov=fov;c.updateProjectionMatrix();c.lookAt(...look);c.updateMatrixWorld(true);window.__rr.call(m.renderer,m.scene,c);c.fov=f0;c.updateProjectionMatrix();},[pos,look,fov]);await p.screenshot({path:name,type:'jpeg',quality:70});};
const OUT=process.argv[2]||'.';
console.log(await p.evaluate(()=>{try{const B=window.__prop.boxes();return JSON.stringify(B.map(b=>{const o={};for(const k in b){const v=b[k];o[k]=typeof v==='number'?+v.toFixed(2):(v&&v.isVector3?v.toArray().map(x=>+x.toFixed(2)):(v&&v.min?{min:v.min.toArray().map(x=>+x.toFixed(2)),max:v.max.toArray().map(x=>+x.toFixed(2))}:typeof v==='string'?v:undefined));}return o;}));}catch(e){return String(e);}}));
const free2=async(name,pos,look,fov,up)=>{await p.evaluate(([pos,look,fov,up])=>{const m=__mm,c=m.camera;document.getElementById('hud').style.visibility='hidden';const f0=c.fov,u0=c.up.clone(),far0=c.far;c.position.set(...pos);c.fov=fov;c.far=3000;if(up)c.up.set(...up);c.updateProjectionMatrix();c.lookAt(...look);c.updateMatrixWorld(true);window.__rr.call(m.renderer,m.scene,c);c.fov=f0;c.far=far0;c.up.copy(u0);c.updateProjectionMatrix();},[pos,look,fov,up]);await p.screenshot({path:OUT+'/'+name,type:'jpeg',quality:74});};
await free2('prp_plate.jpg',[0,12,8],[-25,40,-240],60);
await free2('prp_plate_left.jpg',[0,12,8],[-250,30,-100],60);
await free2('prp_plate_right.jpg',[0,12,8],[250,30,-130],60);
await free2('prp_above.jpg',[-85,600,-150],[-85,0,-150],42,[0,0,-1]);
await free2('prp_angle.jpg',[90,330,190],[-70,20,-190],50);
await b.close();})();
