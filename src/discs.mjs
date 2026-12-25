// One disc per project. Every drawing is a function of t (0..1): what the project does, once around.
import fs from 'node:fs'; import * as L from './lib.mjs'; import { ellipse } from './disc.mjs'
const {P,TAU,g,el,line,circ,rrect,ring,polar,smooth,poly,limb,seg,lerp,clamp,pt,r1,text}=L
const VO=JSON.parse(fs.readFileSync(new URL('./voice16.json',import.meta.url))).v
const sm=t=>t*t*(3-2*t), S=(t,a,b)=>sm(seg(t,a,b)), mod=(a,b)=>((a%b)+b)%b, D=Math.PI/180
const rnd=(i,s=1)=>{const x=Math.sin(i*127.1+s*311.7)*43758.5453;return x-Math.floor(x)}
const band=(a,b,f)=>`<path fill-rule="evenodd" d="${ellipse(0,0,b,b)}${ellipse(0,0,a,a)}" fill="${f}"/>`
const poly2=(ps)=>'M'+ps.map(pt).join('L')
const wave=(R,f,n=360)=>smooth(Array.from({length:n},(_,k)=>{const a=k*360/n;return polar(R+f(a),a)}),true)
export const R=300
const plate=(bg,edge,N,slit)=>circ(0,0,R,bg)+circ(0,0,R-3,'none',`stroke="${edge}" stroke-width="6"`)+ring(N,R-6,()=>rrect(-3,0,6,12,3,slit||edge))
const inplace=(N,R0,draw)=>ring(N,R0,(i)=>draw(mod(-i/N,1),i))
// 'on the move' : n drawings, N steps -> they travel around the disc
const travel=(n,N,R0,draw,m=1)=>ring(n,R0,(i)=>draw(mod(-i*m/n,1),i))
const hub=(a,b)=>circ(0,0,15,a,`stroke="${b}" stroke-width="4"`)+circ(0,0,4.5,b)
const D_={}

// J.A.R.V.I.S: a sentence is spoken, the core answers
D_['jarvis-ai-assistant']={N:16,fps:10,hub:[P.paper,P.ink],draw(){ const N=16; let s=plate(P.ink,P.sky,N)
  s+=ring(N,216,(i)=>{const v=VO[mod(-i,N)];let o='';for(let b=0;b<3;b++){const a=(b-1)*7.5,h=10+v*104*(b===1?1:.72);const x=Math.sin(a*D)*216,y=216-Math.cos(a*D)*216;o+=`<rect x="-8" y="${r1(-h/2)}" width="16" height="${r1(h)}" rx="8" fill="${b===1?P.paper:P.sky}" transform="translate(${r1(x)} ${r1(y)}) rotate(${a})"/>`}return o})
  s+=band(118,136,P.haldi)
  s+=inplace(N,104,(t,i)=>{const v=VO[mod(-i,N)];return el(poly([[-13,12],[13,12],[7,-6-v*6],[-7,-6-v*6]]),P.sindoor)})
  s+=circ(0,0,74,P.sky); s+=ring(N,46,(i)=>circ(0,0,3+VO[mod(-i,N)]*7,P.ink)); return s }}

// PC-Automation: a hand presses a key, the lamp goes on
const keyHand=t=>{ const d=t<.3?sm(t/.3):t<.55?1:1-sm(seg(t,.55,.9)); const on=d>.95||(t>.3&&t<.78); const y=-64+d*24, k=Math.max(0,d-.62)/.38*13
  let o=rrect(-40,-16,80,20,7,P.ink)+rrect(-33,-34+k,66,24,8,'#CBBE9F')+rrect(-33,-39+k,66,23,8,P.paper)
  if(on) for(const a of [-62,-38,38,62]) o+=line(`M${pt([Math.sin(a*D)*44,-30-Math.cos(a*D)*20])}L${pt([Math.sin(a*D)*62,-30-Math.cos(a*D)*38])}`,P.haldi,6)
  o+=g(`translate(0 ${r1(y)})`, rrect(-22,-88,44,22,7,P.ink)+rrect(-26,-70,52,38,15,P.paper)+el(limb([-13,-42],10.5,[-13,18],9),P.paper)+el(limb([4,-40],9.5,[5,-24],9),P.paper)+el(limb([19,-42],9,[19,-28],8.5),P.paper)+el(limb([-24,-52],9.5,[-36,-34],8.5),P.paper)+line('M-4.5 -38v10M12 -38v8',P.sindoor,3)); return o }
D_['PC-Automation']={N:12,fps:9,hub:[P.paper,P.ink],draw(){let s=plate(P.sindoor,P.ink,12);s+=circ(0,0,158,'#A81E10');s+=inplace(12,146,keyHand);s+=circ(0,0,122,P.ink);s+=ring(12,80,(i)=>{const t=mod(-i/12,1);const on=t>.3&&t<.78;return circ(0,0,on?17:9,on?P.haldi:'#5A4A3C')});return s}}

