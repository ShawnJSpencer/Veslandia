/* ---------- pixel player / NPC (style C): two bodies + one layer per equipment design ----------
   Uses the PXS engine from pxsprites.js. Every gear piece is drawn once as a SHAPE; its colour comes from
   the item's existing hue (eq.slot.h), so dyes, metals and NPC outfits need no extra art.
   hero(f, look, eq, o)   f = walk frame 0..3, look = P.look (+ look.body:'f' for the female body),
                          eq = P.eq, o = {ang} weapon swing angle (radians, around the hand)
   heroPal(look, eq)      palette for toCanvas()
   heroKnown(eq)          true if every equipped design has pixel art (else the game falls back to drawHuman) */
Object.assign(PXS,(()=>{const{Spr}=PXS;
const HAS={shirt:['shirt','fshirt'],pants:['pants','skirt','kilt'],chest:['ltunic','ctunic','pchest'],legs:['llegs','clegs','plegs'],
 robe:['robe'],head:['lcap','coif','phelm','what','fhat','shat','bandana','circlet','ravenhelm','wolfhood'],feet:['boots','shoes','sandals'],
 hand:['dagger','broadsword','longsword','katana','axe','mace','hammer','club','staff','book','shortbow','longbow'],shield:['buckler','heater'],cloak:['cloak'],gloves:['lgloves','rgloves','pgloves']};
const heroKnown=eq=>Object.entries(eq||{}).every(([k,v])=>!v||!v.d||(HAS[k]&&HAS[k].includes(v.d)));
const DEF={ltunic:'#8a5a32',ctunic:'#8c96a2',pchest:'#aab4c0',llegs:'#6a4428',clegs:'#8c96a2',plegs:'#9aa4b0',coif:'#8c96a2',phelm:'#aab4c0',
 shat:'#d8b860',what:'#2c4f9e',fhat:'#7a2a2a',bandana:'#9e2b2b',boots:'#5a3a22',shoes:'#3a2a1e',sandals:'#8a6040',buckler:'#7a5230',heater:'#3a5a8a',
 shirt:'#c8b89a',fshirt:'#eeeae0',pants:'#4c5c7a',skirt:'#5e2a6b',kilt:'#4a3a2a',robe:'#5a2a6a',cloak:'#2f5597',lgloves:'#6a4428',lcap:'#7a5230',rgloves:'#9aa0a8',pgloves:'#c4ccd6'};
// hf: the game's own colour lookup (hueOf), so item colours match the shop table; DEF is only for standalone previews
function heroPal(look={},eq={},hf){const fem=look.body==='f',hue=it=>it&&(hf?hf(it):(it.h||DEF[it.d]));
 return{skin:look.skin||'#e8c4a0',hair:look.hair||'#6b4a2e',beard:look.beard||look.hair||'#6b4a2e',eye:'#2a1a14',lip:fem?'#b8505a':'#a8443a',
  shirt:hue(eq.shirt)||'#c8b89a',pants:hue(eq.pants)||'#5a4a3a',chest:hue(eq.chest)||'#8a5a32',legs:hue(eq.legs)||'#6a4428',robe:hue(eq.robe)||'#5a2a6a',
  head:hue(eq.head)||'#8c96a2',feet:hue(eq.feet)||'#5a3a22',cloak:hue(eq.cloak)||'#2f5597',gloves:hue(eq.gloves)||'#6a4428',shield:hue(eq.shield)||'#5a3a24',
  blade:'#cdd6e0',metal:'#9aa4b0',haft:'#6a4426',wood:'#7a5230',strap:'#4a2e1a',trim:'#e2b440',plume:'#c03a2a',page:'#efe4c8',
  rune:['#e0faff','#9fe6ff','#6ac8f0','#3a90c0','#2a6a90','#18384a']}}

const clamp=(v,a,b)=>v<a?a:v>b?b:v;
function hero(f=0,look={},eq={},o={}){const s=new Spr(44,67,61),back=!!o.back,G=PXS.gait(f,back),b=G.b,fem=look.body==='f',ang=o.ang||0;
 const d=k=>eq[k]&&eq[k].d,P=(pts,dy=b)=>pts.map(([x,y])=>[x,y+dy]);
 const ring=(m,y0,y1)=>{for(let y=Math.round(y0);y<=y1;y++)for(let x=0;x<44;x++)if(s.at(x,y)===m&&y%2===0&&(x+(y>>1))%2)s.put(x,y,m,Math.min(4,s.s[y*44+x]+1))};
 const robe=!!d('robe'),top=d('chest')?'chest':robe?'robe':'shirt';
 // ---- cloak (behind everything)
 const cloakPoly=()=>s.poly(P([[14,20],[30,20],[33,53],[11,53]]).map(([x,y],i)=>i>1?[x,53]:[x,y]),'cloak',{lo:1,hi:4});
 if(d('cloak')&&!back)cloakPoly();
 if(fem&&look.hs===1)s.poly(P([[16.6,12],[27.4,12],[28.4,27],[15.6,27]]),'hair',{lo:2,hi:4}); // long hair falling down the back
 // ---- legs
 const legX=fem?[17.5,23.5]:[17,24],legW=fem?4:4.5,lg=d('legs'),pt=d('pants'),skirt=pt==='skirt'||pt==='kilt';
 for(const i of[0,1].sort((p,q)=>G.L[p].ay-G.L[q].ay)){const lx=legX[i],{ax,ay,lift}=G.L[i],fy=ay-lift,lo=fy<-.5?2:1,K=y=>(y-37)/16,X=(v,y)=>v+ax*K(y),Y=y=>y+fy*K(y);
  const lm=lg?'legs':skirt?'skin':'pants';
  s.poly([[lx,37],[lx+legW,37],[lx+legW-.5+ax,53+fy],[lx+.4+ax,53+fy]],lm,{lo,hi:4});
  if(lg==='llegs')for(let y=41;y<52;y+=3)s.line(X(lx+.5,y),Y(y),X(lx+legW-1,y),Y(y)+1.5,'strap',3);
  if(lg==='plegs'){s.ell(X(lx+legW/2,45),Y(45),2.6,2,'legs',{lo:0,hi:3});s.line(X(lx+1.2,38),38,X(lx+1.2,52),Y(52),'legs',0)}
  if(!lg&&pt==='pants')s.line(X(lx+legW/2,40),Y(40),X(lx+legW/2,52),Y(52),'pants',3);
  // feet (moved with the ankle)
  const fd=d('feet')||'boots',fx=lx+ax;
  if(fd==='boots'){s.poly([[fx-.6,52+fy],[fx+legW+.5,52+fy],[fx+legW+.9,60+fy],[fx-1,60+fy]],'feet',{lo:1,hi:3});s.rect(fx-1,60+fy,fx+legW+.5,60+fy,'feet',4);s.rect(fx-.6,52+fy,fx+legW+.5,52+fy,'feet',1)}
  else if(fd==='shoes'){s.poly([[fx-.4,56.5+fy],[fx+legW+.4,56.5+fy],[fx+legW+.9,60+fy],[fx-1,60+fy]],'feet',{lo:1,hi:3});s.rect(fx-1,60+fy,fx+legW+.5,60+fy,'feet',4)}
  else{s.poly([[fx-.2,55+fy],[fx+legW+.2,55+fy],[fx+legW+.6,60+fy],[fx-.8,60+fy]],'skin',{lo:1,hi:3});s.rect(fx-1,60+fy,fx+legW+.5,60+fy,'feet',3);s.line(fx-.4,57+fy,fx+legW+.4,57+fy,'feet',2);s.line(fx+legW/2,55+fy,fx+legW/2,59+fy,'feet',3)}}
 if(lg==='clegs')ring('legs',37,53);
 // ---- torso: one silhouette per body, every top garment uses it
 const TM=fem?[[16.6,19.5],[27.4,19.5],[27.2,25],[26,29.5],[28.4,36],[29.2,40],[14.8,40],[15.6,36],[18,29.5],[16.8,25]]
             :[[15.5,19],[28.5,19],[28.5,33],[30,40],[14,40],[15.5,33]];
 const torso=TM.map(([x,y])=>[x,y<34?y+b:y]);
 if(robe){s.poly(fem?[[16.6,19.5+b],[27.4,19.5+b],[27,29+b],[31,57],[13,57],[17,29+b]]:[[15.5,19+b],[28.5,19+b],[28.5,31+b],[32,57],[12,57],[15.5,31+b]],'robe',{lo:0,hi:4});
  for(const x of[17,22,27])s.line(x,36,x+(x-22)*.35,56,'robe',3);s.rect(12.4,56,31.6,57,'trim',2);s.line(22,20+b,22,56,'trim',1);
  s.line(fem?18:16,30+b,fem?26:28,30+b,'trim',2);s.line(22,30+b,20.5,38,'trim',2);s.line(22.6,30+b,23.4,37,'trim',3)}
 else{
  s.poly(torso,'shirt',{lo:0,hi:3});
  if(d('shirt')==='fshirt'&&!back){s.poly(P([[19.5,19],[22,23],[24.5,19]]),'shirt',{lo:0,hi:1});for(let y=23;y<33;y+=3)s.put(22,y+b,'shirt',4)}
  else if(!back)s.poly(P([[20.2,19],[22,22.4],[23.8,19]]),'skin',{lo:1,hi:3});
  const ch=d('chest');
  if(ch){s.poly(torso,'chest',{lo:0,hi:ch==='pchest'?4:3});
   if(ch==='ltunic'){for(const x of fem?[19,25]:[18.5,25.5])for(let y=21;y<39;y+=2)s.put(x,(y<34?y+b:y),'chest',4);s.line(fem?17.5:16,23+b,fem?26.5:28,23+b,'chest',3)}
   if(ch==='ctunic'){ring('chest',18,40);for(let x=15;x<30;x+=2)s.put(x,40,'chest',4)}
   if(ch==='pchest'){s.line(22,20+b,22,32+b,'chest',0);s.line(21,21+b,21,30+b,'chest',1);
    for(const y of[35,37.5])s.line(fem?16:15,y,fem?28:29,y,'chest',4);
    for(const px of[fem?16.4:15.2,fem?27.6:28.8])s.ell(px,20.6+b,3.4,2.4,'chest',{lo:0,hi:3})}}
  else if(skirt)0;
  if(fem)s.line(18.8,26.2+b,25.2,26.2+b,top,3);
  // skirt / kilt over the hips
  if(skirt){const y1=pt==='kilt'?46:51;s.poly([[15,35],[29,35],[31.5,y1],[12.5,y1]],'pants',{lo:0,hi:4});for(const x of[17,20,24,27])s.line(x,37,x+(x-22)*.3,y1-1,'pants',3)}
  // belt
  const bw=fem?[17.6,26.4]:[15,29];s.rect(bw[0],33+b,bw[1],34+b,'strap',3);s.rect(bw[0],33+b,bw[1],33+b,'strap',2);if(!back){s.rect(20.6,32.6+b,23.4,34.6+b,'trim',2);s.put(20.6,32.6+b,'trim',0)}}
 if(d('cloak')&&back){cloakPoly();s.line(22,21+b,22,52,'cloak',3)}
 if(d('cloak')&&!back){for(const cx of fem?[17,27]:[16,28])s.ell(cx,20+b,2.4,1.6,'cloak',{lo:0,hi:3});s.ell(fem?17.6:16.6,21+b,1,1,'trim',{lo:0,hi:1})}
 // ---- far arm (only when no shield hides it)
 const sleeve=d('chest')==='pchest'?'chest':top,hand=d('gloves')?'gloves':'skin',ax=fem?.8:0,aw=fem?.6:0;
 if(!d('shield')){const qx=G.arm*.9,qy=G.arm*1.6;s.poly([[28.4-ax,20+b],[32.4-ax-aw,20.4+b],[32-ax-aw+qx*.5,28+b+qy*.5],[28.2-ax+qx*.5,28+b+qy*.5]],sleeve,{lo:1,hi:4});s.poly([[28.4-ax+qx*.5,28+b+qy*.5],[32-ax-aw+qx*.5,28+b+qy*.5],[31.6-ax-aw+qx,32+b+qy],[28.8-ax+qx,32+b+qy]],d('gloves')?'gloves':sleeve,{lo:1,hi:4});s.ell(30.2-ax-aw/2+qx,33+b+qy,1.9,1.7,hand,{lo:1,hi:3})}
 // ---- head
 s.rect(20.5,16+b,23.5,19+b,'skin',3);
 const hs=look.hs??0;
 if(hs===1&&!fem){s.poly(P([[16.8,9],[18.4,9],[18.4,20],[16.4,21]]),'hair',{lo:1,hi:3});s.poly(P([[25.6,9],[27.2,9],[27.6,21],[25.6,20]]),'hair',{lo:2,hi:4})}
 s.ell(22,12.4+b,fem?4.3:4.6,fem?4.3:4.4,'skin',{lo:0,hi:3});
 if(!back){for(const ex of[20,24]){s.put(ex,12+b,'eye',4);s.put(ex,11+b,'hair',fem?2:3);if(fem)s.put(ex+(ex<22?-1:1),11.4+b,'eye',4)}
 if(fem){s.rect(21,15+b,23,15+b,'lip',1);s.put(22,15+b,'lip',2);s.put(18.7,13.8+b,'lip',0);s.put(25.3,13.8+b,'lip',0)}
 else{s.rect(21,15+b,23,15+b,'lip',3)}}
 if(hs!==2){s.ell(22,10.4+b,fem?4.9:5,fem?4.4:4.2,'hair',{lo:0,hi:3,ymax:9.8+b});
  if(fem){s.poly(P([[17.4,9],[19.6,9],[19,12],[17.6,hs===1?24:16.6]]),'hair',{lo:0,hi:2});s.poly(P([[24.4,9],[26.6,9],[26.6,hs===1?24:16.6],[25,12]]),'hair',{lo:2,hi:4});
   s.poly(P([[19,8.6],[25,8.6],[24.4,10.2],[21,10.8]]),'hair',{lo:0,hi:2});if(hs===1)for(const x of[17.6,26.4])s.line(x,18+b,x+(x<22?-.6:.6),25+b,'hair',3)}
  else s.rect(17.2,9.4+b,18,13+b,'hair',2),s.rect(26,9.4+b,26.8,13+b,'hair',3)}
 if(back&&hs!==2)s.ell(22,12+b,fem?4.8:5,fem?5.2:4.8,'hair',{lo:1,hi:4});
 if(back&&hs===2)s.line(19.6,15.4+b,24.4,15.4+b,'skin',4);
 if(!back&&!fem&&look.beard){s.poly(P([[17.6,13.6],[26.4,13.6],[25.8,17],[24,19.2],[20,19.2],[18.2,17]]),'beard',{lo:0,hi:3});s.rect(20.5,14+b,23.5,14+b,'beard',3);s.rect(21,15.2+b,23,15.2+b,'lip',3)}
 // ---- headgear
 const hd=d('head');
 if(hd==='lcap'){s.ell(22,10.6+b,5.4,5,'head',{lo:0,hi:4,ymax:10+b});s.rect(16.6,9.6+b,27.4,10.4+b,'head',3);s.line(16.6,9.6+b,27.4,9.6+b,'head',2);s.line(22,5.8+b,22,9+b,'head',3);for(const x of[18,26])s.put(x,10+b,'strap',4)}
 if(hd==='coif'){s.ell(22,11.4+b,6.6,7.2,'head',{lo:0,hi:4,ymax:19.6+b});if(!back){s.ell(22,13+b,3.9,3.8,'skin',{lo:0,hi:3});
  for(const ex of[20,24]){s.put(ex,12+b,'eye',4)}s.rect(21,15+b,23,15+b,'lip',fem?1:3)}ring('head',3,20)}
 if(hd==='phelm'){s.ell(22,11+b,6,7,'head',{lo:0,hi:4,ymax:9+b});s.rect(16,9+b,28,10+b,'head',2);s.rect(16,9+b,28,9+b,'head',1);for(let x=17;x<28;x+=3)s.put(x,9+b,'head',0);
  if(back)s.ell(22,12+b,5.4,5.4,'head',{lo:1,hi:4});else{s.rect(21.5,10+b,22.5,14+b,'head',2);for(const ex of[20,24]){s.put(ex-1.6,12+b,'head',1);s.put(ex-1,13.4+b,'head',2);s.put(ex+1,13.4+b,'head',2);s.put(ex+1.6,12+b,'head',3)}}
  for(let i=0;i<7;i++)s.ell(22-i*.35,3.4-i*.25+b,2-i*.12,1.4,'plume',{lo:i<3?0:1,hi:3})}
 if(hd==='what'){s.poly(P([[17.4,8.4],[26.6,8.4],[24.4,3],[27,-.4],[22.6,1.6],[20.4,4]]),'head',{lo:0,hi:4});s.ell(22,8.8+b,8,1.9,'head',{lo:0,hi:4});s.line(18,7.6+b,26,7.6+b,'trim',2);s.put(23.6,4.6+b,'trim',0);s.put(21.4,6+b,'trim',1)}
 if(hd==='fhat'){s.ell(22,8.4+b,6.4,3.4,'head',{lo:0,hi:4,ymax:9.6+b});s.rect(16,9+b,28,9.6+b,'head',3);for(let i=0;i<9;i++)s.put(26+i*.5,7.6-i*.9+b,'plume',i<4?1:0),s.put(26.8+i*.5,7.8-i*.9+b,'plume',2)}
 if(hd==='shat'){s.ell(22,9.2+b,10,2.4,'head',{lo:0,hi:4});s.ell(22,6.8+b,4.8,3,'head',{lo:0,hi:3,ymax:8.6+b});s.line(17.4,8.2+b,26.6,8.2+b,'strap',3);
  for(let x=13;x<32;x+=2)if(s.at(x,9+b)==='head')s.put(x,9+b,'head',3)}
 // cosmetics from buried treasure (looks only): a gilded circlet, a raven-winged helm, a wolf's-head hood
 if(hd==='circlet'){s.rect(17,8.6+b,27,9.6+b,'head',1);s.rect(17,9.6+b,27,9.6+b,'head',3);for(const[x,hh]of[[18.6,2],[22,3],[25.4,2]])for(let k=0;k<hh;k++)s.put(x,8.4-k+b,'head',k?0:1);if(!back)s.put(22,9+b,'plume',1)}
 if(hd==='ravenhelm'){s.ell(22,10.6+b,5.8,5.4,'metal',{lo:0,hi:4,ymax:10+b});s.rect(16.4,9.6+b,27.6,10.4+b,'metal',3);for(const sd of[-1,1]){const x0=22+sd*5.4;s.poly(P([[x0,9.6],[x0+sd*3.8,2.6],[x0+sd*2.6,5.8],[x0+sd*4.6,4.4],[x0+sd*1.4,9]]),'head',{lo:0,hi:3})}if(!back)s.rect(21.6,10.4+b,22.4,13.4+b,'metal',2)}
 if(hd==='wolfhood'){s.ell(22,10.4+b,6.8,6,'head',{lo:0,hi:4,ymax:12+b});s.rect(15.4,10+b,17.2,18+b,'head',3);s.rect(26.8,10+b,28.6,18+b,'head',3);for(const x of[18,26])s.poly(P([[x-1.6,6],[x,1.4],[x+1.6,6]]),'head',{lo:1,hi:3});
  if(back)s.ell(22,13+b,6,5,'head',{lo:1,hi:4});else{s.ell(22,7.8+b,3,1.6,'head',{lo:0,hi:2});s.put(22,7+b,'eye',4);for(const x of[19.6,24.4])s.put(x,6.4+b,'trim',1)}}
 if(hd==='bandana'){s.rect(17,8.4+b,27,9.6+b,'head',2);s.rect(17,8.4+b,27,8.4+b,'head',1);s.poly(P([[26.4,9],[29.6,11.6],[28.6,12.6],[26,10.4]]),'head',{lo:1,hi:3});for(let x=18;x<27;x+=3)s.put(x,9+b,'head',0)}
 // ---- weapon arm (near side) + weapon, rotated around the hand for swings
 const hx=13.6+ax*.5,hy=33+b,c=Math.cos(ang),sn=Math.sin(ang),R=(x,y)=>[hx+(x-hx)*c-(y-hy)*sn,hy+(x-hx)*sn+(y-hy)*c];
 const Wl=(x0,y0,x1,y1,m,sh)=>{const[a,e]=R(x0,y0+b),[g,h]=R(x1,y1+b);s.line(a,e,g,h,m,sh)},Wp=(pts,m,o)=>s.poly(pts.map(([x,y])=>R(x,y+b)),m,o),We=(x,y,rx,ry,m,o)=>{const[a,e]=R(x,y+b);s.ell(a,e,rx,ry,m,o)};
 const wd=d('hand');
 if(wd==='shortbow'||wd==='longbow'){// a bow held upright in the near hand: the stave curves out away from the body, the string runs straight
  const L2=wd==='longbow'?17:13,x0=hx-1.2,bel=wd==='longbow'?3.6:3;let pv=null;for(let i=0;i<=12;i++){const u=i/12,py=hy-b-L2+2*L2*u,px=x0-Math.sin(u*Math.PI)*bel-(u<.08||u>.92?-.6:0);if(pv){Wl(pv[0],pv[1],px,py,'wood',u>.42&&u<.58?4:2);Wl(pv[0]+.6,pv[1],px+.6,py,'wood',1)}pv=[px,py]}
  Wl(x0,hy-b-L2,x0,hy-b+L2,'page',2);Wl(x0-bel-.4,hy-b-1.6,x0-bel-.4,hy-b+1.6,'strap',3)}
 if(wd==='staff'){Wl(14.6,42,8.4,4,'wood',3);Wl(15.2,42,9,4,'wood',2);We(8.6,3,2.4,2.4,'rune',{lo:0,hi:3});We(8.2,2.5,.8,.8,'rune',{lo:0,hi:0})}
 // bare-handed punch: the swing angle drives a jab (pull back on the wind-up, then the fist drives forward and up)
 const pj=!wd&&ang?clamp(ang/1.9,-.25,1):0,ex=-4*pj,ey=-3*pj,fx=-9*pj,fy=-7*pj;
 s.poly([[11.5+ax,20+b],[16+ax-aw,20+b],[15.5+ax-aw+ex,27+b+ey],[11.5+ax+ex,27+b+ey]],sleeve,{lo:0,hi:3});
 s.poly([[11.6+ax+ex,27+b+ey],[15.4+ax-aw+ex,27+b+ey],[15+ax-aw+fx,32+b+fy],[12+ax+fx,32+b+fy]],d('gloves')?'gloves':sleeve,{lo:0,hi:3});
 const fist=()=>{if(pj<=.15)return;s.poly([[11.6+ax+ex,27+b+ey],[15.4+ax-aw+ex,27+b+ey],[15+ax-aw+fx,32+b+fy],[12+ax+fx,32+b+fy]],d('gloves')?'gloves':sleeve,{lo:0,hi:3});s.ell(13.4+ax-aw/2+fx,33+b+fy,2.2,1.9,d('gloves')?'gloves':'skin',{lo:0,hi:3})};fist();
 if(d('chest')==='pchest'&&!pj)s.line(11.8+ax,26.6+b,15.2+ax-aw,26.6+b,'chest',0);
 if(d('gloves')==='rgloves'&&!pj)ring('gloves',27,36);
 if(d('gloves')==='pgloves'){s.poly([[11+ax+fx*.6,28.4+b+fy*.6],[16+ax-aw+fx*.6,28.4+b+fy*.6],[15.6+ax-aw+fx*.7,30.4+b+fy*.7],[11.4+ax+fx*.7,30.4+b+fy*.7]],'gloves',{lo:0,hi:3});s.line(11.4+ax+fx*.6,28.4+b+fy*.6,15.6+ax-aw+fx*.6,28.4+b+fy*.6,'gloves',0)}
 const blade=(x0,y0,x1,y1,w,curve)=>{const L2=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/L2,uy=(y1-y0)/L2,nx=-uy,ny=ux;
  for(let i=0;i<=L2*3;i++){const t=i/(L2*3),bend=curve?Math.sin(t*Math.PI)*curve:0,cx=x0+(x1-x0)*t+nx*bend,cy=y0+(y1-y0)*t+ny*bend+b,ww=w*(t<.88?1:Math.max(.25,(1-t)/.12));
   for(let k=-w;k<=w;k+=.5){if(Math.abs(k)>ww/2)continue;const[px,py]=R(cx+nx*k,cy+ny*k);s.put(px,py,'blade',k<-ww/4?0:k<.25?1:k<ww/4?2:3)}}};
 if(wd==='longsword'){blade(13.5,30,4,5,2.6);Wp([[9,30.2],[10,29],[18,31.4],[17.4,32.6]],'trim',{lo:0,hi:3});Wl(14.4,34.5,15.6,38,'strap',3);We(16,39,1.3,1.3,'trim',{lo:0,hi:2})}
 if(wd==='dagger'){blade(13.5,30,10,21,2);Wp([[11,30.4],[11.6,29.4],[16.4,31],[15.8,32]],'trim',{lo:0,hi:3});Wl(14.4,34.5,15,37,'strap',3)}
 if(wd==='broadsword'){blade(13.5,30,5,6,3.6);Wp([[8,30],[9.2,28.6],[19,31.4],[18.2,33]],'metal',{lo:0,hi:3});Wl(14.4,34.5,15.6,38,'strap',3);We(16,39,1.5,1.5,'metal',{lo:0,hi:2})}
 if(wd==='katana'){blade(13.4,30,5.4,3.6,1.8,-1.4);We(13.4,30.6,1.8,1.2,'trim',{lo:1,hi:3});Wl(14.2,33.6,15.8,38.6,'strap',4);for(let y=34;y<38;y+=2)Wl(14.4+(y-34)*.3,y,15.6+(y-34)*.3,y,'page',2)}
 if(wd==='axe'){Wl(15.4,40,8.4,6,'haft',3);Wl(16,40,9,6,'haft',2);Wp([[8.6,7],[3.4,5],[1.4,9.6],[3.4,14],[8.8,12]],'metal',{lo:0,hi:4});Wl(3.4,5,1.4,9.6,'blade',0);Wl(1.4,9.6,3.4,14,'blade',1)}
 if(wd==='mace'){Wl(15.2,39,9.4,10,'haft',3);Wl(15.8,39,10,10,'haft',2);We(8.8,7.4,3.6,3.6,'metal',{lo:0,hi:4});for(let k=0;k<6;k++){const a=k*Math.PI/3;Wl(8.8+Math.cos(a)*3.2,7.4+Math.sin(a)*3.2,8.8+Math.cos(a)*4.8,7.4+Math.sin(a)*4.8,'metal',k<3?3:1)}}
 if(wd==='hammer'){Wl(15.4,40,8.4,7,'haft',3);Wl(16,40,9,7,'haft',2);Wp([[4,3],[13.6,3],[13.6,9],[4,9]],'metal',{lo:0,hi:4});Wl(4,3,13.6,3,'metal',0);Wl(8.8,3.4,8.8,8.6,'metal',4)}
 if(wd==='club'){Wp([[14.6,37],[16.2,37],[11.4,8],[7,6.4],[6.6,11]],'wood',{lo:0,hi:4});for(const[x,y]of[[9,12],[11,18],[8.4,9]])We(x,y,.7,.7,'wood',4)}
 if(wd==='book'){Wp([[9.6,30],[16.4,30],[16.4,38],[9.6,38]],'shield',{lo:0,hi:4});Wl(10,30.6,10,37.4,'page',1);Wl(16,30.4,16,37.6,'page',2);We(13.2,34,1.6,1.6,'trim',{lo:0,hi:2})}
 if(wd!=='book')s.ell(hx,hy,2,1.8,hand,{lo:0,hi:3});
 // ---- shield on the far arm
 const sd=d('shield');
 if(sd==='heater'){const pts=[[24,22.6],[37,22.6],[37,30],[30.5,39.6],[24,30]];s.poly(P(pts),'metal',{lo:1,hi:4});s.poly(P([[25.2,23.8],[35.8,23.8],[35.8,29.6],[30.5,38],[25.2,29.6]]),'shield',{lo:0,hi:4});
  s.line(25.6,30+b,30.5,25.6+b,'trim',1);s.line(30.5,25.6+b,35.4,30+b,'trim',2);s.line(25.6,31+b,30.5,26.6+b,'trim',2);s.line(30.5,26.6+b,35.4,31+b,'trim',3);s.ell(30.5,24.6+b,1,1,'trim',{lo:0,hi:1})}
 if(sd==='buckler'){const cx=30.5,cy=30.5+b;s.ell(cx,cy,6.2,6.2,'metal',{lo:1,hi:4});s.ell(cx,cy,5.1,5.1,'shield',{lo:0,hi:4});for(let x=Math.round(cx-4);x<=cx+4;x+=2)for(let y=Math.round(cy-5);y<=cy+5;y++)if(s.at(x,y)==='shield')s.put(x,y,'shield',3);
  s.ell(cx,cy,2,2,'metal',{lo:0,hi:3});s.ell(cx-.6,cy-.6,.7,.7,'metal',{lo:0,hi:0})}
 if(typeof fist==='function')fist();s.outline();s.rim();return s}
return{hero,heroPal,heroKnown}})());
