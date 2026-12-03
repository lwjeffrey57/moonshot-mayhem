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
await p.goto('http://local.test/');
for(const [ms,tag] of [[1500,'a'],[4500,'b']]){await p.waitForTimeout(ms);const info=await p.evaluate(()=>{const r=id=>{const e=document.getElementById(id);if(!e)return null;const q=e.getBoundingClientRect();return [q.left,q.top,q.width,q.height].map(Math.round)};const L=document.querySelector('.logo');const q=L&&L.getBoundingClientRect();return JSON.stringify({ld:r('ldbar'),t:document.getElementById('ldbar').dataset.t,tip:r('tip'),tiph:document.getElementById('tiph').textContent,logo:q?[q.left,q.top,q.width,q.height].map(Math.round):null,start:r('start'),bld:r('bld')});});console.log(W+'x'+H,tag,info);await p.screenshot({path:`ld_${W}x${H}_${tag}.png`});}
await b.close();})();
