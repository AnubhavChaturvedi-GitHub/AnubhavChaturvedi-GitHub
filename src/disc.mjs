import fs from 'node:fs'; import * as L from './lib.mjs'; import { walker, STRIDE, TALL } from './walker.mjs'
const {P,TAU,g,el,line,circ,rrect,ring,polar,smooth,poly,limb,seg,lerp,ease,pt,r1}=L
const V=JSON.parse(fs.readFileSync(new URL('./voice.json',import.meta.url))).bands
export const THEMES={
 light:{plate:P.haldi,edge:P.ink,b1:P.haldi,b2:P.rani,b3:P.ink,b4:P.peacock,b5:P.haldi,rule:P.ink,ground:P.ink,
  walk:{skin:P.paper,skin2:'#EADDC0',hair:P.ink,shirt:P.sindoor,shirt2:'#A81E10',sleeve:'#F4553F',leg:P.ink,leg2:'#3A2E22',shoe:P.paper,shoe2:'#EADDC0',sole:P.sindoor,strap:P.ink,bag:P.peacock,flap:'#005C66'},
  cube:[P.haldi,P.paper,'#7D0A45'],cubeShadow:'#A80E58',bars:[P.haldi,P.sindoor,P.rani,P.sky],cursor:P.paper,ripple:P.haldi,hub:P.paper,hubInk:P.ink},
 dark:{plate:'#17120E',edge:P.haldi,b1:'#17120E',b2:'#3B0A26',b3:P.haldi,b4:'#00343B',b5:P.haldi,rule:P.haldi,ground:P.haldi,
  walk:{skin:P.paper,skin2:'#CDBF9F',hair:'#C2602A',shirt:P.sindoor,shirt2:'#A81E10',sleeve:'#FF6A52',leg:'#FFB700',leg2:'#A87400',shoe:P.paper,shoe2:'#CDBF9F',sole:P.sindoor,strap:P.paper,bag:'#12A5B4',flap:'#007A87'},
  cube:['#FF4FA3',P.paper,'#A80E58'],cubeShadow:'#1E0312',bars:[P.ink,P.sindoor,P.rani,P.peacock],cursor:P.paper,ripple:P.haldi,hub:P.paper,hubInk:P.ink}}
// a cube that jumps, turns a quarter in the air and lands
export function cube(t,s,c){ const j=L.seg(t,.18,.82), air=4*j*(1-j), h=air*s*.62; const sq=t<.18?Math.sin(t/.18*Math.PI)*.2:t>.82?Math.sin((t-.82)/.18*Math.PI)*.16:-.1*air
  const a=ease2(j)*Math.PI/2+Math.PI/4*.55, tilt=.42, sy=1-sq, sx=1+sq*.5; const v=[]; for(let i=0;i<4;i++){const q=a+i*Math.PI/2; v.push([Math.cos(q)*s*.62*sx,Math.sin(q)*s*.62*sx])}
  const H=s*.86*sy, P3=(p,z)=>[p[0],p[1]*tilt-z-h-s*.27]; let o=el(ellipse(0,-s*.27,s*(.66-.16*air),s*(.3-.08*air)),c.sh)
  const faces=[]; for(let i=0;i<4;i++){const A=v[i],B=v[(i+1)%4]; const my=(A[1]+B[1])/2; if(my>0.001) faces.push([A,B,(A[0]+B[0])/2])}
  for(const [A,B,mx] of faces) o+=el(poly([P3(A,0),P3(B,0),P3(B,H),P3(A,H)]),mx>0?c.f[2]:c.f[0])
  return o+el(poly(v.map(p=>P3(p,H))),c.f[1]) }