// MacBook: the lid opens and closes while the machine turns
const mac=t=>{ const o=.5-.5*Math.cos(t*TAU), lid=(4+o*104)*D, yaw=(-26+Math.sin(t*TAU)*10)*D, el_=.42; const W=50,H=68; const P3=([x,y,z])=>{const X=x*Math.cos(yaw)-z*Math.sin(yaw),Z=x*Math.sin(yaw)+z*Math.cos(yaw);const k=1/(1-Z*.0016);return[X*k,(-y*Math.cos(el_)+Z*Math.sin(el_))*k-20]}
  const b=[[-W,0,-H/2],[W,0,-H/2],[W,0,H/2],[-W,0,H/2]], L3=(u,v,d=0)=>[u,Math.sin(lid)*v+d*Math.cos(lid),-H/2+Math.cos(lid)*v-d*Math.sin(lid)]
  let s=el(ellipse(0,-6,58,12),'#5B0A34','opacity=".55"'); s+=el(poly(b.map(p=>P3([p[0],-4,p[2]]))),'#8F8778')+el(poly(b.map(P3)),'#E9E1D0')+el(poly([[-W+7,0,-H/2+9],[W-7,0,-H/2+9],[W-7,0,3],[-W+7,0,3]].map(P3)),P.ink)+el(poly([[-15,0,9],[15,0,9],[15,0,H/2-5],[-15,0,H/2-5]].map(P3)),'#CFC5B0')
  const q=[[-W,0],[W,0],[W,H],[-W,H]].map(p=>P3(L3(...p))); const front=(q[1][0]-q[0][0])*(q[2][1]-q[1][1])-(q[1][1]-q[0][1])*(q[2][0]-q[1][0])<0
  s+=el(poly(q),front?P.ink:'#D8CFBC'); if(front){const c=[[-W+4,5],[W-4,5],[W-4,H-4],[-W+4,H-4]].map(p=>P3(L3(...p)));s+=el(poly(c),P.sky);const m=[[-W+4,5],[W-4,5],[W-4,22],[12,34],[-8,20],[-26,38],[-W+4,24]].map(p=>P3(L3(...p)));s+=el(poly(m),P.jamun);const u=P3(L3(24,50));s+=circ(u[0],u[1],7,P.haldi)} else {const u=P3(L3(0,H/2));s+=circ(u[0],u[1],5,'#A89C84')} return s}
D_['macbook-pro-threejs']={N:12,fps:8,hub:[P.paper,P.ink],draw(){let s=plate(P.rani,P.ink,12);s+=circ(0,0,170,P.ink);s+=inplace(12,184,t=>g('translate(0 6) scale(.8)',mac(t)));for(let i=0;i<12;i++){const t=mod(-i/12,1);s+=g(`rotate(${i*30})`,g(`translate(0 -112) rotate(${r1(t*90)})`,rrect(-13,-13,26,26,4,P.haldi))+circ(0,-66+8*Math.sin(t*TAU),6,P.sky))}return s}}

// Robot arm: takes a ball from the left, hands it to the next arm on the right
const arm=(t)=>{ const Lp=[-52,-40],Rp=[52,-40]; const u=S(t,.06,.5),back=S(t,.6,.98); const T=t<.55?[lerp(Lp[0],Rp[0],u),lerp(Lp[1],Rp[1],u)-Math.sin(u*Math.PI)*50]:[lerp(Rp[0],Lp[0],back),lerp(Rp[1],Lp[1],back)-Math.sin(back*Math.PI)*62]
  const B=[0,-26],a=50,b=46; let dx=T[0]-B[0],dy=T[1]-8-B[1]; const d=Math.min(Math.hypot(dx,dy),a+b-1), th=Math.atan2(dy,dx), k=Math.acos(clamp((a*a+d*d-b*b)/(2*a*d),-1,1)); const s=dx<0?1:-1; const f=Math.sin(clamp(dx/30,-1,1)*Math.PI/2); const e1=[B[0]+a*Math.cos(th+k),B[1]+a*Math.sin(th+k)],e2=[B[0]+a*Math.cos(th-k),B[1]+a*Math.sin(th-k)]; const E=e1[1]<e2[1]?e1:e2; const W=[B[0]+d*Math.cos(th),B[1]+d*Math.sin(th)]
  const hold=t<.55; let o=rrect(-30,-9,60,12,5,P.ink)+rrect(-17,-24,34,18,6,'#3A2E22')
  o+=hold?circ(W[0],W[1]+15,11.5,P.haldi):''; if(!hold) o+=circ(Rp[0],Rp[1]+7,11.5,P.haldi)
  o+=el(limb(B,11,E,8.5),P.sindoor)+el(limb(E,8.5,W,6.5),'#FF6A52')+circ(B[0],B[1],7,P.paper)+circ(E[0],E[1],5.5,P.paper)
  const w=hold?9.5:14; o+=line(`M${pt([W[0]-w,W[1]+17])}L${pt([W[0]-w,W[1]+4])}L${pt([W[0]+w,W[1]+4])}L${pt([W[0]+w,W[1]+17])}`,P.ink,5.5)+circ(W[0],W[1],5.5,P.ink); return o }
D_['Iron-Man-Robot-Hand']={N:12,fps:8,hub:[P.paper,P.ink],draw(){let s=plate(P.peacock,P.ink,12,P.haldi);s+=circ(0,0,190,'#004C55');s+=inplace(12,190,t=>g('scale(.94)',arm(t)));s+=circ(0,0,150,P.haldi);
  const gear=(r,n,h)=>{const p=[];for(let k=0;k<n*4;k++){const a=(k+.5)*360/(n*4);p.push(polar(k%4<2?r+h:r,a))}return poly(p)};s+=el(gear(116,24,14),P.ink)+circ(0,0,92,P.haldi);s+=ring(12,62,(i)=>{const t=mod(-i/12,1);return circ(0,-10+20*t,8,P.sindoor)});return s}}

