// MOON HOP ANGLE RULE (BUILD 1066): node hopla.js. Calls the flight model at a spread of launch angles, forced and unforced, and counts Moon hops. Expect none between 25 and 50 degrees.
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.argv[2]||'.';
(async()=>{
const W=440,H=956;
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
console.log(await p.evaluate(()=>{const m=__mm,out=[];const run=(la,sp,force)=>{m.DBG.hop=force;let hops=0,N=force?1:4000;for(let k=0;k<N;k++){const e=la*Math.PI/180,tr=m.simulate(new m.V3(0,1,0),new m.V3(0,Math.sin(e)*sp,-Math.cos(e)*sp));if(tr.tag==='MOON HOP!')hops++;}return hops;};
 for(const la of [-10,5,15,25,26,35,45,49,50,60,70])out.push(la+'deg forced:'+run(la,32,true)+' unforced/4000:'+run(la,32,false));m.DBG.hop=false;return document.getElementById('bld').textContent+' | '+out.join(' | ');}));
await b.close();})();