const ease2=t=>t*t*(3-2*t)
export const ellipse=(x,y,a,b)=>`M${r1(x-a)} ${r1(y)}a${r1(a)} ${r1(b)} 0 1 0 ${r1(2*a)} 0a${r1(a)} ${r1(b)} 0 1 0 ${r1(-2*a)} 0Z`
export function arrow(t,s,c){ const d=t<.35?ease2(t/.35):t<.5?1:t<.62?1-.0*t:1-ease2((t-.62)/.38), press=t>.36&&t<.6; const k=press?.84:1; let o=''; const r=L.seg(t,.36,.86); if(r>0&&r<1) o+=`<circle cx="0" cy="0" r="${r1(s*(.2+r*.72))}" fill="none" stroke="${c.ripple}" stroke-width="${r1(s*.17*(1-r))}"/>`
  const off=(1-d)*s*.5; const a=[[0,0],[0,.98],[.235,.76],[.39,1.1],[.55,1.03],[.4,.7],[.72,.68]].map(p=>[(p[0]*k)*s+off*.6,(p[1]*k)*s+off]); return o+el(poly(a),c.cursor,`stroke="${c.edge}" stroke-width="${r1(s*.07)}" stroke-linejoin="round"`) }
const band=(r0,r1_,fill)=>`<path fill-rule="evenodd" d="${ellipse(0,0,r1_,r1_)}${ellipse(0,0,r0,r0)}" fill="${fill}"/>`
export function disc(theme='light',{N=24}={}){ const T=THEMES[theme]; let s=''; const R=556
  // plate with viewing slits
  s+=circ(0,0,R,T.plate); s+=circ(0,0,R-3,'none',`stroke="${T.edge}" stroke-width="6"`)
  s+=ring(N,R-6,()=>rrect(-2.6,0,5.2,11,2.6,T.edge))
  const Rg=406,H=119,S=H/TALL
  s+=band(300,Rg,T.b2)+circ(0,0,Rg,'none',`stroke="${T.ground}" stroke-width="5"`)
  // little tufts so that the ground also moves with the feet
  const nW=26, m=2
  s+=ring(nW*2,Rg,(i)=>i%2?'':line(`M-18 11h36`,theme==='light'?P.haldi:'#FF4FA3',3,'opacity=".55"'))
  s+=ring(nW,Rg+2,(i)=>walker(((-i*m/nW)%1+1)%1,S,T.walk))
  // second ring: cubes
  s+=ring(N,309,(i)=>cube(((-i/N)%1+1)%1,45,{f:T.cube,sh:T.cubeShadow}))
  s+=circ(0,0,300,T.b3)+circ(0,0,300,'none',`stroke="${T.rule}" stroke-width="5"`)
  // third ring: a voice, four bands, 24 moments
  s+=ring(N,241,(i)=>{ const k=(N-i)%N; let o=''; for(let b=0;b<4;b++){ const h=7+V[b][k]*82, a=(b-1.5)*3.75; o+=g(`rotate(${a})`,'') ; const x=Math.sin(a*Math.PI/180)*241, y=-(Math.cos(a*Math.PI/180)*241-241); o+=`<rect x="-5.2" y="${r1(-h/2)}" width="10.4" height="${r1(h)}" rx="5.2" fill="${T.bars[b]}" transform="translate(${r1(x)} ${r1(y)}) rotate(${a})"/>` } return o.replace(/<g[^>]*><\/g>/g,'') })
  s+=circ(0,0,184,T.b4)+circ(0,0,184,'none',`stroke="${T.rule}" stroke-width="5"`)
  // fourth ring: a pointer that clicks
  s+=ring(N,152,(i)=>arrow(((-i/N)%1+1)%1,29,{cursor:T.cursor,ripple:T.ripple,edge:theme==='light'?P.ink:P.ink}))
  s+=circ(0,0,100,T.b5)+circ(0,0,100,'none',`stroke="${T.rule}" stroke-width="5"`)
  // middle: dots that grow out of the centre
  for(let i=0;i<N;i++) for(let k=0;k<4;k++){ const u=((k+((N-i)%N)/N))/4; s+=circ(...polar(25+u*66,i*360/N),1+u*u*8,k%2?P.sindoor:P.ink) }
  return s }
export const hub=(T)=>circ(0,0,21,T.hub,`stroke="${T.hubInk}" stroke-width="5"`)+circ(0,0,6,T.hubInk)