// Blink scroll: the eye closes, the phone moves on
const eye=t=>{ const c=t<.32?0:t<.46?sm(seg(t,.32,.46)):t<.54?1:1-sm(seg(t,.54,.7)); const w=56,h=30*(1-c); const up=[[-w,0],[-w*.45,-h*.95],[w*.15,-h*1.08],[w,0]], lo=[[w,0],[w*.3,h*.72+c*7],[-w*.4,h*.66+c*7],[-w,0]]; const id='e'+Math.round(t*1000); const shape=smooth([[-w,0],[-w*.5,-h*.92],[0,-h*1.1],[w*.5,-h*.92],[w,0],[w*.5,h*.62+c*8],[0,h*.8+c*10],[-w*.5,h*.62+c*8]],true,.15)
  let o=''; if(c<.97){o+=`<clipPath id="${id}"><path d="${shape}"/></clipPath>`+el(shape,P.paper)+`<g clip-path="url(#${id})">${circ(4,-3,23,P.leaf)+circ(4,-3,11.5,P.ink)+circ(11,-10,5,P.paper)}</g>`} o+=line(`M${pt([-w,0])}C${pt([-w*.5,-h*1.25+c*13])} ${pt([w*.5,-h*1.25+c*13])} ${pt([w,0])}`,P.ink,7); for(const k of [-.62,-.2,.24,.66]) {const x=k*w, y0=lerp(-h*.98*(1-k*k*.8),c*9*(1-k*k),c); o+=line(`M${pt([x,y0])}L${pt([x*1.18,y0+lerp(-15,14,c)])}`,P.ink,5.5)} return o}
const phone=(t,i)=>{const u=S(t,.5,.85); const id='p'+Math.round(t*1000); const cols=[P.rani,P.sky,P.haldi,P.sindoor]; let o=rrect(-27,-74,54,94,10,P.ink)+`<clipPath id="${id}"><rect x="-22" y="-69" width="44" height="84" rx="6"/></clipPath><g clip-path="url(#${id})">`; for(let k=0;k<2;k++){const y=-69+(k-u)*88; o+=rrect(-22,y,44,84,5,k?P.sky:P.rani)+(k?el(poly([[-9,y+28],[-9,y+54],[14,y+41]]),P.paper):circ(0,y+41,13,P.haldi))} return o+'</g>'}
D_['blink-scroll-extension']={N:12,fps:9,hub:[P.paper,P.ink],draw(){let s=plate(P.haldi,P.ink,12);s+=inplace(12,238,t=>g('scale(.94)',eye(t)));s+=circ(0,0,186,P.ink);s+=inplace(12,118,t=>g('scale(.72)',phone(t)));s+=circ(0,0,76,P.haldi);s+=ring(12,50,(i)=>circ(0,0,4+5*(1-Math.abs(mod(-i/12,1)*2-1)),P.sindoor));return s}}

// Enhance speech: outside the noisy recording, inside the same words, clean
D_['enhance-speech']={N:12,fps:10,hub:[P.paper,P.ink],draw(){const N=12;let s=plate(P.jamun,P.ink,N,P.haldi);
  const word=(a)=>.25+.75*Math.pow(Math.abs(Math.sin(a*2*D+.5)),.7);
  for(let k=0;k<144;k++){const a=k*2.5,e=word(a);const n=e*26+6+rnd(k,1)*24,m=e*26+6+rnd(k,2)*24;s+=line(`M${pt(polar(228-m,a))}L${pt(polar(228+n,a))}`,rnd(k,7)>.72?P.sindoor:P.haldi,5.2)}
  s+=circ(0,0,168,P.ink);
  for(let k=0;k<144;k++){const a=k*2.5,q=(a%30)/30,i=Math.floor(a/30);const t=mod(-i/N,1);const e=(.35+.65*word(t*180))*(.35+.65*Math.sin(q*Math.PI));s+=line(`M${pt(polar(120-e*34,a))}L${pt(polar(120+e*34,a))}`,P.paper,3.4)}
  s+=circ(0,0,72,P.haldi)+ring(N,44,(i)=>{const t=mod(-i/N,1);return circ(0,0,3+8*word(t*180),P.ink)});return s}}

// Telegram MCP: the letter waits at the gate until you say yes
const plane=(k,c1=P.paper,c2='#D9CDB0')=>el(poly([[-30*k,-19*k],[32*k,0],[-30*k,19*k],[-18*k,0]]),c1)+el(poly([[-30*k,-19*k],[32*k,0],[-18*k,0]]),c2)
const gate=t=>{const open=S(t,.3,.44)*(1-S(t,.86,1)),fly=seg(t,.44,.86);const px=lerp(-28,58,fly*fly),py=-26-Math.sin(fly*Math.PI*.55)*62,a=lerp(0,-34,fly);const yes=t>.22&&t<.7;
  let o=rrect(4,-62,12,66,5,P.ink)+`<g transform="translate(10 -54) rotate(${r1(-open*80)})">${rrect(-48,-6,48,12,6,P.paper)}${rrect(-38,-6,12,12,0,P.sindoor)+rrect(-16,-6,10,12,0,P.sindoor)}</g>`+circ(10,-54,8,P.ink)
  o+=g('translate(10 -92)',circ(0,0,yes?22:17,yes?P.leaf:P.ink)+line('M-9 .5l6.5 7l12 -13',yes?P.paper:'#7A6A58',6.5));if(t<.86)o+=g(`translate(${r1(px)} ${r1(py)}) rotate(${r1(a)})`,plane(.95,P.paper,'#FFD35A'));return o}
D_['telegram-mcp']={N:12,fps:8,hub:[P.paper,P.ink],draw(){let s=plate(P.sky,P.ink,12);s+=circ(0,0,170,P.ink);s+=inplace(12,168,t=>gate(t));s+=travel(13,12,116,(t)=>g(`translate(0 ${r1(-9*Math.sin(t*TAU))}) scale(.72)`,plane(1,P.haldi,'#C98A00')));s+=circ(0,0,80,P.sindoor);s+=ring(12,50,(i)=>circ(0,0,mod(-i/12,1)>.22&&mod(-i/12,1)<.7?8:5,P.paper));return s}}

