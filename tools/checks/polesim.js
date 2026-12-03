const PI=Math.PI,DEG=PI/180,lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),rand=(a,b)=>a+Math.random()*(b-a),DBG={},window={};
class V3{constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z;}clone(){return new V3(this.x,this.y,this.z);}length(){return Math.hypot(this.x,this.y,this.z);}multiplyScalar(k){this.x*=k;this.y*=k;this.z*=k;return this;}addScaledVector(v,k){this.x+=v.x*k;this.y+=v.y*k;this.z+=v.z*k;return this;}}
const WALL_H=3.4,DUGS=[];
const BIG_H=11.6, /* 38 feet */BIG_PHI=-.48,BIG_I=7, /* (it ends at 27.5 degrees, a little short of the 379 marker) */ARC_H=8.6,ARC_W=30,PAT_D=6.5,PAT_H=2.3, /* (the first PAT_D meters behind the wall are a short bank of seats climbing PAT_H; from there to the back rail it is an open patio) */ /* THE ARCADE DECK: the top of the right-field wall is a deep standing-room deck (it was a seven-meter walkway). A ball that just clears the wall comes down among the fans on it; only a longer one carries the back rail into the lava. */wallH=phi=>phi<BIG_PHI?BIG_H:phi>.1765&&phi<=PI/4+.001?ARC_H:WALL_H,COVE_A0=.1745,COVE_A1=.7854,CV0=22,CV1=36,COVE={};
const PORCH=0,PORCH2=0, /* (the jutting porch was tried and taken out: left field is the plain tall Porch on the normal fence line. Set these to 7 and 15 to bring it back.) */fenceR0=phi=>Math.abs(phi)<=PI/4?99+23*Math.cos(2*phi)-lerp(PORCH,PORCH2,clamp((phi+PI/4)/(BIG_PHI+PI/4),0,1))*clamp((BIG_PHI-phi)/.0436,0,1):99,
  /* TRIPLES ALLEY: right of dead center the fence is two straight walls instead of a curve. It runs out from center (400 ft) to a deep corner in right-center (ALLEY_R, 420 ft, where the brick Arcade begins) and from there the Arcade runs dead straight to the right-field pole. Set ALLEY_R to 0 for the old smooth curve. */
  ALLEY_R=window.__alley!==undefined?window.__alley:128,ALLEY_A=.1745,_seg=(phi,a0,r0,a1,r1)=>{const ax=r0*Math.sin(a0),ay=r0*Math.cos(a0),bx=r1*Math.sin(a1),by=r1*Math.cos(a1),dx=Math.sin(phi),dy=Math.cos(phi);return (ax*(by-ay)-ay*(bx-ax))/(dx*(by-ay)-dy*(bx-ax));},
  fenceR=phi=>!ALLEY_R||phi<=0||phi>=PI/4?fenceR0(phi):phi<=ALLEY_A?_seg(phi,0,122,ALLEY_A,ALLEY_R):_seg(phi,ALLEY_A,ALLEY_R,PI/4,99),
  fenceN=phi=>{const h=.004,r=fenceR(phi),dr=(fenceR(phi+h)-fenceR(phi-h))/(2*h),sx=Math.sin(phi),cz=-Math.cos(phi),tx=Math.cos(phi),tz=Math.sin(phi);let nx=r*sx-dr*tx,nz=r*cz-dr*tz;const L=Math.hypot(nx,nz)||1;return [nx/L,nz/L];}; /* (the outward normal of the wall at that angle: a ball comes off a straight wall square to the wall, not straight back at the plate) */ /* the porch face runs nearly straight across left field (7 m in at the pole, 15 m in by left-center) and then jogs sharply back out */
