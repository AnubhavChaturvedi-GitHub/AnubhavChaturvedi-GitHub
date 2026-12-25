// A person who walks. Hips, knees and feet: mean of 24 measured adults (Fukuchi et al. 2018, PeerJ 6:e4640, CC BY 4.0).
import fs from 'node:fs'; import { limb, smooth, el, line, circ, lerp } from './lib.mjs'
const W=JSON.parse(fs.readFileSync(new URL('./walk.json',import.meta.url))); export const STRIDE=W.stride, TALL=1.8032
const M=W.moments.map(m=>m.points), N=M.length
const cr=(a,b,c,d,t)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t)
export function pose(t){ t=((t%1)+1)%1; const f=t*N,i=Math.floor(f),u=f-i,o={}; for(const k in M[0]) o[k]=[0,1].map(a=>cr(M[(i-1+N)%N][k][a],M[i][k][a],M[(i+1)%N][k][a],M[(i+2)%N][k][a],u)); return o }
export function walker(t,S,c){ const p=pose(t), q=k=>[p[k][0]*S,-p[k][1]*S], s=S; const out=[]
  const add=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)]
  const shoe=(h,b,to,an,col,sole)=>{ const H=q(h),B=q(b),T=q(to),A=q(an); const up=.085*s
    const n=(P,Q,d)=>{const dx=Q[0]-P[0],dy=Q[1]-P[1],L=Math.hypot(dx,dy)||1;return[dy/L*d,-dx/L*d]}; const v=n(H,B,1), w=n(B,T,1)
    const heel=[H[0]-.03*s*(B[0]-H[0])/Math.hypot(B[0]-H[0],B[1]-H[1]),H[1]-.03*s*(B[1]-H[1])/Math.hypot(B[0]-H[0],B[1]-H[1])]
    const top=smooth([heel,[heel[0]+v[0]*.07*s,heel[1]+v[1]*.07*s],[A[0]-.045*s*0+v[0]*.03*s-.03*s,A[1]+v[1]*.03*s],[A[0]+.05*s,A[1]+v[1]*.0*s],[B[0]+w[0]*.075*s,B[1]+w[1]*.075*s],[T[0]+w[0]*.03*s,T[1]+w[1]*.03*s],T,B,H],true,.13)
    return el(top,col)+line(`M${heel.map(n=>n.toFixed(1)).join(' ')}L${B.map(n=>n.toFixed(1)).join(' ')}L${T.map(n=>n.toFixed(1)).join(' ')}`,sole,(.03*s).toFixed(1)) }
  const leg=(H,K,A,hl,bl,to,col,sc,so)=>shoe(hl,bl,to,A,sc,so)+el(limb(q(H),.128*s,q(K),.088*s)+limb(q(K),.088*s,add(q(K),q(A),.95),.07*s),col)
  const arm=(Sh,E,Wr,Ha,sl,skin)=>el(limb(add(q(E),q(Wr),.25),.043*s,q(Wr),.034*s)+limb(q(Wr),.036*s,add(q(Wr),q(Ha),.75),.042*s),skin)+el(limb(q(Sh),.075*s,q(E),.056*s)+limb(q(E),.056*s,add(q(E),q(Wr),.3),.054*s),sl)
  out.push(arm('lShoulder','lElbow','lWrist','lHand',c.shirt2,c.skin2))
  out.push(leg('lHip','lKnee','lAnkle','lHeel','lBall','lToe',c.leg2,c.shoe2,c.sole))
  out.push(leg('rHip','rKnee','rAnkle','rHeel','rBall','rToe',c.leg,c.shoe,c.sole))
  // body: a loose shirt, its hem swings a little after the hips
  const pe=q('pelvis'),wa=q('waist'),ne=q('neck'),hd=q('head'); const sw=Math.sin((t*2+.12)*Math.PI*2)*.018*s
  const chest=add(wa,ne,.55), hem=[pe[0],pe[1]+.13*s]
  out.push(el(smooth([[ne[0]-.05*s,ne[1]+.005*s],[chest[0]-.125*s,chest[1]-.03*s],[wa[0]-.108*s,wa[1]+.02*s],[hem[0]-.16*s+sw,hem[1]+.01*s],[hem[0]+.0*s+sw,hem[1]+.03*s],[hem[0]+.15*s+sw,hem[1]-.005*s],[wa[0]+.115*s,wa[1]],[chest[0]+.12*s,chest[1]-.02*s],[ne[0]+.06*s,ne[1]+.02*s]],true,.16),c.shirt))
  // neck and head: white, no face
  out.push(el(limb(add(ne,hd,-.1),.055*s,hd,.05*s),c.skin))
  const hc=[hd[0]+.02*s,hd[1]-.09*s]
  out.push(el(smooth([[hc[0]+.03*s,hc[1]-.135*s],[hc[0]+.112*s,hc[1]-.05*s],[hc[0]+.118*s,hc[1]+.03*s],[hc[0]+.075*s,hc[1]+.115*s],[hc[0]-.01*s,hc[1]+.12*s],[hc[0]-.1*s,hc[1]+.05*s],[hc[0]-.11*s,hc[1]-.05*s],[hc[0]-.05*s,hc[1]-.125*s]]),c.skin))
  out.push(el(smooth([[hc[0]+.1*s,hc[1]-.085*s],[hc[0]+.07*s,hc[1]-.155*s],[hc[0]-.03*s,hc[1]-.175*s],[hc[0]-.125*s,hc[1]-.115*s],[hc[0]-.145*s,hc[1]-.01*s],[hc[0]-.115*s,hc[1]+.075*s],[hc[0]-.055*s,hc[1]+.07*s],[hc[0]-.03*s,hc[1]+.0*s],[hc[0]+.0*s,hc[1]-.055*s]],true,.17),c.hair))
  // bag on a strap, swings behind the step
  const sB=Math.sin((t*2+.3)*Math.PI*2)*7, bx=pe[0]-.1*s, by=pe[1]-.02*s
  out.push(line(`M${(ne[0]+.05*s).toFixed(1)} ${(ne[1]+.05*s).toFixed(1)}Q${(wa[0]+.06*s).toFixed(1)} ${(wa[1]-.02*s).toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`,c.strap,(.034*s).toFixed(1)))
  out.push(`<g transform="translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${(sB+4).toFixed(1)})">`+`<rect x="${(-.17*s).toFixed(1)}" y="${(-.02*s).toFixed(1)}" width="${(.34*s).toFixed(1)}" height="${(.25*s).toFixed(1)}" rx="${(.045*s).toFixed(1)}" fill="${c.bag}"/><path d="M${(-.17*s).toFixed(1)} ${(.02*s).toFixed(1)}h${(.34*s).toFixed(1)}v${(.07*s).toFixed(1)}q0 ${(.05*s).toFixed(1)} ${(-.05*s).toFixed(1)} ${(.05*s).toFixed(1)}h${(-.24*s).toFixed(1)}q${(-.05*s).toFixed(1)} 0 ${(-.05*s).toFixed(1)} ${(-.05*s).toFixed(1)}z" fill="${c.flap}"/></g>`)
  out.push(arm('rShoulder','rElbow','rWrist','rHand',c.sleeve,c.skin))
  return out.join('') }
