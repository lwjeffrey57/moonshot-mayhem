// JUICE BAR STILLS (Unity Q39): 3x crops of the two meters at the top, drawn by the running game's own elements and CSS.
// node jbar.js OUTDIR up|side|pc   (writes jb_<mode>_*.jpg). Each state is set on the game's own elements the same way hud() sets them (fill width, classes, text).
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.argv[2]||'.';
(async()=>{
const MODE=process.argv[3]||'up';const W=MODE==='up'?440:MODE==='side'?956:1280,H=MODE==='up'?956:MODE==='side'?440:720;
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:W,height:H},hasTouch:MODE!=='pc',isMobile:MODE!=='pc',deviceScaleFactor:MODE==='pc'?2:3});p.on('pageerror',e=>console.log('ERR:',e.message));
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
console.log(await p.evaluate(()=>new Promise(res=>{try{const m=__mm,S=m.S;window.__rr=m.renderer.render;m.renderer.render=()=>{};m.newGame();let g=0;while(g++<3000&&S.state!=='ready')m.sim(1/60);
 for(let k=0;k<40;k++)m.sim(1/60);m.renderer.render=window.__rr;m.step(1,1/120);m.renderer.render=()=>{};res(S.state+' '+document.getElementById('hud').className+' fonts '+document.fonts.check('40px "Russo One"'));}catch(e){res(String(e.stack).slice(0,400));}})));
await p.evaluate(()=>document.fonts.ready);

const ST=[['empty',0,0,0,0,0],['one_bar',.37,0,0,0,.2],['armed',.62,1,0,0,.5],['full',1,0,0,0,1],['od_ready',1,0,1,0,.7],['od_on',1,0,1,1,.34]];
for(const [n,j,armed,over,on,h] of ST){const q=await p.evaluate(([j,armed,over,on,h])=>{const $=id=>document.getElementById(id);
 $('jfill').style.width=(over?100:j*100)+'%';$('hfill').style.width=(h*100)+'%';$('heat').classList.toggle('ready',h>=.333);
 const J=$('juice');J.classList.toggle('ready',j>=.25);J.classList.toggle('armed',!!armed);J.classList.toggle('over',!!over);
 $('jtxt').textContent=over?(on?'OVERDRIVE ON':'OVERDRIVE READY'):'JUICE';
 const R=e=>{const r=e.getBoundingClientRect();return [Math.round(r.left*10)/10,Math.round(r.top*10)/10,Math.round(r.width*10)/10,Math.round(r.height*10)/10];};
 const cs=e=>{const c=getComputedStyle(e);return c.fontFamily.slice(0,14)+' '+c.fontSize+' '+c.fontStyle+' ls '+c.letterSpacing+' '+c.color;};
 return {meters:R($('meters')),juice:R(J),jbar:R($('jbar')),heat:R($('heat')),hbar:R($('heat').querySelector('.mbar')),heatDisp:getComputedStyle($('heat')).display,jtxt:cs($('jtxt')),htxt:cs($('heat').querySelector('.mtxt')),cap:cs(J.querySelector('.mcap')),capR:R(J.querySelector('.mcap')),pcapR:R($('pcap')),hud:$('hud').className};},[j,armed,over,on,h]);
 await p.waitForTimeout(450);if(n==='empty')console.log(MODE,JSON.stringify(q));
 const m=q.meters,pad=14,x=Math.max(0,m[0]-pad),y=Math.max(0,m[1]-8),w=Math.min(W-x,m[2]+pad*2),hh=Math.min(H-y,m[3]+22);
 await p.screenshot({path:OUT+'/jb_'+MODE+'_'+n+'.jpg',type:'jpeg',quality:85,clip:{x,y,width:w,height:hh},timeout:60000});
 if(n==='armed')await p.screenshot({path:OUT+'/jb_'+MODE+'_screen.jpg',type:'jpeg',quality:70,timeout:60000});}
await b.close();})();
