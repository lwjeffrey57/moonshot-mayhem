// Copies the formulas from index.html (BUILD 1065) to work out the halo ring and corner points. Not part of the repo.
const PI=Math.PI,DEG=PI/180,lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const WALL_H=3.4,BIG_H=11.6,BIG_PHI=-.48,ARC_H=8.6,ARC_W=30,PORCH=0,PORCH2=0;
const fenceR0=phi=>Math.abs(phi)<=PI/4?99+23*Math.cos(2*phi)-lerp(PORCH,PORCH2,clamp((phi+PI/4)/(BIG_PHI+PI/4),0,1))*clamp((BIG_PHI-phi)/.0436,0,1):99;
const ALLEY_R=128,ALLEY_A=.1745,_seg=(phi,a0,r0,a1,r1)=>{const ax=r0*Math.sin(a0),ay=r0*Math.cos(a0),bx=r1*Math.sin(a1),by=r1*Math.cos(a1),dx=Math.sin(phi),dy=Math.cos(phi);return (ax*(by-ay)-ay*(bx-ax))/(dx*(by-ay)-dy*(bx-ax));};
const fenceR=phi=>!ALLEY_R||phi<=0||phi>=PI/4?fenceR0(phi):phi<=ALLEY_A?_seg(phi,0,122,ALLEY_A,ALLEY_R):_seg(phi,ALLEY_A,ALLEY_R,PI/4,99);
const V=(x,y,z)=>({x,y,z}),pol=(r,phi,y=0)=>V(r*Math.sin(phi),y,-r*Math.cos(phi));
const f=n=>(Math.abs(n)<5e-4?0:n).toFixed(2),row=a=>'| '+a.join(' | ')+' |';
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const bend=(a,b,c)=>{const h1=Math.atan2(b.x-a.x,b.z-a.z),h2=Math.atan2(c.x-b.x,c.z-b.z);let d=(h2-h1)/DEG;while(d>180)d-=360;while(d<-180)d+=360;return d;};
const N=36,fca=[];
console.log('## A. Halo ring (fca bottom y=25, fcb top y=32), all 37 points\n');
console.log(row(['i','phi deg','fenceR','ring r','x','z','panel length to next','bend here deg']));console.log(row(['---','---','---','---','---','---','---','---']));
for(let i=0;i<=N;i++){const phi=lerp(-PI/4,PI/4,i/N);fca.push(pol(fenceR(phi)+30,phi,25));}
let HL=0;
for(let i=0;i<=N;i++){const phi=lerp(-PI/4,PI/4,i/N),r=fenceR(phi);const L=i<N?dist(fca[i],fca[i+1]):0;HL+=L;
  console.log(row([i,(phi/DEG).toFixed(1),f(r),f(r+30),f(fca[i].x),f(fca[i].z),i<N?f(L):'',i>0&&i<N?f(bend(fca[i-1],fca[i],fca[i+1])):'']));}
console.log('\nRing length HL = '+f(HL)+' m\n');
console.log('## A2. Every 15 degrees\n');console.log(row(['phi deg','ring r','bottom (x, y, z)','top (x, y, z)']));console.log(row(['---','---','---','---']));
for(let d=-45;d<=45;d+=15){const phi=d*DEG,r=fenceR(d===45?PI/4:d===-45?-PI/4:phi)+30,p=pol(r,phi,25);console.log(row([d,f(r),`(${f(p.x)}, 25, ${f(p.z)})`,`(${f(p.x)}, 32, ${f(p.z)})`]));}
// corners
const corner=sd=>{const K=10,c=V(70*sd,0,-70),A0=(sd>0?30:150)*DEG,A1=(sd>0?-45:225)*DEG,o={in_:[],out:[],f0:[],f1:[],bk:[],u:[],an:[]};
  for(let i=0;i<=K;i++){const u=i/K,an=lerp(A0,A1,u),d=V(Math.cos(an),0,Math.sin(an)),P=(off,y)=>V(c.x+d.x*off,y,c.z+d.z*off);
    o.u.push(u);o.an.push(an/DEG);o.in_.push(P(lerp(1,1.5,u),lerp(1.9,WALL_H+.3,u)));o.out.push(P(34,lerp(23,25,u)));o.f0.push(P(30,lerp(23,25,u)));o.f1.push(P(30,lerp(30,32,u)));
    const t=Math.min(1,u*2.2);o.bk.push(P(lerp(58,34,t),lerp(52,32,t)));}return o;};
