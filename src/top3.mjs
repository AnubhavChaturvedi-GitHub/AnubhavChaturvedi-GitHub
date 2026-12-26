// The top of the profile: "Build your own Jarvis. I'll show you."
// In the middle the disc of Jarvis. Around it one small disc for each copy (fork) of the project on GitHub: 86 on 26 December 2026.
import {P,circ,ring,rrect,el,g,polar,r1,turnCSS} from './lib.mjs'; import {ellipse} from './disc.mjs'; import {projectDisc,VO} from './discs.mjs'
const band=(a,b,f)=>`<path fill-rule="evenodd" d="${ellipse(0,0,b,b)}${ellipse(0,0,a,a)}" fill="${f}"/>`, mod=(a,b)=>((a%b)+b)%b
const PAL=[P.haldi,P.sindoor,P.rani,P.peacock,P.leaf,P.jamun,P.sky,P.mitti,P.paper], dark=c=>[P.peacock,P.leaf,P.jamun,P.mitti,P.sindoor,P.rani].includes(c)
export const RINGS=[[20,248],[28,331],[38,412]], COPIES=86
function mini(i,th){ const a=PAL[(i*4+Math.floor(i/9))%9]; let b=PAL[(i*7+3)%9]; if(b===a||dark(b)===dark(a)) b=dark(a)?[P.haldi,P.paper,P.sky][i%3]:[P.ink,P.sindoor,P.jamun,P.rani][i%4]; const c=dark(a)?P.paper:P.ink, n=[8,10,12,6][i%4]
  let s=th==='light'&&a===P.paper?circ(0,0,33.6,a,`stroke="${P.ink}" stroke-width="2.8"`):circ(0,0,35,a); const k=i%6
  if(k===0) s+=ring(n,23,j=>{const h=5+VO[(j*2+i)%16]*17;return rrect(-2.6,-h/2,5.2,h,2.6,b)}); else if(k===1) s+=ring(n,24,j=>circ(0,0,2+4.4*mod(j/n,1),b)); else if(k===2) s+=ring(n,31,()=>el('M-4.5 0L4.5 0L0 14Z',b))
  else if(k===3) s+=circ(0,0,27,b)+ring(n,21,j=>rrect(-2.4,-3-4*mod(j/n,1),4.8,6+8*mod(j/n,1),2.4,a)); else if(k===4) s+=ring(6,20,j=>rrect(-5.5,-5.5,11,11,2.5,b,`transform="rotate(${j*15})"`)); else s+=band(20,28,b)+ring(n,15,()=>circ(0,0,2.6,b))
  return s+circ(0,0,5.6,c)+circ(0,0,2,a) }
// Jarvis speaks for 12 seconds. Twice a wave runs out from him: every small disc makes half a turn and dips a little, like a ripple passing.
const T=12, half=2.2, waves=[3.1,7.1], pc=s=>+(s/T*100).toFixed(2)+'%', E='animation-timing-function:cubic-bezier(.45,0,.25,1)', S='animation-timing-function:cubic-bezier(.45,0,.55,1)'
const wave=`.m{animation:m ${T}s infinite,k ${T}s infinite}@keyframes m{0%,${pc(waves[0])}{transform:rotate(0deg);${E}}${pc(waves[0]+half)},${pc(waves[1])}{transform:rotate(180deg);${E}}${pc(waves[1]+half)},to{transform:rotate(360deg)}}`
  +`@keyframes k{${waves.map((w,i)=>`${i?pc(waves[0]+half)+',':'0%,'}${pc(w)}{scale:1;${S}}${pc(w+half*.45)}{scale:.84;${S}}`).join('')}${pc(waves[1]+half)},to{scale:1}}@media(prefers-reduced-motion:reduce){.m{animation:none}}`
export default { lines:[['Build','h'],['your own','h'],['Jarvis.','h'],['I’ll show','a'],['you.','a']], size:112, asize:94, phone:[[['Build your own','h'],['Jarvis.','h'],['I’ll show you.','a']],110,92], k:.68, kPhone:.635,
 title:'Build your own Jarvis. I’ll show you.', desc:'A big disc in the middle, with bars like a voice: Jarvis. Around it 86 small discs in many colours, one for each copy of Jarvis that other people made on GitHub. When Jarvis speaks, the small discs turn too, ring by ring.',
 say:`The big disc is my Jarvis. The ${COPIES} small ones are the copies that other people made of it on GitHub, counted in December 2026.`,
 css:turnCSS({cls:'d',steps:16,fps:10,alive:8,rest:1.1})+wave,
 pic(th){ let s='',i=0; RINGS.forEach(([n,R],q)=>{ for(let j=0;j<n;j++,i++){ const a=j*360/n+(q===1?0:4), [x,y]=polar(R,a), off=q*.5+Math.abs(mod(a+180,360)-180)/180*.45; s+=`<g transform="translate(${r1(x)} ${r1(y)})${q===2?' scale(.955)':''}"><g class="m" style="animation-delay:${Math.round(off*100)/100}s">${mini(i,th)}</g></g>` } }); if(i!==COPIES) throw Error('discs: '+i)
  return g('scale(1.235)',projectDisc('jarvis-ai-assistant',{cx:0,cy:0,scale:.665})+s) } }
