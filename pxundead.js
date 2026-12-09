/* Veslandia pixel dungeon creatures (style C, same toolkit, proportions and walk cycle as the orcs in pxsprites.js).
   Front / back views like the orcs; the game flips them to face left or right.
   PXS.dungeon(kind, f, o)
     kind = skel | bonemage | wraith | boneking | zombie | draugr | jarl | troll | bat
     f    = 0 standing, 1..8 one stride (bat: 0..3 wing beat)
     o    = {back, ang}  ang = weapon swing angle (radians, around the hand), same timing as the orcs
   Each kind has its own PAL entry, so a tint is just another palette. */
(()=>{if(typeof PXS==='undefined')return;
const{Spr,gait}=PXS;
// shared frame: local coordinates match the orc (feet on y=61, head near y=13, near hand at 10.6,36)
function frame(W,H,k,ang,b){const oy=H-6,s=new Spr(W,H,oy),ox=W/2,T=(x,y)=>[ox+(x-23)*k,oy+(y-61)*k],P=pts=>pts.map(([x,y])=>T(x,y));
 const hx=10.6,hy=36+b,c=Math.cos(ang),sn=Math.sin(ang),RW=(x,y)=>ang?[hx+(x-hx)*c-(y-hy)*sn,hy+(x-hx)*sn+(y-hy)*c]:[x,y];
 const E=(x,y,rx,ry,m,o)=>{const[a,cc]=T(x,y);s.ell(a,cc,rx*k,ry*k,m,o&&o.ymax!=null?{...o,ymax:T(0,o.ymax)[1]}:o)},
  Ln=(x0,y0,x1,y1,m,sh)=>{const[a,cc]=T(x0,y0),[d,e]=T(x1,y1);s.line(a,cc,d,e,m,sh)},Pt=(x,y,m,sh)=>{const[a,cc]=T(x,y);s.put(a,cc,m,sh)},
  Py=(pts,m,o)=>s.poly(P(pts),m,o),
  // weapon pieces, rotated around the hand for swings
  WL=(x0,y0,x1,y1,m,sh)=>{const[a,cc]=RW(x0,y0+b),[d,e]=RW(x1,y1+b);Ln(a,cc,d,e,m,sh)},WP=(pts,m,o)=>Py(pts.map(([x,y])=>RW(x,y+b)),m,o),WE=(x,y,rx,ry,m,o)=>{const[a,cc]=RW(x,y+b);E(a,cc,rx,ry,m,o)};
 // two legs, far leg first; draw(lx, ax, fy, lo)  foot at (lx+ax, 60+fy)
 const legs=(G,draw)=>{for(const i of[0,1].sort((p,q)=>G.L[p].ay-G.L[q].ay)){const lx=[15.6,25.2][i],{ax,ay,lift}=G.L[i],fy=ay-lift;draw(lx,ax,fy,fy<-.5?2:1,i)}};
 return{s,T,P,E,Ln,Pt,Py,WL,WP,WE,legs}}
const weapon={
 sword:(F,m='blade')=>{F.WP([[9.4,33],[11.4,33],[5.4,5.4],[4.2,7]],m,{lo:0,hi:3});F.WL(10.2,31,5,7,m,0);F.WP([[6.6,33.2],[14.6,34.4],[14.2,35.8],[6.4,34.6]],'hilt',{lo:0,hi:3});F.WL(10.8,36,11.8,39.4,'grip',3);F.WE(12,40,1.3,1.3,'hilt',{lo:0,hi:2})},
 axe:(F)=>{F.WL(11,37,6,4,'haft',3);F.WL(11.6,37,6.6,4,'haft',2);F.WP([[6.5,5],[13,3],[15.5,8],[13,13],[7.5,11]],'axe',{lo:0,hi:3});F.WL(13,3,15.5,8,'axe',0);F.WL(15.5,8,13,13,'axe',0)},
 staff:(F,orb='orb')=>{F.WL(11.4,40,7,0,'haft',3);F.WL(12,40,7.6,0,'haft',2);F.WE(7,-1.6,2.6,2.6,orb,{lo:0,hi:3});F.WE(6.4,-2.4,.9,.9,orb,{lo:0,hi:0})},
 club:(F)=>{F.WP([[9.6,38],[12.4,38],[10.6,10],[4.6,6],[2.4,10],[7.4,14]],'club',{lo:0,hi:4});F.WE(5.6,8,4.6,4.4,'club',{lo:0,hi:4});for(const[x,y]of[[3.6,6],[7,4.6],[4,10.6],[7.6,9.6]])F.WE(x,y,.9,.9,'stone',{lo:1,hi:3})}};

/* ---------- skeletons: warrior, bone mage (robe + staff), ice wraith (hooded, floating rags), Bone King (crown, cape) ---------- */
function skel(f=0,o={},v='skel'){const back=!!o.back,robe=v==='bonemage'||v==='wraith',king=v==='boneking',G=gait(f,back),b=G.b,F=frame(48,72,1,o.ang||0,b),{s,E,Ln,Pt,Py}=F;
 const bone=(x0,y0,x1,y1,sh=1)=>{Ln(x0,y0,x1,y1,'bone',sh);Ln(x0+.8,y0,x1+.8,y1,'bone',sh+1)};
 if(king)Py([[13,21+b],[33,21+b],[37,58],[23,60],[9,58]],'cape',{lo:1,hi:4});
 if(!robe)F.legs(G,(lx,ax,fy,lo)=>{const kx=lx+2.6+ax*.5,ky=50+fy*.5;bone(lx+2,40,kx,ky,lo-1);bone(kx,ky,lx+2.6+ax,59+fy,lo-1);E(kx+.4,ky,1.3,1.1,'bone',{lo,hi:3});Py([[lx+.6+ax,59+fy],[lx+6+ax,59+fy],[lx+6.4+ax,61+fy],[lx+.2+ax,61+fy]],'bone',{lo,hi:3})});
 else if(v==='bonemage')F.legs(G,(lx,ax,fy,lo)=>Py([[lx+.6+ax,58.6+fy],[lx+6+ax,58.6+fy],[lx+6.4+ax,61+fy],[lx+.2+ax,61+fy]],'bone',{lo,hi:3}));
 // pelvis, spine, ribs (or the robe over them)
 if(!robe){E(23,40.4,6,2.6,'bone',{lo:0,hi:3});Pt(21,40.6,'void',2);Pt(25,40.6,'void',2);
  for(let y=23;y<40;y+=2)Pt(23,y,'bone',y%4?1:3);if(!back)Ln(23,23,23,39,'bone',2);else for(let y=24;y<39;y+=2.5)E(23,y,1.4,.9,'bone',{lo:0,hi:2});
  for(let i=0;i<4;i++){const y=24.6+i*3.4,w=6.4-i*.7;Ln(23-w,y-.6,23+w,y-.6,'bone',i?2:1);Pt(23-w-.6,y+.4,'bone',3);Pt(23+w+.6,y+.4,'bone',3);Ln(23-w+1,y+.6,23+w-1,y+.6,'void',3)}
  Ln(14.6,21.4+b,31.4,21.4+b,'bone',1);Ln(14.6,22.4+b,31.4,22.4+b,'bone',3)}
 else{const rag=v==='wraith';Py([[14,20+b],[32,20+b],[36,rag?54:59],[10,rag?54:59]],'robe',{lo:0,hi:3});
  if(rag)for(let i=0;i<7;i++){const x=10.6+i*3.6,d=(i+Math.round(f/2))%2?4:1.6;Py([[x,53],[x+3.8,53],[x+2,54+d]],'robe',{lo:1,hi:4})}
  Ln(23,21+b,23,rag?53:58,'robe',4);Ln(17,21+b,15,rag?50:56,'robe',3);Ln(29,21+b,31,rag?50:56,'robe',4);
  Py([[15,36],[31,36],[31,38],[15,38]],'trim',{lo:1,hi:3});if(!back)E(23,37,1.6,1.4,'orb',{lo:0,hi:2})}
 // far arm (bone), swinging with the stride
 const sw=G.arm;if(robe)Py([[29,21+b],[34,21+b],[35+sw*.5,32+b],[31+sw*.5,32+b]],'robe',{lo:1,hi:4});
 else{bone(31,22+b,33+sw*.5,30+b);bone(33+sw*.5,30+b,33.4+sw,37+b)}E(34+sw,38+b,1.6,1.6,'bone',{lo:1,hi:3});
 // skull: rounded cranium, dark sockets with glowing points, nose hole, teeth
 const hy=12.6+b;E(23,hy,6.2,6.4,'bone',{lo:0,hi:3});Py([[18.6,hy+2.6],[27.4,hy+2.6],[26.2,hy+7.4],[19.8,hy+7.4]],'bone',{lo:0,hi:3});
 if(!back){for(const ex of[20.4,25.6]){E(ex,hy+.6,1.8,2,'void',{lo:4,hi:4});Pt(ex,hy+.6,'eye',1);Pt(ex+(ex<23?.6:-.6),hy+.2,'eye',0)}
  Pt(23,hy+3,'void',3);Pt(22.4,hy+3.6,'void',4);Pt(23.6,hy+3.6,'void',4);Ln(20.4,hy+5.4,25.6,hy+5.4,'void',3);for(let x=20.6;x<26;x+=1.3)Ln(x,hy+4.8,x,hy+6.6,'void',4)}
 else{Ln(19,hy+3.4,27,hy+3.4,'bone',3)}
 if(robe)E(23,hy-1,8,8.4,'robe',{lo:0,hi:4,ymax:back?hy+7:hy-2.6}),Py([[14.6,hy-1.6],[17.4,hy-1.6],[17,hy+8],[15,hy+9]],'robe',{lo:1,hi:3}),Py([[28.6,hy-1.6],[31.4,hy-1.6],[31,hy+9],[29,hy+8]],'robe',{lo:2,hi:4});
 if(king){Py([[16.4,hy-4],[29.6,hy-4],[29.6,hy-2],[16.4,hy-2]],'gold',{lo:0,hi:3});for(const[x,h]of[[16.8,4.6],[20,3.4],[23,6],[26,3.4],[29.2,4.6]])Py([[x-1.4,hy-4],[x,hy-4-h],[x+1.4,hy-4]],'gold',{lo:0,hi:2});Pt(23,hy-3,'gem',1);Pt(19,hy-3,'gem',2);Pt(27,hy-3,'gem',2)}
 // weapon arm and weapon: sword (Bone King: bigger blade), staff for the bone mage, bare claws for the wraith
 if(robe)Py([[11.6,21+b],[16,21+b],[13.8,31+b],[9,31+b]],'robe',{lo:0,hi:3});else{bone(14.6,22+b,12,30+b);bone(12,30+b,10.6,35+b)}
 if(v==='bonemage')weapon.staff(F);else if(v==='wraith'){for(let i=0;i<3;i++)F.WL(9.6+i,36,8+i*1.4,40.4,'bone',1)}else weapon.sword(F,king?'gold':'blade');
 E(10.6,36+b,1.8,1.6,'bone',{lo:0,hi:3});
 s.outline();s.rim();return s}

/* ---------- zombie: hunched, arms reaching out, torn shirt, rotting skin, one dead eye ---------- */
function zombie(f=0,o={}){const back=!!o.back,G=gait(f,back),b=G.b+1,reach=Math.min(1.6,Math.max(0,o.ang||0))*2.4,F=frame(50,70,1,0,b),{s,E,Ln,Pt,Py}=F;
 F.legs(G,(lx,ax,fy,lo,i)=>{Py([[lx,41],[lx+5.6,41],[lx+5.2+ax,56+fy],[lx+.4+ax,56+fy]],'pants',{lo,hi:4});if(i)Py([[lx+.6+ax,52+fy],[lx+5+ax,52+fy],[lx+4.6+ax,56+fy],[lx+1+ax,56+fy]],'skin',{lo,hi:3});
  Py([[lx-.4+ax,56+fy],[lx+6+ax,56+fy],[lx+6.4+ax,60+fy],[lx-.8+ax,60+fy]],'skin',{lo:lo+1,hi:4})});
 // torso leans forward: shoulders shifted toward the reach side
 Py([[12,22+b],[32,23+b],[30,42],[15,42]],'shirt',{lo:0,hi:3});
 for(const[x,y,r]of[[19,28,2],[27,33,1.6],[17,37,1.4]])E(x,y+b*.5,r,r*.8,'skin',{lo:1,hi:4});
 for(const[x0,y0]of[[22,42],[26,42],[17,42]])Py([[x0,y0-.5],[x0+2.4,y0-.5],[x0+1,y0+3]],'shirt',{lo:2,hi:4});
 Ln(14.6,40,30.4,40,'rope',3);
 // far arm reaching
 Py([[30,23+b],[34,24+b],[22-reach,26+b],[22-reach,29+b]].map(([x,y])=>[x-6,y]),'shirt',{lo:2,hi:4});Py([[16-reach,26+b],[22-reach,26+b],[22-reach,29+b],[16-reach,29+b]].map(([x,y])=>[x-6,y]),'skin',{lo:2,hi:4});E(9-reach,27.4+b,2,1.8,'skin',{lo:2,hi:4});
 // head drooped to one side, slack jaw, stringy hair, one clouded eye
 const hy=14+b,hx=21.4;E(hx,hy,5.8,6,'skin',{lo:0,hi:3});Py([[hx-4.4,hy+2.4],[hx+4.4,hy+2.4],[hx+3.4,hy+8],[hx-3,hy+7.6]],'skin',{lo:1,hi:4});
 if(!back){Pt(hx-2.4,hy,'eye',0);Pt(hx-1.8,hy,'eye',2);E(hx+2.6,hy,1.4,1.2,'void',{lo:4,hi:4});Ln(hx-2.4,hy+5,hx+2.6,hy+5.4,'void',3);Ln(hx-2,hy+6.2,hx+2.2,hy+6.4,'void',4);Pt(hx-1,hy+5.6,'bone',0);Pt(hx+1.2,hy+5.8,'bone',1);E(hx+3.4,hy-3,1.4,1,'void',{lo:3,hi:3})}
 E(hx-1,hy-4.6,4.6,1.8,'hair',{lo:1,hi:4});for(const[x,l]of[[hx-5.4,4],[hx-4,2.4],[hx+3.6,3]])Ln(x,hy-4.4,x-.6,hy-4.4+l,'hair',3);
 // near arm reaching forward (strikes further when attacking)
 Py([[11,22+b],[16,22+b],[8-reach,26+b],[8-reach,29+b]],'shirt',{lo:0,hi:3});Py([[3-reach,26+b],[8-reach,26+b],[8-reach,29+b],[3-reach,29+b]],'skin',{lo:0,hi:3});E(1.6-reach,27.4+b,2,1.8,'skin',{lo:0,hi:3});for(let i=0;i<3;i++)Pt(-.6-reach,26.4+b+i,'skin',3);
 s.outline();s.rim();return s}

/* ---------- draugr: undead viking (spangenhelm, mail, round shield, axe); the Draugr Jarl: gilded helm, plate, cape, sword, heater shield ---------- */
function draugr(f=0,o={},jarl=false){const back=!!o.back,G=gait(f,back),b=G.b,F=frame(56,76,1.06,o.ang||0,b),{s,E,Ln,Pt,Py}=F;
 Py([[13,20+b],[33,20+b],[36,56],[23,58],[10,56]],'cloak',{lo:1,hi:4});
 F.legs(G,(lx,ax,fy,lo)=>{Py([[lx,40],[lx+5.6,40],[lx+5.2+ax,54+fy],[lx+.4+ax,54+fy]],jarl?'plate':'mail',{lo,hi:4});
  Py([[lx-.8+ax,53+fy],[lx+6.6+ax,53+fy],[lx+7+ax,60+fy],[lx-1.2+ax,60+fy]],jarl?'plate':'boot',{lo,hi:4});Ln(lx-1.2+ax,60+fy,lx+7+ax,60+fy,'boot',4);if(!jarl)for(let y=55;y<59;y+=2)Ln(lx-.6+ax,y+fy,lx+6.4+ax,y+fy+.6,'strap',3)});
 // torso: mail shirt (jarl: plate cuirass with gold trim), belt
 Py([[12,21+b],[34,21+b],[32,43],[14,43]],jarl?'plate':'mail',{lo:0,hi:3});
 if(!jarl)for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++)if(s.at(x,y)==='mail'&&y%2===0&&(x+(y>>1))%2)s.put(x,y,'mail',Math.min(4,s.s[y*s.w+x]+1));
 if(jarl){Ln(23,22+b,23,40,'plate',1);Ln(13,21.6+b,33,21.6+b,'gold',1);Ln(14,42,32,42,'gold',2);E(23,30+b,2.2,2.4,'gold',{lo:0,hi:3})}
 Py([[14,39],[32,39],[32,41.6],[14,41.6]],'strap',{lo:1,hi:4});E(23,40.3,1.8,1.4,jarl?'gold':'steel',{lo:0,hi:2});
 // beard over the chest (frosted white)
 if(!back)Py([[18.6,18+b],[27.4,18+b],[26.2,29+b],[23,33+b],[19.8,29+b]],'beard',{lo:0,hi:3}),Ln(21,21+b,21.6,30+b,'beard',3),Ln(25,21+b,24.4,30+b,'beard',3);
 // far arm with shield (round with boss / jarl: heater)
 const sw=0;Py([[31.5,22+b],[36,22+b],[37,31+b],[33.5,31+b]],jarl?'plate':'mail',{lo:1,hi:4});
 if(!back){if(jarl){Py([[31,25+b],[41,25+b],[40.4,35+b],[36,40+b],[31.6,35+b]],'shield',{lo:0,hi:3});Ln(31,25+b,41,25+b,'gold',1);Ln(36,26+b,36,39+b,'gold',2);Ln(32,30+b,40,30+b,'gold',2)}
  else{E(36,32+b,6,6,'shield',{lo:0,hi:4});E(36,32+b,6,6,'shield',{lo:0,hi:4});for(let i=0;i<4;i++)Ln(36,32+b,36+Math.cos(i*Math.PI/2+.4)*5.6,32+b+Math.sin(i*Math.PI/2+.4)*5.6,'shield',4);E(36,32+b,1.8,1.8,'steel',{lo:0,hi:2});
   for(let i=0;i<12;i++){const a=i*Math.PI/6;Pt(36+Math.cos(a)*6,32+b+Math.sin(a)*6,'steel',i%3?2:0)}}}
 else E(35,32+b,5.4,6,'shield',{lo:2,hi:4});
 // head: grey skin, glowing blue eyes; spangenhelm with nasal (jarl: gilded crest helm)
 const hy=12.8+b;E(23,hy,5.6,5.8,'skin',{lo:0,hi:3});
 if(!back){for(const ex of[20.6,25.4]){Pt(ex,hy+.6,'eye',0);Pt(ex+(ex<23?.6:-.6),hy+.6,'eye',2)}Ln(20.4,hy-.6,22,hy,'skin',4);Ln(25.6,hy-.6,24,hy,'skin',4);Py([[19,hy+3],[27,hy+3],[26,hy+7.6],[23,hy+9],[20,hy+7.6]],'beard',{lo:0,hi:3})}
 const hm=jarl?'gold':'steel';E(23,hy-1.6,6.6,5.8,hm,{lo:0,hi:3,ymax:hy-.8});Ln(16.6,hy-.8,29.4,hy-.8,hm,2);
 if(!back){Ln(23,hy-1,23,hy+3.4,hm,1);Ln(23.6,hy-1,23.6,hy+3.4,hm,3)}Ln(23,hy-7.2,23,hy-1,hm,jarl?0:1);
 if(jarl){Py([[21.6,hy-7],[24.4,hy-7],[25,hy-11],[23,hy-13],[21,hy-11]],'gold',{lo:0,hi:2});for(const sx of[-1,1])Py([[23+sx*5.4,hy-3],[23+sx*7.6,hy-8],[23+sx*6.6,hy-2]],'gold',{lo:0,hi:3});Pt(23,hy-4,'gem',1)}
 // near arm and weapon: bearded axe (jarl: broad sword)
 Py([[8,22+b],[13.5,22+b],[13,30+b],[8.4,30+b]],jarl?'plate':'mail',{lo:0,hi:3});Py([[8.4,30+b],[12.6,30+b],[12,35+b],[9,35+b]],'skin',{lo:0,hi:3});Py([[8.2,30+b],[12.8,30+b],[12.6,32+b],[8.4,32+b]],jarl?'gold':'strap',{lo:0,hi:3});
 if(jarl)weapon.sword(F,'ice');else weapon.axe(F);
 E(10.6,36+b,2.1,1.9,'skin',{lo:0,hi:3});
 s.outline();s.rim();return s}

/* ---------- frost troll: huge, hunched, long arms, small head with a big nose and tusks, icicle beard, moss, fur kilt, stone-studded club ---------- */
function troll(f=0,o={}){const back=!!o.back,G=gait(f,back),b=G.b*1.4,F=frame(66,84,1.28,o.ang||0,b),{s,E,Ln,Pt,Py}=F;
 F.legs(G,(lx,ax,fy,lo)=>{Py([[lx-1,42],[lx+6.6,42],[lx+6.6+ax,55+fy],[lx-1+ax,55+fy]],'skin',{lo,hi:4});
  Py([[lx-2+ax,54+fy],[lx+7.6+ax,54+fy],[lx+8+ax,60+fy],[lx-2.4+ax,60+fy]],'skin',{lo:lo+1,hi:4});for(const t of[0,2.4,4.8])Pt(lx-1.4+ax+t,60+fy,'nail',2)});
 // big body: hunched back, belly, kilt
 Py([[10,24+b],[16,17+b],[30,16+b],[36,23+b],[34,42],[12,42]],'skin',{lo:0,hi:3});E(23,34,9.4,7,'skin',{lo:0,hi:2});
 for(const[x,y]of[[15,20],[30,19],[19,17.6]])E(x,y+b,2.4,1.4,'moss',{lo:0,hi:3});
 Py([[11,39],[35,39],[36,48],[30,46],[26,49],[20,46],[16,49],[10,47]],'kilt',{lo:1,hi:4});for(let x=13;x<34;x+=3)Ln(x,40,x-.6,46,'kilt',4);Ln(11,39.4,35,39.4,'strap',3);
 // far arm, long and hanging to the knee
 const sw=G.arm;Py([[31,20+b],[37,21+b],[39+sw*.5,34+b],[34+sw*.5,34+b]],'skin',{lo:1,hi:4});Py([[34+sw*.5,34+b],[39+sw*.5,34+b],[39+sw,46+b],[35+sw,46+b]],'skin',{lo:1,hi:4});E(37.2+sw,47.4+b,2.8,2.4,'skin',{lo:1,hi:4});
 // small head low between the shoulders: heavy brow, long drooping nose, tusks, icicle beard
 const hy=15.4+b;E(23,hy,6.4,5.8,'skin',{lo:0,hi:3});Py([[17.6,hy+1.4],[28.4,hy+1.4],[27.4,hy+6.4],[18.6,hy+6.4]],'skin',{lo:1,hi:4});
 if(!back){Ln(18.4,hy-2,27.6,hy-2,'skin',4);Ln(18.8,hy-1.4,27.2,hy-1.4,'skin',3);for(const ex of[20.4,25.6]){Pt(ex,hy-.6,'eye',1);Pt(ex+(ex<23?.7:-.7),hy-.6,'eye',3)}
  Py([[21.8,hy-1.4],[24.2,hy-1.4],[25.4,hy+3.6],[24.6,hy+5],[21.4,hy+5],[20.6,hy+3.6]],'skin',{lo:0,hi:2});Pt(22,hy+4.4,'skin',5);Pt(24,hy+4.4,'skin',5);
  Ln(19,hy+5.8,27,hy+5.8,'skin',5);for(const tx of[19.4,26.6]){Pt(tx,hy+5.2,'tusk',0);Pt(tx,hy+4.2,'tusk',1);Pt(tx,hy+3.4,'tusk',2)}
  for(let i=0;i<4;i++)Py([[19.6+i*2,hy+6.6],[21.2+i*2,hy+6.6],[20.4+i*2,hy+8.6+(i%2)*1.2]],'ice',{lo:0,hi:2})}
 E(23,hy-4,3.6,1.6,'hair',{lo:1,hi:4});for(const sx of[-1,1])Py([[23+sx*4.4,hy-1],[23+sx*7.4,hy-2.6],[23+sx*4.6,hy+1.4]],'skin',{lo:1,hi:4});
 // near arm and club
 Py([[8,20+b],[14,20+b],[13,30+b],[7.6,30+b]],'skin',{lo:0,hi:3});Py([[7.6,30+b],[13,30+b],[12,35+b],[8.6,35+b]],'skin',{lo:0,hi:3});
 weapon.club(F);E(10.6,36+b,2.6,2.2,'skin',{lo:0,hi:3});
 s.outline();s.rim();return s}

/* ---------- cave bat: furry body, big ears, leathery wings (4-frame beat), red eyes, tiny fangs ---------- */
function bat(f=0){const s=new Spr(44,32,30),w=[-7,-2,5,-2][f&3],E=(x,y,rx,ry,m,o)=>s.ell(x,y,rx,ry,m,o);
 for(const sd of[-1,1]){const tip=[22+sd*20,12+w],mid=[22+sd*11,8+w*.6];
  s.poly([[22+sd*3,14],[mid[0],mid[1]],[tip[0],tip[1]],[22+sd*17,18+w*.4],[22+sd*13,16+w*.3],[22+sd*9,20+w*.2],[22+sd*5,19]],'wing',{lo:sd<0?0:1,hi:sd<0?3:4});
  s.line(22+sd*3,14,mid[0],mid[1],'bone',sd<0?2:3);s.line(mid[0],mid[1],tip[0],tip[1],'bone',sd<0?2:3);s.line(mid[0],mid[1],22+sd*13,16+w*.3,'bone',3)}
 E(22,17,4.6,5.4,'fur',{lo:0,hi:3});E(22,12,3.6,3.2,'fur',{lo:0,hi:3});
 for(const sd of[-1,1])s.poly([[22+sd*1,10],[22+sd*3.4,3.6],[22+sd*3.6,10]],'fur',{lo:0,hi:4}),s.put(22+sd*2.6,7.6,'wing',2);
 s.put(20.6,12,'eye',1);s.put(23.4,12,'eye',1);s.put(21.2,14.6,'tooth',0);s.put(22.8,14.6,'tooth',0);
 for(const sd of[-1,1])s.put(22+sd*1.6,22.6,'bone',3);
 s.outline();s.rim();return s}

const DPAL={
 skel:{bone:'#e8e0cc',void:'#1c1410',eye:['#fff0c0','#ff9050','#ff3818','#a01008','#400404','#200202'],blade:'#a8b0b8',hilt:'#6a5030',grip:'#3a2a1c',gold:'#e0b040',orb:'#a060e0',gem:'#c02040'},
 bonemage:{robe:'#4a2c66',trim:'#c9a030',orb:['#f8e8ff','#d0a0ff','#a060e0','#6a30a0','#30104a','#18082a'],haft:'#4a3424'},
 wraith:{robe:'#8ab8e0',trim:'#e8f4ff',orb:'#c8f0ff',eye:['#ffffff','#c8f4ff','#60d0ff','#2080c0','#104060','#082030']},
 boneking:{bone:'#ddd4ee',cape:'#5a2a7a',eye:['#fff0ff','#e0a0ff','#c060ff','#7a20b0','#3a0a5a','#1a0430'],blade:'#c8c0e0',gold:'#e9c46a'},
 zombie:{skin:'#7d8f6a',shirt:'#6b6458',pants:'#3a3530',rope:'#7a6440',hair:'#2a2a22',void:'#1a1410',bone:'#e0d8c0',eye:['#f4fff0','#c8e0b0','#88a070','#506040','#283020','#101808']},
 draugr:{skin:'#8a9aa0',beard:'#d0d8e0',mail:'#7a828c',boot:'#3a3a40',strap:'#4a3a2c',cloak:'#3a3f4a',shield:'#4a4038',steel:'#9aa2ac',haft:'#5a4430',axe:'#a8b0b8',
  eye:['#ffffff','#c8f4ff','#7fd0ff','#3080c0','#104060','#082030'],plate:'#7a8898',gold:'#c9a030',gem:'#40c8ff',ice:'#bfe6ff',hilt:'#c9a030',grip:'#2a3a6a'},
 troll:{skin:'#8aa8b0',moss:'#5a7a48',kilt:'#5a4a3a',strap:'#3a2a1c',hair:'#3a4a50',nail:'#d0c8b8',tusk:'#f0ead8',ice:'#e8f8ff',club:'#6a4a2e',stone:'#8a8a90',eye:['#fffac0','#ffd040','#c08020','#7a4a10','#301808','#180804']},
 bat:{fur:'#4a3a30',wing:'#3a2e28',bone:'#6a5a50',eye:'#ff4040',tooth:'#f4f0e0'}};
DPAL.jarl=Object.assign({},DPAL.draugr,{cloak:'#2a3a6a',shield:'#3a5a8a'});
for(const k of['bonemage','wraith','boneking'])DPAL[k]=Object.assign({},DPAL.skel,DPAL[k]);
const FN={skel:(f,o)=>skel(f,o),bonemage:(f,o)=>skel(f,o,'bonemage'),wraith:(f,o)=>skel(f,o,'wraith'),boneking:(f,o)=>skel(f,o,'boneking'),
 zombie,draugr:(f,o)=>draugr(f,o),jarl:(f,o)=>draugr(f,o,true),troll,bat};
PXS.dungeon=(kind,f=0,o={})=>FN[kind](f,o);
PXS.dungeonKinds=Object.keys(FN);
Object.assign(PXS.PAL,DPAL)})();