// VideoGenPro: the same ball, the same keyframes, every single time
D_['videogenpro']={N:12,fps:12,hub:[P.paper,P.ink],draw(){const N=12;let s=plate(P.leaf,P.ink,N);const Rg=178;s+=circ(0,0,Rg,P.ink);
  s+=ring(N,Rg,()=>g('translate(0 24)',el(poly([[0,-13],[13,0],[0,13],[-13,0]]),P.haldi)));
  s+=ring(N,Rg,(i)=>{const t=mod(-i/N,1),h=4*t*(1-t),v=Math.abs(1-2*t),land=t<.04||t>.96;const sx=land?1.34:1-.14*v,sy=land?.66:1+.2*v;const a=(t-.5)*30,y=-21*sy-h*62,tilt=land?0:(t-.5)*70;return g(`rotate(${r1(a)} 0 ${Rg})`,el(ellipse(0,-1,20*(1-h*.55),4),'#06522B')+g(`translate(0 ${r1(y)}) rotate(${r1(tilt)}) scale(${r1(sx*100)/100} ${r1(sy*100)/100})`,circ(0,0,21,P.sindoor)+circ(-7,-8,5,'#FF9A86')))});
  s+=ring(48,118,(i)=>{const q=(i%4);return rrect(-5,-14,10,28,3,q<2?P.leaf:'#0A5E35')});s+=circ(0,0,92,P.haldi);s+=ring(N,58,(i)=>{const t=mod(-i/N,1);const k=8+t*7;return el(poly([[0,-k],[k,0],[0,k],[-k,0]]),t>.9?P.sindoor:P.ink)});return s}}

// Google Photos downloader: pictures fall into the album
const photo=(x,y,a,c)=>g(`translate(${r1(x)} ${r1(y)}) rotate(${r1(a)})`,rrect(-21,-18,42,36,4,P.paper)+rrect(-17,-14,34,26,2,c)+circ(8,-6,4.5,P.haldi)+el(poly([[-17,12],[-6,-3],[3,7],[8,2],[17,12]]),P.ink));
const album=t=>{let o='';const c=[P.sky,P.rani,P.leaf];for(let k=0;k<2;k++){const u=mod(t+k*.5,1);const y=lerp(-118,-14,u*u*.85+u*.15);o+=photo((k?8:-8)*(1-u),y,(k?-1:1)*lerp(22,0,u),c[k])} return rrect(-37,-34,74,36,6,'#8A1409')+o+el(`M-40 -22h80l-6 26h-68z`,P.sindoor)+rrect(-14,-14,28,6,3,P.paper)}
D_['google-photos-downloader']={N:12,fps:9,hub:[P.paper,P.ink],draw(){let s=plate('#FFD35A',P.ink,12);s+=circ(0,0,166,P.ink);s+=inplace(12,160,t=>g('scale(.9)',album(t)));s+=ring(12,112,(i)=>{const t=mod(-i/12,1);return line('M0 -14V10M-9 2L0 11L9 2',t<.5?P.haldi:P.paper,6)});s+=circ(0,0,74,P.sindoor);s+=ring(12,46,()=>circ(0,0,5,P.haldi));return s}}

// GitHub Agent: you ask, the answer types itself out of the code
const bubble=t=>{const w=[62,46,56],c=[P.jamun,P.sindoor,P.leaf];let o=el('M-46 -96h92a10 10 0 0 1 10 10v52a10 10 0 0 1 -10 10h-58l-16 18v-18h-18a10 10 0 0 1 -10 -10v-52a10 10 0 0 1 10 -10z',P.paper);for(let k=0;k<3;k++){const u=seg(t,.06+k*.24,.28+k*.24)*(t>.93?0:1);if(u>0)o+=rrect(-36,-82+k*17,Math.max(8,w[k]*u),8,4,c[k])}return o}
D_['github-agent']={N:12,fps:8,hub:[P.paper,P.ink],draw(){let s=plate(P.ink,P.leaf,12);s+=inplace(12,172,t=>g('scale(.86)',bubble(t)));s+=circ(0,0,148,P.leaf);s+=line(ellipse(0,0,108,108),P.ink,7);s+=ring(12,108,(i)=>{const t=mod(-i/12,1);return circ(0,0,t<.2?14:9,t<.2?P.haldi:P.ink)});s+=ring(12,108,(i)=>line('M0 0C8 14 11 20 11 32',P.ink,5)+circ(11,36,7,mod(-i/12,1)<.2?P.haldi:P.ink));return s}}

// Sketch video player: a pencil draws the picture, line by line
const FL=(()=>{const pts=[];for(let k=0;k<=12;k++)pts.push([lerp(0,-2,k/12)+Math.sin(k/12*3)*4,-2-k*3.4]);const c=[0,-66];for(let k=0;k<=70;k++){const a=k/70*TAU+Math.PI/2,r=24+11*Math.cos(k/70*TAU*6+Math.PI);pts.push([c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r])}for(let k=0;k<=18;k++){const a=k/18*TAU+Math.PI/2;pts.push([c[0]+Math.cos(a)*9,c[1]+Math.sin(a)*9])}return pts})()
const pencil=(x,y,a)=>g(`translate(${r1(x)} ${r1(y)}) rotate(${a})`,el(poly([[0,0],[-6,-14],[6,-14]]),'#F1D9A8')+el(poly([[0,0],[-2.4,-5.6],[2.4,-5.6]]),P.ink)+rrect(-6,-46,12,32,0,P.sindoor)+rrect(-6,-52,12,8,3,P.rani))
const flower=t=>{const u=clamp(t/.8),n=Math.max(2,Math.round(u*(FL.length-1))+1),p=FL.slice(0,n);let o='';if(t>.86)o+=el(poly(FL.slice(13,84)),P.haldi)+el(poly(FL.slice(84)),P.sindoor);o+=line(poly2(p),P.ink,5);const q=p[p.length-1];if(t<.86)o+=pencil(q[0],q[1],q[1]<-60?62:30);return o}
D_['sketch-video-player']={N:12,fps:9,hub:[P.paper,P.ink],draw(){let s=plate(P.paper,P.ink,12);s+=circ(0,0,182,P.sindoor);s+=inplace(12,182,t=>g('translate(0 0) scale(1.0)',flower(t)));s+=ring(12,140,(i)=>{const t=mod(-i/12,1);const h=10+40*Math.abs(Math.sin(t*Math.PI*2));return rrect(-7,-h/2,14,h,7,P.paper)});s+=circ(0,0,96,P.ink);s+=ring(12,62,(i)=>circ(0,0,3+11*mod(-i/12,1),P.haldi));return s}}

