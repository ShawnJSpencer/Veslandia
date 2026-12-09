/* Veslandia pixel characters (style C, game proportions).
   Every pixel stores a PART (skin, tunic, cloak...) and a SHADE (0 light .. 4 dark, 5 outline), not a colour.
   Colours come from a palette at draw time, so any part recolours instantly (dyes, armour tints, orc skin).
   Style C art for Veslandia, drawn in code: no image files. */
const PXS=(()=>{
const rgb=h=>{h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
const mixc=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
// 6-step ramp from one base colour: highlight, light, base, shade, deep, outline (hue-shifted: warm lights, cool darks)
const ramp=base=>{const c=rgb(base);return[mixc(c,[255,246,214],.45),mixc(c,[255,236,200],.2),c,mixc(c,[24,18,40],.32),mixc(c,[16,12,30],.56),mixc(c,[10,6,14],.78)]};
class Spr{
 constructor(w,h,ay){this.w=w;this.h=h;this.ay=ay??h-3;this.m=new Array(w*h).fill(null);this.s=new Int8Array(w*h)}
 put(x,y,m,s){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=this.w||y>=this.h)return;const i=y*this.w+x;this.m[i]=m;this.s[i]=s}
 at(x,y){return x<0||y<0||x>=this.w||y>=this.h?null:this.m[y*this.w+x]}
 rect(x0,y0,x1,y1,m,s){for(let y=Math.round(y0);y<=Math.round(y1);y++)for(let x=Math.round(x0);x<=Math.round(x1);x++)this.put(x,y,m,s)}
 line(x0,y0,x1,y1,m,s){const n=Math.max(1,Math.round(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)this.put(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,m,s)}
 // dome-shaded ellipse, light from top-left
 ell(cx,cy,rx,ry,m,o={}){const lo=o.lo??0,hi=o.hi??4,ym=o.ymax??1e9;for(let y=Math.floor(cy-ry)-1;y<=cy+ry+1;y++)for(let x=Math.floor(cx-rx)-1;x<=cx+rx+1;x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry,d=dx*dx+dy*dy;if(d>1||y>ym)continue;
  const dot=(dx*.6+dy*.75)*.95-Math.sqrt(Math.max(0,1-d))*.3;this.put(x,y,m,Math.max(lo,Math.min(hi,Math.round(2+dot*2.3))))}}
 // polygon shaded across its width (lit left) and slightly down its height
 poly(pts,m,o={}){const lo=o.lo??0,hi=o.hi??4,ys=pts.map(p=>p[1]),y0=Math.min(...ys),y1=Math.max(...ys);
  for(let y=Math.floor(y0);y<=y1;y++){const yc=y+.5,xs=[];for(let i=0;i<pts.length;i++){const[a,b]=[pts[i],pts[(i+1)%pts.length]];if((a[1]<=yc&&yc<b[1])||(b[1]<=yc&&yc<a[1]))xs.push(a[0]+(yc-a[1])*(b[0]-a[0])/(b[1]-a[1]))}xs.sort((p,q)=>p-q);
   for(let k=0;k+1<xs.length;k+=2)for(let x=Math.ceil(xs[k]-.5);x<=Math.floor(xs[k+1]-.5);x++){const t=(x+.5-xs[k])/Math.max(1e-6,xs[k+1]-xs[k]),v=(yc-y0)/Math.max(1,y1-y0);
    this.put(x,y,m,Math.max(lo,Math.min(hi,Math.round(2+(t-.5)*2.6+(v-.5)*.9))))}}}
 // selective outline: each edge pixel takes the darkest (outline) shade of the part it borders
 outline(){const add=[];for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++){if(this.at(x,y))continue;let best=null;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=this.at(x+dx,y+dy);if(n){best=n;if(dy<0)break}}if(best)add.push([x,y,best])}
  for(const[x,y,m]of add)this.put(x,y,m,5)}
 // rim light: right-hand edge pixels one shade lighter (moonlight)
 rim(){for(let y=0;y<this.h;y++)for(let x=this.w-2;x>=0;x--){const i=y*this.w+x;if(this.m[i]&&this.s[i]<5&&this.s[i+1]===5&&!this.at(x+2,y)){this.s[i]=Math.max(0,this.s[i]-1)}}}
 // paint with a palette {part: base hex | full ramp}; cheap, so every dye/tint is just another call
 toCanvas(pal,scale=1){const c=document.createElement('canvas');c.width=this.w*scale;c.height=this.h*scale;const g=c.getContext('2d'),id=g.createImageData(this.w,this.h),R={};
  for(let i=0;i<this.m.length;i++){const m=this.m[i];if(!m)continue;const r=R[m]||(R[m]=Array.isArray(pal[m])?pal[m].map(rgb):ramp(pal[m]||'#ff00ff'));const col=r[this.s[i]];id.data.set([col[0],col[1],col[2],255],i*4)}
  c.ay=this.ay*scale;if(scale===1){g.putImageData(id,0,0);return c}const t=document.createElement('canvas');t.width=this.w;t.height=this.h;t.getContext('2d').putImageData(id,0,0);g.imageSmoothingEnabled=false;g.drawImage(t,0,0,c.width,c.height);return c}
}
// walk cycle. f=0 standing, f=1..8 one full stride (contact, down, passing, up, contact, down, passing, up).
// Per leg: ax/ay = foot offset (forward = down-right, toward the viewer; reversed for back views), lift = foot raised while it swings through.
// b = body bob (+1 down after contact, -1 up after passing), arm = swing of the free arm (opposite the near leg).
const gait=(f,back)=>{if(!f)return{b:0,arm:0,L:[{ax:0,ay:0,lift:0},{ax:0,ay:0,lift:0}]};const p0=(f-1)/8*2*Math.PI,dir=back?-1:1;
 const L=[0,1].map(i=>{const p=p0+i*Math.PI,fw=Math.cos(p);return{ax:fw*1.1*dir,ay:fw*3.2*dir,lift:Math.max(0,-Math.sin(p))*3}});
 return{b:[0,1,0,-1,0,1,0,-1][f-1],arm:Math.cos(p0)*dir,L}};
const rnd=seed=>()=>((seed=(seed*16807)%2147483647)/2147483647);

/* ---------- orcs: hulking green body, tusks, topknot, crude cleaver-axe; the captain adds chain, coif, buckler, war sash ---------- */
function orc(f=0,cap=false,o={}){const k=cap?1.15:1,back=!!o.back,W=cap?54:48,H=cap?79:69,oy=H-6,s=new Spr(W,H,oy),ox=W/2,G=gait(f,back),b=G.b,ang=o.ang||0;
 const T=(x,y)=>[ox+(x-23)*k,oy+(y-61)*k],P=pts=>pts.map(([x,y])=>T(x,y));
 const RW=(x,y)=>{if(!ang)return[x,y];const cx=10.6,cy=36+b,c=Math.cos(ang),sn=Math.sin(ang);return[cx+(x-cx)*c-(y-cy)*sn,cy+(x-cx)*sn+(y-cy)*c]},PW=pts=>P(pts.map(([x,y])=>RW(x,y)));
 const E=(x,y,rx,ry,m,o)=>{const[a,c]=T(x,y);s.ell(a,c,rx*k,ry*k,m,o&&o.ymax!=null?{...o,ymax:T(0,o.ymax)[1]}:o)},Ln=(x0,y0,x1,y1,m,sh)=>{const[a,c]=T(x0,y0),[d,e]=T(x1,y1);s.line(a,c,d,e,m,sh)},Pt=(x,y,m,sh)=>{const[a,c]=T(x,y);s.put(a,c,m,sh)};
 if(cap)s.poly(P([[14,21+b],[32,21+b],[35,52],[11,52]]),'sash',{lo:1,hi:4});
 for(const i of[0,1].sort((p,q)=>G.L[p].ay-G.L[q].ay)){const lx=[15.6,25.2][i],{ax,ay,lift}=G.L[i],fy=ay-lift,lo=fy<-.5?2:1,K=y=>(y-40)/14;
  s.poly(P([[lx,40],[lx+5.6,40],[lx+5.1+ax,54+fy],[lx+.5+ax,54+fy]]),'pants',{lo,hi:4});
  for(let y=46;y<53;y+=3)Ln(lx+.5+ax*K(y),y+fy*K(y),lx+5.5+ax*K(y),y+1+fy*K(y),'strap',3);
  s.poly(P([[lx-.8+ax,54+fy],[lx+6.6+ax,54+fy],[lx+7+ax,60+fy],[lx-1.2+ax,60+fy]]),'boot',{lo,hi:3});Ln(lx-1.2+ax,60+fy,lx+7+ax,60+fy,'boot',4)}
 // massive torso: bare chest under an open vest (captain: chain shirt)
 s.poly(P([[11.5,21+b],[34.5,21+b],[31,41],[15,41]]),'skin',{lo:0,hi:3});
 if(back){s.poly(P([[12.5,21+b],[33.5,21+b],[31,41],[15,41]]),cap?'mail':'vest',{lo:0,hi:3});if(cap)for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(s.at(x,y)==='mail'&&y%2===0&&(x+(y>>1))%2)s.put(x,y,'mail',Math.min(4,s.s[y*W+x]+1));Ln(23,22+b,23,40,cap?'mail':'vest',4);if(cap)Ln(13,21+b,33,42,'sash',2)}
 else{Ln(18,25+b,22.4,27+b,'skin',4);Ln(28,25+b,23.6,27+b,'skin',4);Ln(23,28+b,23,36,'skin',3);for(const y of[31,34])Ln(20.5,y,25.5,y,'skin',3);
 if(cap){s.poly(P([[12.5,21+b],[33.5,21+b],[31,42],[15,42]]),'mail',{lo:0,hi:3});for(let y=Math.round(T(0,22+b)[1]);y<T(0,42)[1];y++)for(let x=0;x<W;x++)if(s.at(x,y)==='mail'&&y%2===0&&(x+(y>>1))%2)s.put(x,y,'mail',Math.min(4,s.s[y*W+x]+1));
  Ln(13,21+b,33,42,'sash',2);Ln(14,21+b,33.5,41,'sash',3);E(31,23+b,4,3,'strap',{lo:0,hi:3});for(const x of[29,31,33])Pt(x,20.5+b,'bone',1)}
 else{s.poly(P([[12.5,21+b],[19,21+b],[19.5,41],[15,41]]),'vest',{lo:0,hi:3});s.poly(P([[27,21+b],[33.5,21+b],[31,41],[26.5,41]]),'vest',{lo:1,hi:4});for(let y=24;y<40;y+=3){Pt(18.4,y+(y<30?b:0),'bone',2);Pt(27.6,y+(y<30?b:0),'bone',2)}}
 }
 if(!back){s.rect(...T(15,39),...T(31,41),'strap',3);E(23,40,2.4,1.8,'bone',{lo:0,hi:2});Pt(22.2,39.8,'strap',4);Pt(23.8,39.8,'strap',4);
 }else s.rect(...T(15,39),...T(31,41),'strap',3);
 s.poly(P([[19.5,42],[26.5,42],[26,49],[20,49]]),'loin',{lo:1,hi:3});
 if(!back)for(let i=0;i<7;i++){const a=Math.PI*(.15+.7*i/6);Pt(23+Math.cos(a)*6,19+b+Math.sin(a)*3.6,'bone',i%2?0:2)}
 // far arm hanging (captain: buckler)
 const sx=cap?0:G.arm*1,sy=cap?0:G.arm*1.8;s.poly(P([[31.5,22+b],[36,22+b],[37+sx*.5,31+b+sy*.5],[33.5+sx*.5,31+b+sy*.5]]),'skin',{lo:1,hi:4});s.poly(P([[33.4+sx*.5,31+b+sy*.5],[37+sx*.5,31+b+sy*.5],[36.6+sx,37+b+sy],[33.8+sx,37+b+sy]]),'skin',{lo:1,hi:4});s.rect(...T(33.4+sx*.6,32+b+sy*.6),...T(37+sx*.6,34+b+sy*.6),'strap',3);E(35.3+sx,38.4+b+sy,2.2,2,'skin',{lo:1,hi:3});
 if(cap){E(36.5,33+b,5.6,5.6,'steel',{lo:1,hi:4});E(36.5,33+b,4.4,4.4,'shield',{lo:0,hi:4});E(36.5,33+b,1.8,1.8,'steel',{lo:0,hi:2});for(let i=0;i<8;i++){const a=i*Math.PI/4;Pt(36.5+Math.cos(a)*5,33+b+Math.sin(a)*5,'steel',0)}}
 // weapon arm raising a crude notched cleaver-axe (captain: two bits)
 s.poly(P([[8,22+b],[13.5,22+b],[13,30+b],[8.4,30+b]]),'skin',{lo:0,hi:3});s.poly(P([[8.4,30+b],[12.6,30+b],[12,35+b],[9,35+b]]),'skin',{lo:0,hi:3});s.rect(...T(8.6,31+b),...T(12.6,33+b),'strap',3);
 {const[a1,c1]=RW(11,36+b),[a2,c2]=RW(6,4+b),[a3,c3]=RW(11.6,36+b),[a4,c4]=RW(6.6,4+b);Ln(a1,c1,a2,c2,'haft',3);Ln(a3,c3,a4,c4,'haft',2)}
 const ah=(sgn)=>{const pts=sgn>0?[[6.5,5],[13,3],[15.5,8],[13,13],[7.5,11]]:[[6.5,5],[1,4],[-.5,8],[1.5,11.5],[6,10.5]];s.poly(PW(pts.map(([x,y])=>[x,y+b])),'axe',{lo:0,hi:3});
  const ed=(sgn>0?[[13,3],[15.5,8],[13,13]]:[[1,4],[-.5,8],[1.5,11.5]]).map(([x,y])=>RW(x,y+b));for(let i=0;i<2;i++)Ln(ed[i][0],ed[i][1],ed[i+1][0],ed[i+1][1],'axe',0);const n1=RW(sgn>0?14.6:.2,6.6+b),n2=RW(sgn>0?14.4:.4,10.4+b);Pt(n1[0],n1[1],'axe',4);Pt(n2[0],n2[1],'axe',4)};
 ah(1);if(cap)ah(-1);{const[a1,c1]=RW(6,4+b),[a2,c2]=RW(6.6,2.6+b);Ln(a1,c1,a2,c2,'axe',1)}
 E(10.6,36+b,2.4,2.1,'skin',{lo:0,hi:3});
 // head: low and forward, heavy brow, small fierce eyes, underbite with tusks, pointed ears, topknot (captain: chain coif)
 s.rect(...T(20,17+b),...T(26,20+b),'skin',3);
 const hy=13.4+b;E(23,hy,5.7,5.1,'skin',{lo:0,hi:3});
 s.poly(P([[17.6,hy+.6],[28.4,hy+.6],[27.4,hy+5.4],[23,hy+6.8],[18.6,hy+5.4]]),'skin',{lo:1,hi:4});
 for(const[ex,d]of[[17.5,-1],[28.5,1]])s.poly(P([[ex,hy-1.4],[ex+d*3.6,hy-4],[ex,hy+1.4]]),'skin',{lo:d<0?0:2,hi:d<0?2:4});
 if(!back){Ln(19,hy-1.4,27,hy-1.4,'skin',4);for(const ex of[20.6,25.4]){Pt(ex,hy-.2,'eye',1);Pt(ex+(ex<23?.8:-.8),hy-.2,'eye',3)}
 Pt(22.4,hy+1.4,'skin',4);Pt(23.6,hy+1.4,'skin',4);Ln(19.6,hy+3.6,26.4,hy+3.6,'skin',5);
 for(const tx of[20.2,25.8]){Pt(tx,hy+3,'bone',0);Pt(tx,hy+2,'bone',1)}
 Ln(19.4,hy-.2,21.8,hy+2,'paint',2);Ln(26.6,hy-.2,24.2,hy+2,'paint',2)}
 else{Ln(19,hy+4,27,hy+4,'skin',4)}
 if(cap){E(23,hy-1.2,7,7.4,'mail',{lo:0,hi:4,ymax:back?hy+5:hy-1.2});s.poly(P([[16,hy-1.2],[18.4,hy-1.2],[18.2,hy+5],[16.6,hy+7]]),'mail',{lo:1,hi:3});s.poly(P([[27.6,hy-1.2],[30,hy-1.2],[29.4,hy+7],[27.8,hy+5]]),'mail',{lo:2,hi:4});
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(s.at(x,y)==='mail'&&y<T(0,hy+8)[1]&&y%2===0&&(x+(y>>1))%2)s.put(x,y,'mail',Math.min(4,s.s[y*W+x]+1));Ln(16.2,hy-1.2,29.8,hy-1.2,'steel',2);
  for(const sx of[-1,1])s.poly(P([[23+sx*1.2,hy-7.6],[23+sx*3.6,hy-12],[23+sx*3,hy-7]]),'bone',{lo:0,hi:2})}
 else{s.poly(P([[20.6,hy-3.6],[25.4,hy-3.6],[24.6,hy-7.6],[23,hy-9.6],[21.4,hy-7.6]]),'hair',{lo:0,hi:3});Ln(21.4,hy-6.2,24.6,hy-6.2,'bone',1);if(back)s.poly(P([[19,hy-4],[27,hy-4],[26,hy-1],[20,hy-1]]),'hair',{lo:1,hi:4})}
 s.outline();s.rim();return s}

const PAL={
 orc:{skin:'#7d8f5a',hair:'#22201c',eye:['#fff6a0','#f4d040','#c08020','#c8301e','#601008','#200404'],bone:'#e8dcc0',paint:'#a8302a',vest:'#6a4426',strap:'#4a301c',loin:'#7a2a22',pants:'#4a3a2a',boot:'#3a2a1c',haft:'#6a4426',axe:'#8a8e96',steel:'#9aa2ac',mail:'#868e98',sash:'#9a2a22',shield:'#5a3a24'}};
PAL.orccap=Object.assign({},PAL.orc,{skin:'#6a7c4c'});
return{Spr,ramp,rnd,gait,orc,PAL}})();