const pt=p=>`(${f(p.x)}, ${f(p.y)}, ${f(p.z)})`;
const C={};[-1,1].forEach(sd=>{const o=C[sd]=corner(sd);console.log(`\n## B. ${sd<0?'LEFT':'RIGHT'}-field corner section (center (${70*sd}, -70), i = 0 at the grandstand end, 10 at the pole)\n`);
  console.log(row(['i','angle deg','front row in_','top row out (offset 34)','board bottom f0 (offset 30)','board top f1','back/lid edge bk']));console.log(row(['---','---','---','---','---','---','---']));
  for(let i=0;i<=10;i++)console.log(row([i,o.an[i].toFixed(1),pt(o.in_[i]),pt(o.out[i]),pt(o.f0[i]),pt(o.f1[i]),pt(o.bk[i])]));});
// grandstand line + ribbon
const BK_A=17,BK_R=(26-BK_A)/(Math.SQRT2-1),BK_Z=BK_A-BK_R;
console.log(`\nBK_R=${BK_R.toFixed(3)} BK_Z=${BK_Z.toFixed(3)}`);
const Bp=(t,o,y)=>{const a=t*PI/4,d=t*PI/3;return V(BK_R*Math.sin(a)+Math.sin(d)*o,y,BK_Z+BK_R*Math.cos(a)+Math.cos(d)*o);};
const arc=(o,y,t0=1,t1=-1,n=42)=>{const r=[];for(let i=0;i<=n;i++)r.push(Bp(lerp(t0,t1,i/n),o,y));return r;};
const RB=[];[-1,1].forEach(sd=>{const ln=[[BK_R/Math.SQRT2,BK_Z+BK_R/Math.SQRT2],[30,-4],[70,-70]].map(q=>V(q[0]*sd,0,q[1])),nn=V(.866*sd,0,.5),a=ln.map(q=>V(q.x+nn.x*29.85,23,q.z+nn.z*29.85));RB[sd>0?0:1]=sd>0?a.slice().reverse():a;});
console.log('\n## C. Grandstand down the lines (s = +1 right side; mirror x for left). line points and offsets along n = (0.866 s, 0, 0.5)\n');
{const ln=[[70,-70],[30,-4],[BK_R/Math.SQRT2,BK_Z+BK_R/Math.SQRT2]];console.log(row(['line point','wall foot (o 0)','front row (o 1.72, y 1.9)','lower deck top (o 34, y 23)','deck face (o 30, y 23 to 30)','upper deck top (o 58, y 52)']));console.log(row(['---','---','---','---','---','---']));
 ln.forEach(q=>{const P=(o,y)=>pt(V(q[0]+.866*o,y,q[1]+.5*o));console.log(row([`(${f(q[0])}, ${f(q[1])})`,P(0,0),P(1.72,1.9),P(34,23),P(30,23),P(58,52)]));});}
