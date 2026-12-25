// Small drawing kit: numbers in, clean SVG out.
import fs from 'node:fs'; import path from 'node:path'; import opentype from 'opentype.js'; import { fileURLToPath } from 'node:url'
export const HERE = path.dirname(fileURLToPath(import.meta.url))
export const r1 = n => { const v = Math.round(n * 10) / 10; return Object.is(v, -0) ? 0 : v }
export const P = { ink:'#16110D', paper:'#FFF7E6', haldi:'#FFB700', sindoor:'#E4321F', rani:'#E3197A', peacock:'#007A87', leaf:'#0B8A4A', jamun:'#5B2BB5', sky:'#37B6E9', mitti:'#B4531F' }
export const TAU = Math.PI * 2, rad = d => d * Math.PI / 180, lerp = (a,b,t) => a+(b-a)*t, clamp = (x,a=0,b=1) => Math.min(b,Math.max(a,x))
export const ease = t => t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2
export const seg = (t,a,b) => clamp((t-a)/(b-a))
export const pt = p => `${r1(p[0])} ${r1(p[1])}`
export const poly = (ps, close=true) => 'M' + ps.map(pt).join('L') + (close?'Z':'')
// smooth line through points (Catmull-Rom to Bezier)
export function smooth(ps, close=true, k=1/6) {
  const n=ps.length, g=i=>close?ps[(i+n)%n]:ps[clamp(i,0,n-1)]; let d='M'+pt(ps[0])
  for (let i=0;i<(close?n:n-1);i++){ const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2); d+=`C${pt([b[0]+(c[0]-a[0])*k,b[1]+(c[1]-a[1])*k])} ${pt([c[0]-(e[0]-b[0])*k,c[1]-(e[1]-b[1])*k])} ${pt(c)}` }
  return d+(close?'Z':'')
}
// limb: a tapered capsule between two circles
export function limb(a,ra,b,rb){ const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1; const t=Math.atan2(dy,dx), k=Math.acos(clamp((ra-rb)/L,-1,1))
  const A=[a[0]+ra*Math.cos(t+k),a[1]+ra*Math.sin(t+k)],B=[b[0]+rb*Math.cos(t+k),b[1]+rb*Math.sin(t+k)],C=[b[0]+rb*Math.cos(t-k),b[1]+rb*Math.sin(t-k)],D=[a[0]+ra*Math.cos(t-k),a[1]+ra*Math.sin(t-k)]
  return `M${pt(A)}L${pt(B)}A${r1(rb)} ${r1(rb)} 0 0 0 ${pt(C)}L${pt(D)}A${r1(ra)} ${r1(ra)} 0 ${ra>rb?1:0} 0 ${pt(A)}Z` }
export const el = (d,fill,extra='') => `<path d="${d}" fill="${fill}"${extra?' '+extra:''}/>`
export const line = (d,c,w,extra='') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra?' '+extra:''}/>`
export const circ = (x,y,r,fill,extra='') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}"${extra?' '+extra:''}/>`
export const rrect = (x,y,w,h,r,fill,extra='') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${r1(r)}" fill="${fill}"${extra?' '+extra:''}/>`
export const g = (tf,inner,extra='') => `<g${tf?` transform="${tf}"`:''}${extra?' '+extra:''}>${inner}</g>`
export const polar = (R,deg) => [R*Math.sin(rad(deg)), -R*Math.cos(rad(deg))]
// n drawings standing around a circle, feet to the middle
export const ring = (n,R,draw,off=0) => { let s=''; for(let i=0;i<n;i++) s+=g(`rotate(${r1((i*360/n+off)*100)/100}) translate(0 ${-R})`,draw(i,n)); return s }
const fonts={}
export function font(name){ if(!fonts[name]){ const b=fs.readFileSync(path.join(HERE,'fonts',name.replace('/','-')+'.ttf')); fonts[name]=opentype.parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)) } return fonts[name] }
// reuse(fn): every letter shape is written once and used again, for pictures with a lot of text
let REG=null
export function reuse(fn){ REG=new Map(); try{ return fn() } finally { REG=null } }
const shapes=()=>REG&&REG.size?'<defs>'+[...REG.values()].map(v=>`<path id="${v[0]}" d="${v[1]}"/>`).join('')+'</defs>':''
export function text(str,x,y,size,f,fill,{anchor='start',track=0,extra=''}={}){ const F=font(f);
  if(REG&&!extra){ const w=F.getAdvanceWidth(str,size,{kerning:true,letterSpacing:track}); const X=anchor==='middle'?x-w/2:anchor==='end'?x-w:x; let o=''; F.forEachGlyph(str,X,y,size,{kerning:true,letterSpacing:track},(gl,gx,gy)=>{ if(!gl.path.commands.length) return; const k=f+size+'|'+gl.index; if(!REG.has(k)) REG.set(k,['t'+REG.size.toString(36),gl.getPath(0,0,size).toPathData(1)]); o+=`<use href="#${REG.get(k)[0]}" x="${r1(gx)}" y="${r1(gy)}"/>` }); return `<g fill="${fill}">${o}</g>` } const o={kerning:true,letterSpacing:track}; const w=F.getAdvanceWidth(str,size,o)
  const x0=anchor==='middle'?x-w/2:anchor==='end'?x-w:x; const d=F.getPath(str,x0,y,size,o).toPathData(1); return Object.assign(`<path d="${d}" fill="${fill}"${extra?' '+extra:''}/>`.toString(),{}) }
export const textW=(str,size,f,track=0)=>font(f).getAdvanceWidth(str,size,{kerning:true,letterSpacing:track})
export function svg(w,h,body,{title='',desc='',css='',vb}={}){ return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb||`0 0 ${w} ${h}`}" width="${w}" height="${h}" role="img" aria-label="${title.replace(/"/g,'&quot;')}"><title>${title}</title>${desc?`<desc>${desc}</desc>`:''}${css?`<style>${css}</style>`:''}${shapes()}${body}</svg>` }
// The one trick: a disc with N drawings turns in N steps. Still, spins up, locks into steps, comes to rest.
export function turnCSS({cls='d',steps=12,fps=12,alive=14,rest=1.6,up=1.5,down=1.4,delay=0}={}){
  const rev=steps/fps, k=Math.max(1,Math.round(alive/rev)), T=rest+up+k*rev+down; const p=s=>r1(s/T*1000)/10+'%'
  const u=2, dn=2; const A=u*360,B=A+k*360,C=B+dn*360
  return `.${cls}{animation:${cls}T ${r1(T)}s ${delay}s infinite}@keyframes ${cls}T{0%,${p(rest)}{transform:rotate(0deg);animation-timing-function:cubic-bezier(.55,0,.75,.6)}${p(rest+up)}{transform:rotate(${A}deg);animation-timing-function:steps(${k*steps})}${p(rest+up+k*rev)}{transform:rotate(${B}deg);animation-timing-function:cubic-bezier(.2,.5,.4,1)}100%{transform:rotate(${C}deg)}}@media(prefers-reduced-motion:reduce){.${cls}{animation:none}}` }