// PosterCraft: scissors walk around the picture and the background is gone
const sciss=(x,y,a,o)=>g(`translate(${r1(x)} ${r1(y)}) rotate(${r1(a)})`,[1,-1].map(k=>g(`rotate(${r1(k*o)})`,el(poly([[0,-3.5*k],[34,0],[0,3.5*k],[-8,3*k]]),P.paper,`stroke="${P.ink}" stroke-width="2.5" stroke-linejoin="round"`)+`<circle cx="-19" cy="${7*k}" r="8.5" fill="none" stroke="${P.sindoor}" stroke-width="6"/>`)).join('')+circ(0,0,2.6,P.ink))
const pot=el('M-17 0h34l5 -30h-44z',P.sindoor)+el('M-25 -38h50v10h-50z','#FF6A52')+line('M0 -38C0 -54 -4 -58 -4 -70',P.leaf,5)+el('M-3 -58C-22 -56 -30 -70 -30 -80C-14 -80 -4 -74 -3 -58Z',P.leaf)+el('M-2 -50C16 -50 26 -62 27 -74C10 -74 -1 -66 -2 -50Z','#17B565')
const cut=t=>{const A=[[-38,4],[-38,-96],[38,-96],[38,4]];const per=[0,.28,.5,.78];const u=clamp(t/.8);const seqs=[[-38,4,-38,-96],[-38,-96,38,-96],[38,-96,38,4]];const Lq=[100,76,100];let d=u*276,k=0;while(k<2&&d>Lq[k]){d-=Lq[k];k++}const q=seqs[k],f=clamp(d/Lq[k]);const x=lerp(q[0],q[2],f),y=lerp(q[1],q[3],f),a=[-90,0,90][k];const gone=S(t,.8,.96);let o='';if(gone<1)o+=g(`translate(${r1(gone*30)} ${r1(gone*36)}) rotate(${r1(gone*22)})`,rrect(-38,-96,76,100,3,P.sky)+circ(18,-76,9,P.haldi)+el(poly([[-38,4],[-38,-22],[-10,-46],[14,-20],[38,-38],[38,4]]),'#1782B4'),`opacity="${r1((1-gone)*10)/10}"`);o+=pot;if(t<.84)o+=sciss(x,y,a,t*48%1<.5&&Math.round(t*12)%2?20:6);return o}
D_['postercraft-bd']={N:12,fps:8,hub:[P.paper,P.ink],draw(){let s=plate('#17B565',P.ink,12);s+=circ(0,0,164,P.ink);s+=inplace(12,172,t=>g('scale(.9)',cut(t)));s+=ring(24,132,(i)=>rrect(-9,-9,18,18,0,i%2?P.paper:'#CBBE9F'));s+=ring(24,114,(i)=>rrect(-9,-9,18,18,0,i%2?'#CBBE9F':P.paper));s+=circ(0,0,102,P.haldi);s+=ring(12,62,(i)=>g(`rotate(${Math.round(mod(-i/12,1)*12)%2?28:8})`,line('M-9 -14L9 14',P.ink,6))+g(`rotate(${Math.round(mod(-i/12,1)*12)%2?-28:-8})`,line('M9 -14L-9 14',P.ink,6)));return s}}

// Developer portfolio: the page builds itself, block by block
const page=t=>{let o=rrect(-44,-100,88,100,8,P.paper)+el('M-44 -86v-6a8 8 0 0 1 8 -8h72a8 8 0 0 1 8 8v6z',P.ink)+circ(-34,-93,3,P.sindoor)+circ(-25,-93,3,P.haldi)+circ(-16,-93,3,P.leaf);const B=[[-36,-80,34,30,P.rani],[4,-80,32,8,P.ink],[4,-67,24,8,'#A89C84'],[-36,-44,20,18,P.haldi],[-10,-44,20,18,P.sky],[16,-44,20,18,P.leaf],[-36,-20,72,10,P.sindoor]];B.forEach((b,k)=>{const u=S(t,.02+k*.1,.16+k*.1)*(1-S(t,.92,1));if(u>0){const y=b[1]-(1-u)*46;o+=rrect(b[0],y,b[2],b[3],3,b[4],u<1?`opacity="${r1(u*10)/10}"`:'')}});return o}
D_['Developer-Portfolio']={N:16,fps:9,hub:[P.paper,P.ink],draw(){let s=plate(P.sky,P.ink,16);s+=inplace(16,176,t=>g('scale(.8)',page(t)));s+=circ(0,0,160,P.ink);s+=ring(16,120,(i)=>{const t=mod(-i/16,1);return rrect(-13,-13-14*Math.pow(1-t,3),26,26,5,P.haldi)});s+=circ(0,0,84,P.rani);s+=ring(16,52,()=>circ(0,0,5,P.paper));return s}}