const pol=(r,phi,y=0)=>new V3(r*Math.sin(phi),y,-r*Math.cos(phi));
const G=9.8,DRAG=.0042;
const LINE_TOL=.3;
const TWP=[];
function simulate(p0,v0,spin,opt){spin=spin||{side:0,lift:0};opt=opt||{};const GG=G*(opt.g||1),la0=Math.atan2(v0.y,Math.hypot(v0.x,v0.z))*180/Math.PI; /* la0: the angle it left the bat at, in degrees (for the Moon hop rule) */let tag='',hrY=0,poleT=0,nb=0,hopT=0; // opt.chop: first bounce is a big one; opt.g: a low-gravity pocket; tag: anything unusual that happened to it
  const p=p0.clone(),v=v0.clone(),pts=[];let t=0,land=null,hr=false,hrT=0,wall=false,wallT=0,foul=false,dist=0,grd=false,eyeT=0,eyeD=0,twT=0,twD=null,twP=null,seatT=0,seatB=0,patN=0,patOut=false,outT=0,outD=0,foulT,bagPast=false,foulOver=false;const dt=1/120;
  while(t<(outT?outT+7:hr?14:9)){
    const sp=v.length();v.multiplyScalar(1-DRAG*sp*dt);
    if(p.y>0||v.y>0)v.y-=GG*dt;
    if(!land&&p.y>.3){const h=Math.hypot(v.x,v.z)||1,k=sp/40*dt; // sidespin hooks/slices, backspin carries, topspin dives
      v.x+=-v.z/h*spin.side*k;v.z+=v.x/h*spin.side*k;v.y+=spin.lift*k;}
    p.addScaledVector(v,dt);t+=dt;
    if(foulOver){pts.push({x:p.x,y:p.y,z:p.z,t});if(p.y<=Math.min(24,4+(Math.hypot(p.x,p.z)-95)*.6)||p.y<=3||t>8.9){seatT=t;break;}continue;} /* comes down onto the bank of seats beyond the wall */
    const r=Math.hypot(p.x,p.z),phi=Math.atan2(p.x,-p.z),fr=fenceR(phi);
    // The walls down the lines and the seats behind them are solid. A ball that reaches the wall below its top comes back off it; one that
    // clears it comes down among the fans and stays there. (Everything beyond those walls is foul ground.)
    if(!hr&&!grd&&p.z<-4&&p.z>-71){const sw=p.x<0?-1:1,e=-((p.x*sw-70)*-.855+(p.z+70)*-.518);
      if(e>0){const nx=.855*sw,nz=.518;
        if(p.y<=1.9&&e<.8){const vn=v.x*nx+v.z*nz;if(vn>0){v.x-=1.45*vn*nx;v.z-=1.45*vn*nz;v.multiplyScalar(.6);}p.x-=nx*(e+.06);p.z-=nz*(e+.06);if(!land){land={x:p.x,z:p.z,t};foul=true;}}
        else if(p.y<=(e<1?1.9:1.9+(e-1)*.64)+.9){if(!land){land={x:p.x,z:p.z,t};foul=true;}seatT=t;pts.push({x:p.x,y:p.y,z:p.z,t});break;}}}
    if(!hr&&!grd&&r>=fr){const WH=wallH(phi);
      {const off=Math.abs(p.x)-(.216-p.z); // how far outside the chalk it is as it reaches the fence
        if(!land&&off>LINE_TOL&&off<LINE_TOL+.7&&p.y>WH&&p.y<26){hr=true;hrT=t;hrY=p.y;poleT=t;tag='OFF THE FOUL POLE';v.x*=-.35;v.z*=.25;v.y*=.4;}
        else if(!land&&off<=LINE_TOL&&off>-3.2&&p.y>WH&&p.y<26){hr=true;hrT=t;hrY=p.y;poleT=t;tag='OFF THE FOUL POLE';v.x*=.12;v.z*=-.12;v.y=v.y*.3-1;}} /* the screen that runs up the fair side of the pole: it catches the ball and drops it, and it is a home run */ // the pole is fair: it clangs off and drops
      if(!hr&&Math.abs(p.x)>.216-p.z+LINE_TOL){if(!land)foul=true;else wall=true;if(!land&&p.y>WH+1){foulOver=true;pts.push({x:p.x,y:p.y,z:p.z,t});continue;} /* a foul fly past the pole keeps going: it finishes its flight and drops into the seats, it is never frozen in mid-air */pts.push({x:p.x,y:p.y,z:p.z,t});break;} // out of play down the line: foul only if it never came down fair
      if(hr){}
      else if(p.y>WH&&!land){hr=true;hrT=t;hrY=p.y;}
      else if(!land&&!wall&&p.y>WH-.4&&Math.random()<.5){hr=true;hrT=t;hrY=WH;tag='OFF THE TOP OF THE WALL';v.y=Math.abs(v.y)*.3+4.5;v.x*=.45;v.z*=.45;} // catches the top of the wall and hops over
      else if(p.y>WH&&!wall){grd=true;} // bounced in play and hopped the wall: ground-rule double
      else{if(WH>3.5&&p.y>3.4&&!land&&!tag)tag=phi>0?'OFF THE ARCADE':'OFF THE PORCH';const rx=p.x/r,rz=p.z/r,_fn=ALLEY_R&&phi>0&&phi<PI/4?fenceN(phi):[rx,rz],nx=_fn[0],nz=_fn[1],vn=v.x*nx+v.z*nz;if(vn>0){v.x-=1.35*vn*nx;v.z-=1.35*vn*nz;v.multiplyScalar(.7);}p.x=rx*(fr-.15);p.z=rz*(fr-.15); /* THE BALL STAYS WHERE IT HIT: it is set back just inside the wall along its own line from the plate (BUILD 935 set it back along the wall's normal instead, which moved it sideways round the park, as far as foul ground). Left and center come off the wall exactly as they always did; only the two straight walls in right use the wall's true face. */if(!wall)wallT=t;wall=true;}
    }
    if(hr&&Math.abs(phi)<8*DEG){ // the batter's eye is a solid slanted wall behind the center-field fence: the ball caroms off it
      const d=r-fr,hy=WALL_H+(d-1.3)*2.026;
      if(d>1.3&&d<9&&p.y<hy){const nx=p.x/r,nz=p.z/r,n3x=-.897*nx,n3y=.443,n3z=-.897*nz,vn=v.x*n3x+v.y*n3y+v.z*n3z;
        if(vn<0){if(!eyeT){eyeT=t;eyeD=Math.hypot(p.x,p.z);const q=p.clone(),w=v.clone();let n=0;while(q.y>0&&n++<2000){const sp2=w.length();w.multiplyScalar(1-DRAG*sp2*dt);w.y-=G*dt;q.addScaledVector(w,dt);}dist=Math.hypot(q.x,q.z);} // distance is where it would have come down
          v.x-=1.62*vn*n3x;v.y-=1.62*vn*n3y;v.z-=1.62*vn*n3z;v.multiplyScalar(.8);p.y=hy+.03;}}} // comes off the panel up and back toward the field
    /* THE LIGHT TOWERS ARE SOLID: a homer that carries all the way to one no longer passes through it. It clangs off the mast (or the bank of lamps on top), and drops. */
    if(hr&&!twT&&r-fr>48&&r-fr<84&&p.y<95){if(!TWP.length)[-58,-24,24,58].forEach(d=>{const q=pol(fenceR(d*DEG)+66,d*DEG,0);TWP.push([q.x,q.z]);});
      for(const W of TWP){const ex=p.x-W[0],ez=p.z-W[1],dd=Math.hypot(ex,ez),hw=p.y>79?10.5:lerp(5.6,2.6,p.y/79);if(dd<hw){const nx=ex/(dd||1),nz=ez/(dd||1),vn=v.x*nx+v.z*nz;if(vn<0){twT=t;const sp=v.length()||1;twD={x:v.x/sp,y:v.y/sp,z:v.z/sp};twP={x:p.x,y:p.y,z:p.z};
        {const q=p.clone(),w=v.clone();let n=0;while(q.y>0&&n++<2000){const sp2=w.length();w.multiplyScalar(1-DRAG*sp2*dt);w.y-=G*dt;q.addScaledVector(w,dt);}dist=Math.hypot(q.x,q.z);} /* (the distance called is where it would have come down) */
        v.x-=1.55*vn*nx;v.z-=1.55*vn*nz;v.multiplyScalar(.55);if(!tag)tag='OFF THE LIGHT TOWER';}break;}}}
    if(patN&&r-fr>ARC_W&&!patOut){if(p.y<ARC_H+PAT_H+1.1){const nx=p.x/r,nz=p.z/r,vr=v.x*nx+v.z*nz;if(vr>0){v.x-=1.45*vr*nx;v.z-=1.45*vr*nz;p.x-=nx*.3;p.z-=nz*.3;}}else patOut=true;} /* (the back rail) */
    if(seatB&&!patN&&t-seatB>.85){pts.push({x:p.x,y:p.y,z:p.z,t});seatT=t;break;} /* (the hop is short: under a second, then it is somebody's souvenir) */
    if(eyeT&&land&&t-land.t>1.25){pts.push({x:p.x,y:p.y,z:p.z,t});break;} /* (off the batter's eye: it is watched coming back, landing on the grass and taking a hop, and that is the end of the shot) */
    if((hr||grd)&&!(eyeT&&r<fr)){const d=r-fr,deck=false; /* OFF THE BATTER'S EYE IT COMES BACK INTO THE FIELD: once the carom has carried it back inside the fence it is an ordinary ball over grass, and it lands and bounces there. (It used to be caught by the rule for a ball coming down among the fans, which stopped it dead at the height of the wall: it hung in the air a foot off the panel.) */ // it comes down among the fans: stopped at head height on the lower deck, or by the upper deck and its facade where there is one
      const inCv=phi>COVE_A0&&phi<COVE_A1,sy=inCv?(d>ARC_W?.7:d>PAT_D?ARC_H+PAT_H+.04:d>0?ARC_H+.25+Math.min(1,d/PAT_D)*(PAT_H-.25)+.9:0):d>34?0:d>1.5?WALL_H+.3+(d-1.5)*.667+.9:WALL_H+.2*Math.max(0,d)/1.5+.25; // beyond the back row there is nothing: it has left the ballpark and comes down on the Moon // the first meter and a half behind the wall is the ledge in front of row one: it stops there too
      if(p.y<=sy||d>300||(deck&&d>=30&&p.y>25&&p.y<=32+(d-30)*.667+.9)){
        // OUT OF THE STADIUM AND ONTO THE MOON: it is not swallowed up where it lands. It comes down on the regolith, bounces (long, lazy,
        // low-gravity bounces) and rolls to a stop, and that is where its flight ends.
        if(hr&&sy===0&&d>34&&d<=300&&p.y<=0){if(!outT){outT=t;outD=Math.hypot(p.x,p.z);}p.y=0;
          if(v.y<-1.4){v.y*=-.46;v.x*=.7;v.z*=.7;}else{v.y=0;const h=Math.hypot(v.x,v.z);if(h<.9){pts.push({x:p.x,y:0,z:p.z,t});break;}const k=Math.max(0,h-6.5*dt)/h;v.x*=k;v.z*=k;}
          pts.push({x:p.x,y:p.y,z:p.z,t});continue;}
        /* INTO THE SEATS, AND SEEN TO BE: it does not vanish the instant it reaches the crowd. It lands, kicks up off the seats (or the deck) in one short hop and THEN somebody has it. (Not the lava: that swallows it whole.) */
        /* THE PATIO IS A FLOOR, NOT A CROWD: the ball bounces on it (up to four times). A hop that clears the back rail goes on down into the lava and is a cove shot; one that does not comes off the rail and dies on the deck. */
        if(inCv&&d>PAT_D&&d<=ARC_W){if(!seatB)seatB=t;patN++;p.y=sy+.02;if(patN<=4&&Math.abs(v.y)>1.3){v.y=Math.abs(v.y)*.3;v.x*=.36;v.z*=.36;pts.push({x:p.x,y:p.y,z:p.z,t});continue;}pts.push({x:p.x,y:p.y,z:p.z,t});seatT=t;break;}
        if(!seatB&&sy>1.2&&d<=300){seatB=t;p.y=sy+.03;v.y=Math.min(6.5,Math.abs(v.y)*.36+2.4);v.x*=.16;v.z*=.16;pts.push({x:p.x,y:p.y,z:p.z,t});continue;}
        if(seatB&&t-seatB<.12){pts.push({x:p.x,y:p.y,z:p.z,t});continue;}
        pts.push({x:p.x,y:p.y,z:p.z,t});seatT=t;break;}}
    else if(p.y<=0){
      if(!land){land={x:p.x,z:p.z,t};if(Math.abs(p.x)>.216-p.z+LINE_TOL)foul=true;} // fair or foul is settled by where it first lands, measured from the chalked lines
      p.y=0;if(v.y<-1.6){const big=opt.chop&&!nb;nb++;v.y*=big?-.45:-.42;v.x*=big?.84:.8;v.z*=big?.84:.8;
        if(!big&&!tag&&!foul&&nb<=3&&(la0<=25||la0>=50)&&Math.hypot(v.x,v.z)>8&&(DBG.hop||Math.random()<.011)){ /* (owner, 3 Dec: a Moon hop only on a ball that left the bat at 25 degrees or lower, or 50 or higher: sharp grounders, liners and really high flies. Never on a routine fly.) */const a=(Math.random()<.5?-1:1)*rand(.25,.55),cs=Math.cos(a),sn=Math.sin(a),x=v.x;v.x=x*cs-v.z*sn;v.z=x*sn+v.z*cs;v.y*=1.6;tag='MOON HOP!';hopT=t;}} // now and then it takes a wicked hop
      else{v.y=0;const h=Math.hypot(v.x,v.z);if(h<.6){pts.push({x:p.x,y:0,z:p.z,t});break;}const k=Math.max(0,h-5.5*dt)/h;v.x*=k;v.z*=k;}
    }
    if(land&&!tag&&!foul&&p.y<.3){for(const B of [[19.4,-19.4],[0,-38.8],[-19.4,-19.4]])if(Math.hypot(p.x-B[0],p.z-B[1])<.36){ // kicks off the bag
      const a=(Math.random()<.5?-1:1)*rand(.3,.8),cs=Math.cos(a),sn=Math.sin(a),x=v.x;v.x=x*cs-v.z*sn;v.z=x*sn+v.z*cs;v.y=rand(3.5,5.5);tag='OFF THE BAG';break;}}
    // The rule on a ball that comes down fair in front of the bag: it is judged where it is when it passes first or third (or where it is
    // touched). Roll foul before the bag and it is a foul ball; get past the bag fair and it is fair for good, wherever it goes after that.
    if(land&&!foul&&!hr&&!bagPast&&foulT===undefined){const along=(Math.abs(p.x)-p.z)*.7071,out=Math.abs(p.x)>.216-p.z+LINE_TOL;if(along>=27.4){if(out&&p.y<1.2)foulT=t;else bagPast=true;}else if(out&&p.y<1.2)foulT=t;}
    pts.push({x:p.x,y:p.y,z:p.z,t});
  }
  if(outD)dist=outD;else if(hr&&!eyeT){const q=p.clone(),w=v.clone();let n=0;while(q.y>0&&n++<2000){const sp=w.length();w.multiplyScalar(1-DRAG*sp*dt);w.y-=G*dt;q.addScaledVector(w,dt);}dist=Math.hypot(q.x,q.z);}
  let cove=false;if(hr&&seatT){const L=pts[pts.length-1],pL=Math.atan2(L.x,-L.z),dL=Math.hypot(L.x,L.z)-fenceR(pL);cove=pL>COVE_A0&&pL<COVE_A1&&dL>ARC_W&&L.y<1.6;}
  return {pts,land,hr,hrT,hrY,poleT,tag,hopT,wall,wallT,foul,foulT,dist,grd,eyeT,eyeD,twT,twD,twP,seatT,seatB,outT,outD,cove,endT:t};
}
function run(phiDeg,la,sp,side){const a=phiDeg*DEG,e=la*DEG;return simulate(new V3(0,1,0),new V3(Math.sin(a)*Math.cos(e)*sp,Math.sin(e)*sp,-Math.cos(a)*Math.cos(e)*sp),{side:side||0,lift:0});}
const f=x=>x.toFixed(2);let seen={};
for(const sgn of [-1,1])for(let ph=44;ph<=46.2;ph+=.02)for(const la of [22,28,34,40])for(const sp of [46,50,54,58]){const tr=run(sgn*ph,la,sp);if(!tr.poleT)continue;
 const i=tr.pts.findIndex(q=>q.t>=tr.poleT),h=tr.pts[i],L=tr.pts[tr.pts.length-1];const off=Math.abs(h.x)-(.216-h.z);const kind=off>.3?'POLE':'SCREEN';const key=sgn+kind+la+sp;if(seen[key])continue;seen[key]=1;
 const b=tr.pts[i-1]||h, n=tr.pts[i+1];const vb={x:(h.x-b.x)*120,y:(h.y-b.y)*120,z:(h.z-b.z)*120},va=n?{x:(n.x-h.x)*120,y:(n.y-h.y)*120,z:(n.z-h.z)*120}:null;
 const pL=Math.atan2(L.x,-L.z),dL=Math.hypot(L.x,L.z)-fenceR(pL);
 console.log((sgn<0?'LF':'RF'),kind,'la',la,'sp',sp,'phi',f(ph),'hit t',f(tr.poleT),'at',f(h.x),f(h.y),f(h.z),'vIn',f(Math.hypot(vb.x,vb.y,vb.z)),'vOut',va?f(Math.hypot(va.x,va.y,va.z)):'-','end t',f(L.t),'(+'+f(L.t-tr.poleT)+')','end',f(L.x),f(L.y),f(L.z),'dBeyondFence',f(dL),'seatB',tr.seatB?f(tr.seatB):0,'seatT',f(tr.seatT),'distFt',Math.round(tr.dist*3.281),'cove',tr.cove,'tag',tr.tag,'npts',tr.pts.length-i);}
