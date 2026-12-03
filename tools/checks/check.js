// One command that runs every regression test and prints PASS/FAIL. Usage: node check.js
const {spawnSync}=require('child_process');
const T=[
 ['syntax',              ['node','--check',__dirname+'/chk.js'], o=>o.trim()===''],
 ['full games (soak)',   ['node','soak.js','2'],  o=>/normal 2 games/.test(o)&&!/^ERR:/m.test(o)],
 ['pitching halves',     ['node','kr.js'],        o=>(o.match(/errs \{\}/g)||[]).length===3],
 ['loading finishes',    ['node','jb.js','m'],    o=>{const m=o.match(/PLAY BALL after ([\d.]+) s/);return !!m&&+m[1]<19;}], /* (the loading screen ends inside its limit; it may still be building the last bodies behind the menu) */
 ['no black screen after outs',['node','regA.js','m'],o=>/wrongly on in 0 /.test(o)&&/no pitcher visible 0/.test(o)],
 ['no ring after a catch',['node','regB.js','m'], o=>/after the catch 0/.test(o)],
 ['no stale flames / steal in Showdown',['node','regC.js','m'],o=>/odon false duel false/.test(o)&&/display none/.test(o)],
 ['explainer never traps',['node','brick2.js','m'],o=>(o.match(/explainer hidden true/g)||[]).length===2],
 ['pitcher OD explainer shows + closes',['node','podx.js','m'],o=>(o.match(/explainer shown: true/g)||[]).length===2&&(o.match(/closed: true/g)||[]).length===2],
 ['Overdrive pointer card',['node','odp.js','m'], o=>/card hidden true holds false,false,false overOn true/.test(o)],
 ['Juice card after 3 pitches',['node','jz.js','m'],o=>/card up true "JUICE PITCHES" spotlight true/.test(o)&&/after tap: card up false/.test(o)],
 ['skip-to-pitching clears bases',['node','sk.js','m'],o=>/bases 0,0,0 steal btn "" runners shown 0/.test(o)],
 ['restart clears offers',['node','rs.js','m'],  o=>/after restart: buttons showing false goK null/.test(o)],
 ['steal sequence',      ['node','steal3.js','m'],o=>/after: ready bases 0,1,0/.test(o)],
 ['hit and run grounder',['node','hnr.js','m'],   o=>(o.match(/outs 0>1 bases 0,1,0/g)||[]).length>=2],
 ['Locked In at the plate',['node','lkp.js','m'], o=>/opacity 1 visible true/.test(o)&&/clip \w+/.test(o)],
 ['daily scenarios',     ['node','sc.js'],        o=>/identical: true/.test(o)&&(o.match(/never resolved 0/g)||[]).length===2&&/wrong setup 0/.test(o)&&/scn clear/.test(o)],
 ['streak rules',        ['node','stk.js'],       o=>/ALL OK/.test(o)],
 ['home + daily challenge',['node','hm.js','m'], o=>/after one game: home true/.test(o)&&(o.match(/NAILED IT|NOT TODAY/g)||[]).length>=5&&!/NEVER ENDED/.test(o)&&/banner hidden true/.test(o)&&!/over-hidden false|pitching true|scn SET/.test(o)],
 ['practice + derby modes',['node','md.js','m'], o=>/PRACTICE after 14 PAs: inning 1 outs 0 pitching false/.test(o)&&/DERBY: [\d,]+ \| \d+ homer/.test(o)&&/normal game after: mode null/.test(o)],
 ['the gauntlet',['node','sh.js','m'], o=>/END: THE GAUNTLET \| -?[\d,]+ \|/.test(o)&&/state title mode null/.test(o)&&!/ERR/.test(o)],
 ['tap-through homers',  ['node','skip.js'],      o=>/homers 14/.test(o)],
];
let fail=0;const only=process.argv[2];
for(const [name,cmd,ok] of T){if(only&&!name.includes(only))continue;const t0=Date.now();let out='',pass=false;
 for(let tryN=0;tryN<2&&!pass;tryN++){const r=spawnSync('timeout',['280',...cmd],{encoding:'utf8',maxBuffer:1<<26});out=(r.stdout||'')+(r.stderr||'');try{pass=!!ok(out);}catch(e){pass=false;}}
 if(!pass)fail++;console.log((pass?'PASS':'FAIL')+'  '+name.padEnd(38)+((Date.now()-t0)/1000).toFixed(0)+'s'+(pass?'':'\n      '+out.split('\n').filter(l=>l&&!/^\[pid|^<|^\s+at /.test(l)).slice(0,4).join('\n      ').slice(0,500)));}
console.log(fail?fail+' FAILED':'ALL PASS');process.exit(fail?1:0);