// Holo clone: rings of light turning in space
const gyro=t=>{let o='';const c=[P.sky,P.rani,P.haldi];[0,1,2].forEach(k=>{const a=t*Math.PI*(k===1?-1:1)+k*Math.PI/3,r=46-k*11;const p=[];for(let j=0;j<=30;j++){const q=j/30*TAU;let x=Math.cos(q)*r,y=Math.sin(q)*r,z=0;const X=x*Math.cos(a)+z*Math.sin(a),Z=-x*Math.sin(a)+z*Math.cos(a);const tl=k===2?Math.PI/2:0;const xx=X*Math.cos(tl)-y*Math.sin(tl),yy=X*Math.sin(tl)+y*Math.cos(tl);p.push([xx,yy])}o+=line(poly(p),c[k],6)});return o+circ(0,0,7,P.paper)}
D_['holo-clone']={N:16,fps:11,hub:[P.paper,P.ink],draw(){let s=plate('#170A2E',P.sky,16);s+=inplace(16,226,t=>g('scale(.92)',gyro(t)));s+=circ(0,0,166,'none',`stroke="${P.rani}" stroke-width="5"`);s+=ring(48,150,(i)=>{const t=mod(-i/16,1);return rrect(-2.6,-8-14*sm(1-Math.abs(t*2-1)),5.2,10+14*sm(1-Math.abs(t*2-1)),2.6,P.sky)});s+=circ(0,0,112,P.jamun);for(let i=0;i<16;i++)for(let k=0;k<3;k++){const u=(k+mod(-i/16,1))/3;s+=circ(...polar(26+u*72,i*22.5),1.5+u*u*7,k%2?P.haldi:P.sky)}return s}}

