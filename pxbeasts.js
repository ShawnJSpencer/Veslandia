/* Veslandia pixel beasts (style C, same toolkit and palette system as the orcs in pxsprites.js).
   Surface creatures drawn in profile, facing right (+x); the game flips them to face left.
   beast(kind, f, o)   kind = wolf | bear | spider | rat | slime
                       f = 0 standing, 1..8 one full stride (same timing as the people)
                       o = {atk: 0..1 attack strength (jaw open, paw raised), idle: 0..3 breathing/tail frame}
   PAL entries for each kind (plus icespider) recolour them instantly. */
(()=>{if(typeof PXS==='undefined')return;
const{Spr,gait}=PXS;
// quadruped trot: diagonal legs move together. Returns foot offset (ax) and lift for a leg with phase ph.
const trot=(f,ph,stride=3.2,lh=2.6)=>{if(!f)return{ax:0,lift:0};const p=(f-1)/8*2*Math.PI+ph;return{ax:Math.cos(p)*stride,lift:Math.max(0,-Math.sin(p))*lh}};
const bob=f=>f?[0,1,0,-1,0,1,0,-1][f-1]*.6:0;
const sway=i=>[0,1,0,-1][i&3];

/* ---------- grey wolf: lean, long legs, bushy tail, pointed ears, yellow eyes ---------- */
function wolf(f=0,o={}){const s=new Spr(66,44,40),b=bob(f),atk=o.atk||0,tw=sway(o.idle||0)*(f?0:1)+(f?Math.sin((f-1)/8*2*Math.PI)*1.2:0);
 const leg=(x,ph,far,front)=>{const{ax,lift}=trot(f,ph),lo=far?2:0,hi=far?4:3,m=far?'furd':'fur';
  if(front){s.poly([[x-2.4,24+b],[x+2.4,24+b],[x+1.6+ax,38-lift],[x-1.4+ax,38-lift]],m,{lo,hi})}
  else{s.poly([[x-3.6,21+b],[x+3.2,21+b],[x+2.2,31+b],[x-1.8,31+b]],m,{lo,hi});s.poly([[x-1.8,31+b],[x+2.2,31+b],[x+1.2+ax,38-lift],[x-1.2+ax,38-lift]],m,{lo,hi})}
  s.rect(x-1.6+ax,38-lift,x+2.4+ax,39-lift,'paw',far?3:2)};
 leg(24,Math.PI,true,false);leg(45,0,true,true);
 // tail (behind the body), sways when idle and swings with the stride
 s.poly([[17,18+b],[12,19+b],[6,24+tw*.6],[3,31+tw],[6,32+tw],[10,28+tw*.5],[15,23+b],[18,22+b]],'fur',{lo:1,hi:4});
 s.poly([[3,31+tw],[6,32+tw],[5,34+tw],[2.6,33+tw]],'furd',{lo:2,hi:4});
 // body: deep chest, tucked waist, darker saddle along the back
 s.poly([[16,18+b],[26,15+b],[38,14+b],[46,16+b],[50,21+b],[48,28+b],[40,29+b],[31,27+b],[22,28+b],[16,25+b]],'fur',{lo:0,hi:3});
 s.poly([[20,16.6+b],[38,14.4+b],[44,15.6+b],[38,18+b],[24,19+b]],'furd',{lo:1,hi:3});
 s.poly([[38,24+b],[48,22+b],[47,28+b],[40,29+b]],'belly',{lo:0,hi:2});
 for(let x=22;x<44;x+=3)s.line(x,17+b,x-1,19+b,'furd',4);
 leg(20,0,false,false);leg(42,Math.PI,false,true);
 // neck and head (dips and opens the jaw to bite)
 const hd=atk*2,hy=b+hd;
 s.poly([[43,16+b],[50,11+hy],[55,15+hy],[50,24+b]],'fur',{lo:0,hi:3});s.poly([[46,20+b],[52,17+hy],[51,24+b]],'belly',{lo:0,hi:2});
 s.ell(53,13+hy,5.6,4.8,'fur',{lo:0,hi:3});
 s.poly([[50,9+hy],[51.5,2.5+hy],[54,8.6+hy]],'fur',{lo:0,hi:4});s.poly([[53.4,8.6+hy],[56,2.8+hy],[57,9.4+hy]],'furd',{lo:1,hi:4});s.put(52,6+hy,'belly',2);s.put(55.4,6.4+hy,'belly',3);
 s.poly([[56,11+hy],[63.6,13.4+hy],[63.6,15.4+hy],[56,16.6+hy]],'fur',{lo:0,hi:3});s.rect(62.6,12.8+hy,64,14.2+hy,'nose',1);
 if(atk>.2){s.poly([[56,16+hy],[62.6,17+hy],[61.6,20.4+hy],[56,18.6+hy]],'fur',{lo:1,hi:4});s.line(57,16.4+hy,62,16.6+hy,'mouth',2);for(const x of[57.4,59.4,61.4]){s.put(x,15.6+hy,'tooth',0);s.put(x,17.6+hy,'tooth',1)}}
 else s.line(57,15.6+hy,62.6,15.6+hy,'nose',4);
 s.put(56.6,11.6+hy,'eye',1);s.put(57.6,11.6+hy,'eye',4);s.line(55,11+hy,58,10.6+hy,'furd',4);
 s.outline();s.rim();return s}

/* ---------- black bear: heavy, shoulder hump, low head, round ears, tan muzzle, pale claws ---------- */
function bear(f=0,o={}){const s=new Spr(80,54,50),b=bob(f)*1.4,atk=o.atk||0;
 const leg=(x,ph,far,front,raise)=>{const{ax,lift}=trot(f,ph,3,2.2),lo=far?2:0,hi=far?4:3,m=far?'furd':'fur';
  if(raise){// near front paw swiped up and forward
   const px=x+10+raise*6,py=40-raise*8;s.poly([[x-4.6,27+b],[x+4.6,26+b],[px+3,py-2],[px-2,py+3]],m,{lo,hi});s.ell(px+1,py,4,3.4,m,{lo,hi});for(let i=0;i<3;i++)s.line(px+4,py-2+i*1.8,px+7,py-1+i*2.2,'claw',i?1:0);return}
  s.poly([[x-4.6,front?27:24],[x+4.6,front?27:24],[x+3.6+ax,47-lift],[x-3.6+ax,47-lift]].map(([a,c],i)=>[a,c+(i<2?b:0)]),m,{lo,hi});
  s.rect(x-4+ax,46-lift,x+4.4+ax,48-lift,m,far?4:3);for(const cx of[-1.6,.8,3.2])s.put(x+cx+ax+1,48-lift,'claw',far?2:1)};
 leg(26,Math.PI,true,false);leg(53,0,true,true);
 s.ell(16,27+b,2.6,2.3,'fur',{lo:1,hi:4});
 // body: big rump, hump over the shoulders, belly sag
 s.poly([[17,26+b],[22,18+b],[32,15+b],[44,12+b],[52,13+b],[58,19+b],[60,27+b],[56,36+b],[44,37+b],[30,36+b],[20,35+b],[16,31+b]],'fur',{lo:0,hi:3});
 s.ell(23,27+b,8,9,'fur',{lo:0,hi:3});s.ell(47,19+b,10,7,'fur',{lo:0,hi:2});
 for(let i=0;i<14;i++){const x=21+i*2.6,y=18+b+Math.abs(i-8)*.4;s.line(x,y,x-1.2,y+2.4,'furd',4)}
 leg(22,0,false,false);leg(50,Math.PI,false,true,atk>.25?atk:0);
 // head: low and forward, small eye, round ears, tan muzzle (opens to roar)
 const hy=b+atk*2;
 s.poly([[55,20+b],[62,18+hy],[66,24+hy],[58,32+b]],'fur',{lo:0,hi:3});
 s.ell(63,24+hy,7.2,6.4,'fur',{lo:0,hi:3});
 for(const ex of[59,65])s.ell(ex,17.6+hy,2.6,2.4,'fur',{lo:0,hi:3}),s.put(ex,17.8+hy,'furd',4);
 s.poly([[66,22+hy],[73.6,24+hy],[74,28+hy],[66,30+hy]],'muzzle',{lo:0,hi:3});s.rect(72.6,23.4+hy,74.4,25.4+hy,'nose',1);
 if(atk>.2){s.poly([[66,29+hy],[73,29+hy],[71.6,33+hy],[66,31.4+hy]],'muzzle',{lo:1,hi:4});s.line(67,29.4+hy,72.4,29.4+hy,'mouth',2);for(const x of[67.6,71.4]){s.put(x,28.6+hy,'tooth',0);s.put(x,30.4+hy,'tooth',1)}}
 else s.line(67,28.4+hy,73,28.4+hy,'muzzle',4);
 s.put(67,22+hy,'eye',2);s.put(66.4,21.4+hy,'furd',4);
 s.outline();s.rim();return s}

/* ---------- giant spider: big marked abdomen, eight jointed legs, red eye cluster, fangs ---------- */
function spider(f=0,o={}){const s=new Spr(70,42,38),atk=o.atk||0,b=f?[0,1,0,1,0,1,0,1][f-1]*.5:0,rear=atk*3;
 const leg=(i,far)=>{const ph=(i%2?Math.PI:0)+(far?Math.PI/2:0),{ax,lift}=trot(f,ph,2.6,2.4),
  ax0=37+i*1.4,ay0=23+b,kx=[56,48,28,14][i]+(far?-3:0)+ax*.5,ky=[11,7,7,11][i]+(far?2:0)-lift*.6-(i===0?rear*2:0),fx=[65,56,24,6][i]+(far?-3:0)+ax,fy=(far?36:38)-lift-(i===0?rear*4:0),m=far?'legd':'leg';
  s.line(ax0,ay0,kx,ky,m,far?3:1);s.line(ax0,ay0+1,kx,ky+1,m,far?4:2);s.line(kx,ky,fx,fy,m,far?3:1);s.line(kx+1,ky,fx+1,fy,m,far?4:3);s.put(kx,ky-1,m,far?2:0)};
 for(let i=3;i>=0;i--)leg(i,true);
 // abdomen with hourglass mark and stripes, then the head-body
 s.ell(22,21+b-rear*.5,11,9,'body',{lo:0,hi:4});
 for(const y of[16,21,25])s.line(13,y+b,30,y+b+1,'bodyd',3);
 s.poly([[18,15+b],[24,15+b],[21,19.4+b]].map(([x,y])=>[x,y-rear*.5]),'mark',{lo:0,hi:2});s.poly([[21,20.6+b],[24,25+b],[18,25+b]].map(([x,y])=>[x,y-rear*.5]),'mark',{lo:0,hi:3});
 s.ell(39,23+b-rear,7.4,6,'body',{lo:0,hi:3});s.ell(46,22+b-rear,4.6,4.2,'body',{lo:0,hi:3});
 for(const[x,y]of[[47,19.4],[49,19.6],[48,21],[50,21.4]])s.put(x,y+b-rear,'eye',1);s.put(48,19+b-rear,'eye',0);
 const fo=atk*2.4;s.line(48,25+b-rear,49+fo*.4,29+b-rear+fo,'fang',1);s.line(50,24.6+b-rear,51.4+fo*.4,28.6+b-rear+fo,'fang',2);
 for(let i=3;i>=0;i--)leg(i,false);
 s.outline();s.rim();return s}

/* ---------- giant rat: hunched body, pointed snout, pink ears and tail ---------- */
function rat(f=0,o={}){const s=new Spr(46,28,25),b=bob(f)*.6,atk=o.atk||0,tw=sway(o.idle||0)*(f?0:1);
 const leg=(x,ph,far)=>{const{ax,lift}=trot(f,ph,2,1.6);s.rect(x-1+ax,19+b,x+1+ax,24-lift,far?'furd':'fur',far?4:3);s.rect(x-1.2+ax,24-lift,x+1.8+ax,24.6-lift,'pink',far?3:2)};
 leg(17,Math.PI,true);leg(29,0,true);
 for(let i=0;i<=14;i++){const t=i/14,x=13-t*12,y=17+b+t*5-Math.sin(t*Math.PI)*3+tw*t*1.5;s.put(x,y,'pink',t<.5?2:3);if(t<.4)s.put(x,y+1,'pink',3)}
 s.ell(21,15+b,10,6.6,'fur',{lo:0,hi:3});s.ell(18,13+b,6,4.4,'fur',{lo:0,hi:2});
 for(let x=14;x<28;x+=3)s.line(x,10+b,x-1,12+b,'furd',4);
 leg(15,0,false);leg(27,Math.PI,false);
 const hy=b+atk;s.ell(31,14+hy,5,4.2,'fur',{lo:0,hi:3});s.poly([[33,12+hy],[40,15+hy],[39.6,16.6+hy],[33,17.6+hy]],'fur',{lo:0,hi:3});s.put(40,15.2+hy,'pink',1);
 s.ell(29.6,9.4+hy,2.4,2.4,'pink',{lo:0,hi:3});s.put(29.6,9.6+hy,'pink',4);
 s.put(34,13+hy,'eye',1);s.put(35,13+hy,'eye',4);
 if(atk>.2){s.put(38,17.4+hy,'tooth',0);s.put(38,18.4+hy,'tooth',1);s.line(35,17.6+hy,39,17+hy,'mouth',2)}
 for(const dy of[-.8,.6])s.line(37,15+hy,42,15+hy+dy*2,'furd',5);
 s.outline();s.rim();return s}

/* ---------- slime: wobbling jelly blob with a glossy highlight and two eyes ---------- */
function slime(f=0,o={}){const s=new Spr(40,36,33),atk=o.atk||0,ph=f?(f-1)/8*2*Math.PI:(o.idle||0)/4*2*Math.PI,
 sy=1+Math.sin(ph)*(f?.14:.06)+atk*.22,sx=1-Math.sin(ph)*(f?.1:.04)-atk*.1,rx=13*sx,ry=10*sy,cx=20+atk*3,cy=33-ry-.5;
 s.ell(cx,cy,rx,ry,'gel',{lo:0,hi:4,ymax:33});s.rect(cx-rx+2,31,cx+rx-2,33,'gel',4);
 s.ell(cx-2,cy+2,rx*.62,ry*.55,'gelc',{lo:1,hi:3});
 s.ell(cx-rx*.45,cy-ry*.45,2.2,1.6,'shine',{lo:0,hi:0});s.put(cx-rx*.2,cy-ry*.66,'shine',1);
 for(const ex of[cx+3,cx+8])s.ell(ex,cy-1,1.2,1.8,'eye',{lo:4,hi:4}),s.put(ex-.4,cy-2,'shine',0);
 if(atk>.2)s.line(cx+3,cy+3,cx+8,cy+3.4,'eye',4);
 for(const dx of[-9,5])s.put(cx+dx,34,'gel',2);
 s.outline();s.rim();return s}

const BPAL={
 wolf:{fur:'#8a8a8e',furd:'#5a5a60',belly:'#c8c4bc',paw:'#4a4448',nose:'#1c1a1c',eye:['#fff6a0','#f4d040','#c08020','#7a4a10','#201008','#100404'],mouth:'#8a2a2a',tooth:'#f4f0e0'},
 bear:{fur:'#2e2824',furd:'#1e1a18',muzzle:'#a07850',nose:'#151010',claw:'#e2dacb',eye:'#2a1a10',mouth:'#7a2424',tooth:'#f4f0e0'},
 spider:{body:'#3a2a3c',bodyd:'#22182a',leg:'#5e4860',legd:'#3e2e42',mark:'#c0302a',eye:'#ff4030',fang:'#d8d0c0'},
 icespider:{body:'#9ab8d0',bodyd:'#6a88a6',leg:'#9ab4cc',legd:'#6a849e',mark:'#f4fbff',eye:'#40e0ff',fang:'#e8f4ff'},
 rat:{fur:'#7a6248',furd:'#4e3c2c',pink:'#e0a0a0',eye:'#151010',mouth:'#7a2424',tooth:'#f4f0e0'},
 slime:{gel:'#5cb848',gelc:'#86d468',shine:'#f4fff0',eye:'#102010'}};
const FN={wolf,bear,spider,rat,slime};
PXS.beast=(kind,f=0,o={})=>FN[kind](f,o);
PXS.beastKinds=Object.keys(FN);
Object.assign(PXS.PAL,BPAL)})();