let P=[...RB[0].slice(0,-1),...arc(30,23),...RB[1].slice(1)];
const lp=(a,b,t)=>V(lerp(a.x,b.x,t),lerp(a.y,b.y,t),lerp(a.z,b.z,t));
const Q=[{...P[0]}];let carry=0;const ST=3;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],d=Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);let x=ST-carry;while(x<d){Q.push(lp(a,b,x/d));x+=ST;}carry=d-(x-ST);}Q.push({...P[P.length-1]});
for(let it=0;it<9;it++){const N2=Q.map(q=>({...q}));for(let i=1;i<Q.length-1;i++){N2[i].x=(Q[i-1].x+Q[i+1].x)*.25+Q[i].x*.5;N2[i].z=(Q[i-1].z+Q[i+1].z)*.25+Q[i].z*.5;N2[i].y=(Q[i-1].y+Q[i+1].y)*.25+Q[i].y*.5;}for(let i=1;i<Q.length-1;i++)Q[i]=N2[i];}
Q.forEach((q,i)=>{const dx=-q.x,dz=-22-q.z,l=Math.hypot(dx,dz)||1,k=1.9*Math.min(1,i/10,(Q.length-1-i)/10);q.x+=dx/l*k;q.z+=dz/l*k;});
let QL=0,maxB=0,maxBi=0;for(let i=1;i<Q.length;i++)QL+=dist(Q[i],Q[i-1]);for(let i=1;i<Q.length-1;i++){const b=Math.abs(bend(Q[i-1],Q[i],Q[i+1]));if(b>maxB){maxB=b;maxBi=i;}}
console.log(`\n## D. Ribbon behind the plate (Q): ${Q.length} points, ${Q.length-1} panels, length ${f(QL)} m, bottom y 23, top y 30. Biggest bend at one joint: ${f(maxB)} deg at point ${maxBi}\n`);
console.log(row(['point','x','z','bend here deg']));console.log(row(['---','---','---','---']));
for(let i=0;i<Q.length;i++){if(i%5===0||i===Q.length-1||i<3||i>Q.length-4)console.log(row([i,f(Q[i].x),f(Q[i].z),i>0&&i<Q.length-1?f(bend(Q[i-1],Q[i],Q[i+1])):'']));}
// joins
console.log('\n## E. Joins (plan view). Heading change in degrees where one piece hands over to the next; gap in meters\n');
const hd=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z)/DEG,dd=(a,b)=>{let d=b-a;while(d>180)d-=360;while(d<-180)d+=360;return d;};
// loop order: ribbon Q (RF end first ... LF end last) -> LF corner f0[0..10] -> halo fca[0..36] -> RF corner f0 reversed [10..0] -> back to Q[0]
const L=C[-1].f0,R=C[1].f0,n=Q.length;
console.log(row(['join','end of piece A','start of piece B','gap m','height A (bottom/top)','height B','heading change deg']));console.log(row(['---','---','---','---','---','---','---']));
console.log(row(['ribbon (LF end) to LF corner board',pt(Q[n-1]),pt(L[0]),f(dist(Q[n-1],L[0])),'23/30','23/30',f(dd(hd(Q[n-2],Q[n-1]),hd(L[0],L[1])))]));
console.log(row(['LF corner board to halo ring (LF pole)',pt(L[10]),pt(fca[0]),f(dist(L[10],fca[0])),'25/32','25/32',f(dd(hd(L[9],L[10]),hd(fca[0],fca[1])))]));
console.log(row(['halo ring to RF corner board (RF pole)',pt(fca[36]),pt(R[10]),f(dist(fca[36],R[10])),'25/32','25/32',f(dd(hd(fca[35],fca[36]),hd(R[10],R[9])))]));
console.log(row(['RF corner board to ribbon (RF end)',pt(R[0]),pt(Q[0]),f(dist(R[0],Q[0])),'23/30','23/30',f(dd(hd(R[1],R[0]),hd(Q[0],Q[1])))]));
console.log('\nBend at each joint inside a corner board: '+f(bend(L[0],L[1],L[2]))+' deg (10 panels of '+f(dist(L[0],L[1]))+' m)');
// true tangent kink at poles (analytic limit): heading of ring just inside pole vs arc tangent
{const h=1e-5,t=(phi)=>{const a=pol(fenceR(phi)+30,phi),b=pol(fenceR(phi+h)+30,phi+h);return hd(a,b);};
 console.log('True (not chord) heading change at the LF pole: '+f(dd(hd(L[10],{x:L[10].x+Math.cos(-45*DEG)*0+ -Math.sin(225*DEG),z:L[10].z+Math.cos(225*DEG)}),t(-PI/4))));
 console.log('ring heading just inside LF pole '+f(t(-PI/4))+', just inside RF pole '+f(t(PI/4-2*h)));
 console.log('true bends: at phi 0: '+f(dd(t(-2*h),t(h)))+' ; at phi 10 (alley corner): '+f(dd(t(ALLEY_A-2*h),t(ALLEY_A+h))));}
// poles, posts, eye, scoreboard
console.log('\n## F. Other things on the ring\n');
[-1,1].forEach(s=>{const p=pol(fenceR(s*PI/4)+.3,s*PI/4,13);console.log(`${s<0?'LF':'RF'} foul pole center ${pt(p)}, 26 tall (y 0 to 26), radius 0.3`);});
[24,27,30,33].forEach(i=>{const phi=lerp(-PI/4,PI/4,i/N),p=pol(fenceR(phi)+30.6,phi,12.5);console.log(`post i=${i} phi ${(phi/DEG).toFixed(1)}: ${pt(p)}`);});
console.log('scoreboard center (22, 39, '+f(-(fenceR(0)+13))+'), legs at x = '+[-26,-9,7,17].map(x=>22+x).join(', ')+', z = '+f(-(fenceR(0)+14))+'; halo at phi 0 z = '+f(-(fenceR(0)+30)));
[-8,8].forEach(d=>{const phi=d*DEG,r=fenceR(phi);console.log(`batter's eye edge phi ${d}: foot ${pt(pol(r+3.2,phi,WALL_H+1.25))} top ${pt(pol(r+10.9,phi,20.25))}`);});
[0,22,36].forEach(i=>{const phi=lerp(-PI/4,PI/4,i/N),r=fenceR(phi);console.log(`outfield seats i=${i} phi ${(phi/DEG).toFixed(1)}: front ${pt(pol(r+1.5,phi,WALL_H+.3))} top ${pt(pol(r+34,phi,25))}`);});
console.log('arcade deck back at RF pole (r+30, y 8.6): '+pt(pol(fenceR(PI/4)+ARC_W,PI/4,ARC_H))+' ; arcade starts i=22 phi 10');