// Blink scroll on Android: the phone moves on, the small eye is the button
D_['blink-scroll-android']={N:12,fps:9,hub:[P.paper,P.ink],draw(){let s=plate('#17B565',P.ink,12);s+=inplace(12,214,t=>g('scale(1.02)',phone(t)));s+=circ(0,0,158,P.haldi);s+=inplace(12,112,t=>g('scale(.46)',eye(t).replace(/"e(\d+)"/g,'"f$1"').replace(/#e(\d+)/g,'#f$1')));s+=circ(0,0,72,P.ink);s+=ring(12,48,(i)=>{const t=mod(-i/12,1);return line('M-9 6L0 -6L9 6',t<.5?P.paper:P.haldi,6)});return s}}

// Insta audio: the note leaves the picture and lands in the tray
const note=(x,y,a,c)=>g(`translate(${r1(x)} ${r1(y)}) rotate(${r1(a)})`,line('M9 6V-34L30 -28V0',c,6.5)+`<ellipse cx="0" cy="8" rx="11" ry="8.5" fill="${c}"/><ellipse cx="21" cy="2" rx="11" ry="8.5" fill="${c}"/>`);
const drop=t=>{const u=S(t,.12,.74);const y=lerp(-70,-14,u),sq=t>.72&&t<.86;let o=rrect(-40,-8,80,14,6,P.ink)+rrect(-40,-26,10,30,5,P.ink)+rrect(30,-26,10,30,5,P.ink);o+=note(-9,y+(sq?3:0),lerp(-16,0,u),t>.9?P.haldi:P.paper);return o};
D_['insta-audio-extension']={N:12,fps:9,hub:[P.paper,P.ink],draw(){let s=plate(P.rani,P.ink,12,P.haldi);s+=inplace(12,166,t=>g('scale(1.0)',drop(t)));s+=circ(0,0,150,P.ink);s+=ring(36,112,(i)=>{const v=VO[mod(-Math.round(i/3*1),12)];const t=mod(-i/12,1);const h=14+44*Math.pow(Math.abs(Math.sin(t*Math.PI)),1.4);return rrect(-4,-h/2,8,h,4,P.haldi)});s+=circ(0,0,74,P.jamun);s+=ring(12,48,(i)=>circ(0,0,3+7*mod(-i/12,1),P.paper));return s}}

// Ask Boss: a question flies to the phone, a thumb says yes, the computer wakes up and goes on
const askBubble=(t)=>{const q=S(t,.16,.34),y=t>.56,out=1-S(t,.9,1),k=(q+.18*Math.sin(clamp(seg(t,.56,.68))*Math.PI))*out;if(k<.04)return '';return g(`translate(24 -62) scale(${r1(k*100)/100})`,el('M-34 -28h68a13 13 0 0 1 13 13v30a13 13 0 0 1 -13 13h-46l-20 17v-17h-2a13 13 0 0 1 -13 -13v-30a13 13 0 0 1 13 -13z',y?P.leaf:P.paper,`stroke="${P.ink}" stroke-width="5"`)+(y?line('M-17 1l12 13l24 -27',P.paper,9):line('M-10 -7a11 11 0 1 1 15 9q-5 2 -5 7',P.ink,7)+circ(0,18,4.6,P.ink)))}
const ringPhone=t=>{const a=t<.3?9*Math.sin(t/.3*TAU*1.5):0;return g(`rotate(${r1(a)})`,rrect(-23,-34,46,78,9,P.ink)+rrect(-17,-27,34,58,3,t>.16&&t<.9?P.haldi:'#5A4A3C')+circ(0,37,3,P.paper))+askBubble(t)}
const lap=t=>{const on=t>.62||t<.06;return rrect(-21,-30,42,28,4,P.ink)+rrect(-16,-25,32,18,1.5,on?P.haldi:'#5A4A3C')+rrect(-28,-2,56,7,3.5,P.ink)+(on?line('M-8 -16l5 5l9 -9',P.ink,4):'')}
D_['ask-boss']={N:12,fps:8,hub:[P.paper,P.ink],draw(){let s=plate(P.sky,P.ink,12);s+=inplace(12,204,t=>g('scale(.86)',ringPhone(t)));s+=circ(0,0,146,P.sindoor);s+=inplace(12,108,t=>g('scale(.82)',lap(t)));s+=circ(0,0,70,P.ink);s+=ring(12,46,(i)=>{const t=mod(-i/12,1);return circ(0,0,t>.62?8.5:t>.16?5.5:3,t>.62?P.haldi:P.paper)});return s}}

// three.js realism: one small place, every drawing has one thing more
const gorge=t=>{const k=Math.floor(t*12+1e-6);let o=rrect(-46,-56,92,112,9,k>9?'#FFE08A':P.sky);const side=m=>g(m<0?'scale(-1 1)':'',k<2?el(poly([[46,-34],[16,-50],[11,22],[46,22]]),'#7C837E'):el(poly([[46,-38],[38,-47],[31,-41],[25,-52],[18,-46],[15,-31],[18,-20],[12,-9],[14,3],[10,12],[11,22],[46,22]]),k<5?'#59615A':'#3E5A3A')+(k>4?el(poly([[46,-38],[38,-47],[31,-41],[25,-52],[18,-46],[17,-38],[26,-40],[33,-31],[46,-27]]),'#7FB23C'):''));o+=side(1)+side(-1)
  o+=rrect(-11,-46,22,70,2,k<7?'#8FB9C4':P.paper);if(k>6)for(const x of [-6,0,6])o+=line(`M${x} ${-42+((x+6)*3)%9}V20`,P.sky,2.6)
  o+=`<path d="M-46 22H46V47a9 9 0 0 1 -9 9H-37a9 9 0 0 1 -9 -9Z" fill="${k<6?'#34A37C':P.peacock}"/>`;if(k>5)for(const [x,y,w] of [[-7,29,14],[-12,37,24],[-5,45,12]])o+=line(`M${x} ${y}h${w}`,P.paper,3)
  o+=k<3?circ(-29,-36,15,P.leaf):line('M-42 -14L-35 -30L-24 -40M-35 -30L-37 -44',P.ink,4)+[[-37,-46],[-28,-47],[-20,-42],[-31,-37],[-37,-35]].map(p=>circ(...p,7.5,k>8?'#A9D53C':P.leaf)).join('')
  o+=line('M-41 3Q0 14 41 3',k<4?P.mitti:P.ink,k<4?8:3)+(k>3?[-38,-27,-16,-5,6,17,28,39].map(x=>{const y=8-6*(x/46)**2;return line(`M${x} ${r1(y-3)}v7`,'#E08A3C',7)}).join(''):'')
  if(k>10)o+=`<path d="M-46 -20L-20 -56H6L-46 30ZM18 -56H32L-10 22H-30Z" fill="${P.haldi}" opacity=".5"/>`
  return o+rrect(-46,-56,92,112,9,'none',`stroke="${P.ink}" stroke-width="5"`)}
const tog=t=>{const on=t>.5;return rrect(-17,-10,34,20,10,on?P.haldi:'#5A4A3C')+circ(on?7:-7,0,6.5,P.paper)}
D_['threejs-realism']={N:12,fps:5,hub:[P.paper,P.ink],draw(){let s=plate('#17B565',P.ink,12);s+=inplace(12,222,t=>g('scale(1.02)',gorge(t)));s+=circ(0,0,154,P.ink);s+=inplace(12,124,t=>tog(t));s+=circ(0,0,92,P.haldi);s+=ring(12,60,(i)=>{const t=mod(-i/12,1);const h=12+22*Math.pow(Math.sin(t*Math.PI),1.5);return el(poly([[-7,h/2],[7,h/2],[0,-h/2]]),P.sindoor)});return s}}

// Loose parts: a child in a raincoat walks once around; inside, the parts lie open and turn
const kid=t=>{ const leg=(q,c,b)=>{const a=Math.sin(q*TAU)*30, lift=Math.max(0,Math.cos(q*TAU)), H=[0,-52], K=[H[0]+Math.sin((a+lift*20)*D)*25,H[1]+Math.cos((a+lift*20)*D)*25], sh=a-lift*42, F=[K[0]+Math.sin(sh*D)*23,K[1]+Math.cos(sh*D)*23]; const ft=lift*30-Math.min(0,a)*-.5; return el(limb(H,9,K,7.5),c)+el(limb(K,7.5,F,7),c)+g(`translate(${pt(F)}) rotate(${r1(clamp(-sh*.55,-22,34)*-1)})`,el('M-8 -8H8V0C17 2 21 6 21 11H-9Z',b))}
  const arm=(q,c,h)=>{const a=Math.sin(q*TAU)*34,Sx=[1,-91],E=[Sx[0]+Math.sin(a*D)*19,Sx[1]+Math.cos(a*D)*19],W=[E[0]+Math.sin((a+22)*D)*17,E[1]+Math.cos((a+22)*D)*17];return el(limb(Sx,7.5,E,6.5),c)+el(limb(E,6.5,W,6),c)+circ(W[0]+2,W[1]+4,5.6,h)}
  const y=Math.abs(Math.sin(t*TAU))*-4+3
  return g(`translate(0 ${r1(y)})`, arm(t+.5,'#D98F00','#8F5331')+leg(t+.5,'#27416C','#A81E10')+leg(t,'#4A73B8',P.sindoor)+el('M-12 -101Q0 -106 12 -101C20 -92 24 -66 25 -46Q0 -40 -25 -46C-23 -70 -20 -92 -12 -101Z',P.haldi)+line('M4 -101V-44',P.ink,3)+circ(11,-84,2.6,P.ink)+circ(11,-68,2.6,P.ink)+arm(t,'#FFCF4D','#C98156')
    +g(`rotate(${r1(Math.sin(t*2*TAU)*3)} 0 -104)`,circ(-19,-150,10,'#4A2A1C')+circ(19,-150,10,'#4A2A1C')+el('M-29 -116C-34 -146 -22 -160 0 -160C22 -160 34 -146 29 -116L24 -104H-24Z','#4A2A1C')+el('M-16 -128C-15 -112 -6 -101 6 -101C20 -101 27 -112 27 -126C27 -140 14 -146 4 -146C-8 -146 -17 -142 -16 -128Z','#C98156')+el('M-18 -122C-20 -144 -8 -152 6 -151C20 -150 28 -142 28 -130C22 -136 18 -141 16 -144C6 -134 -8 -130 -18 -122Z','#4A2A1C')+circ(7,-124,3.4,P.ink)+circ(20,-124,3.2,P.ink)+line('M9 -112Q14 -108 19 -112',P.ink,2.8)))}
D_['loose-parts']={N:12,fps:12,hub:[P.paper,P.ink],draw(){const N=12;let s=plate(P.peacock,P.ink,N,P.haldi);s+=circ(0,0,176,'#00535C');s+=inplace(N,176,t=>g('scale(.68)',kid(t)));s+=circ(0,0,160,P.haldi)+circ(0,0,148,P.ink)
  const bot=t=>{const shut=t>.42&&t<.6, laugh=t<.3||t>.84, tilt=Math.sin(t*TAU)*14; return g(`rotate(${r1(tilt)})`,line('M0 -24V-33',P.sky,4)+circ(0,-35,4.5,P.rani)+rrect(-29,-9,58,17,5,P.rani)+rrect(-24,-24,48,48,11,P.sky)+rrect(-18,-16,36,34,7,'#2A3350')+(shut?line('M-13 -4H-4M4 -4H13','#FFE27A',4):circ(-8,-4,5.5,'#FFE27A')+circ(8,-4,5.5,'#FFE27A')+circ(-8,-4,2.4,P.ink)+circ(8,-4,2.4,P.ink))+(laugh?el('M-11 6H11Q9 15 0 15Q-9 15 -11 6Z','#FFE27A'):line('M-8 10H8','#FFE27A',3.5)))}
  s+=inplace(N,106,t=>g('scale(.78)',bot(t)));s+=circ(0,0,62,P.haldi);s+=ring(N,40,(i)=>circ(0,0,3.5+4*(.5+.5*Math.sin(mod(-i/N,1)*TAU)),P.sindoor));return s}}

// Wallpapers in code: a roller goes over the screen, the picture stays behind it
const rollo=(t)=>{ const w=112,h=72,x0=-w/2,y0=-h/2-6, u=t<.62?sm(t/.62):1, back=t>.8?sm((t-.8)/.2):0, X=x0+u*w, id='wp'+Math.round(t*1000)
  let o=rrect(-w/2-7,y0-7,w+14,h+14,9,P.ink)+el('M-14 38H14L18 54H-18Z',P.ink)+rrect(x0,y0,w,h,3,'#F3E6C8')
  o+=`<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${r1(Math.max(.1,(t<.62?u:1-back)*w))}" height="${h}" rx="3"/></clipPath><g clip-path="url(#${id})">`+rrect(x0,y0,w,h,3,P.jamun)+el(`M${x0} ${y0+18}Q-20 ${y0+4} 8 ${y0+22}T56 ${y0+14}V${y0+h}H${x0}Z`,P.rani)+el(`M${x0} ${y0+38}Q-26 ${y0+24} 4 ${y0+42}T56 ${y0+32}V${y0+h}H${x0}Z`,P.sindoor)+el(`M${x0} ${y0+58}Q-20 ${y0+44} 10 ${y0+60}T56 ${y0+52}V${y0+h}H${x0}Z`,P.haldi)+circ(24,y0+20,11,P.paper)+'</g>'
  if(t<.8){const lift=t<.62?0:sm((t-.62)/.18)*-46; o+=g(`translate(${r1(X)} ${r1(lift)})`,line(`M0 ${y0+h+6}V${y0+h+22}H18V${y0+h+44}`,P.ink,6)+rrect(12,y0+h+34,12,28,5,P.haldi,`stroke="${P.ink}" stroke-width="3"`)+rrect(-9,y0-9,18,h+18,8,P.paper,`stroke="${P.ink}" stroke-width="4"`))}
  return o }
D_['wallpapers-in-code']={N:12,fps:8,hub:[P.paper,P.ink],draw(){const N=12;let s=plate(P.sky,P.ink,N);s+=inplace(N,222,t=>g('scale(.76)',rollo(t)));s+=circ(0,0,146,P.ink)
  s+=ring(N,112,(i)=>{const t=mod(-i/N,1),a=t*TAU;return el(ellipse(0,0,30,9),'none',`stroke="${P.haldi}" stroke-width="6" transform="rotate(-18)"`)+circ(0,0,17,P.rani)+`<path d="M-29 9A30 9 -18 0 0 29 -9" transform="scale(.98)" fill="none" stroke="${P.haldi}" stroke-width="6"/>`+circ(Math.cos(a)*25,Math.sin(a)*25,5,P.paper)})
  s+=circ(0,0,76,P.haldi)+ring(N,50,(i)=>circ(0,0,4+6*(.5+.5*Math.cos(mod(-i/N,1)*TAU)),P.jamun));return s}}

export const DISCS=D_
export function projectDisc(id,{cx=R,cy=R,scale=1,cls='d'}={}){const d=D_[id];return g(`translate(${cx} ${cy})${scale!==1?` scale(${scale})`:''}`,`<g class="${cls}">${d.draw()}</g>`+hub(...d.hub))}
