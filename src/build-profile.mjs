import fs from 'node:fs'; import path from 'node:path'; import {svg,g,text,textW,P,rrect,circ,ring,line,el,turnCSS,polar,r1} from './lib.mjs'; import {disc,hub,THEMES} from './disc.mjs'; import {walker,TALL} from './walker.mjs'; import {DISCS,projectDisc} from './discs.mjs'
const OUT=process.argv[2]||'../assets'; fs.mkdirSync(OUT,{recursive:true}); const w=(f,s)=>{fs.writeFileSync(path.join(OUT,f),s);console.log(f,(s.length/1024).toFixed(0)+' KB')}
export const TX={light:{ink:P.ink,sub:'#51473D',red:P.sindoor,line:'#D8CDBB',box:'#FFF7E6'},dark:{ink:P.paper,sub:'#C9BEAA',red:'#FF5A43',line:'#3A332B',box:'#1B1612'}}
const D='rubik/600',B='rubik/400'
for(const th of ['light','dark']){ const c=TX[th]
  const body=(x,y,k)=>g(`translate(${x} ${y}) scale(${k})`,`<g class="d">${disc(th)}</g>`+hub(THEMES[th])); const css=turnCSS({steps:24,fps:12,alive:14,rest:1.8})
  const desc='A picture disc like the ones from 1833. On its rim 26 still drawings of a person with a bag; inside, cubes, the bars of a spoken sentence and mouse pointers. When the disc turns in 24 steps, the person walks, the cubes jump, the voice speaks and the pointers click.'
  // wide
  let t=''; ['I make','still','things'].forEach((l,j)=>t+=text(l,2,196+j*95,116,'passion-one/700',c.ink)); t+=text('move.',-2,488,122,'shrikhand/400',c.red)
  t+=text('Anubhav Chaturvedi',4,590,30,D,c.ink)+text('I teach in Bengaluru',4,632,26,B,c.sub)+text('and build with AI.',4,666,26,B,c.sub)
  w(`hero-${th}.svg`,svg(1200,800,body(796,400,.7)+t,{title:'I make still things move. Anubhav Chaturvedi. I teach in Bengaluru and build with AI.',desc,css}))
  // phone
  let q=text('I make still things',360-textW('I make still things',84,'passion-one/700')/2,84,84,'passion-one/700',c.ink)+text('move.',360,186,112,'shrikhand/400',c.red,{anchor:'middle'})
  q+=text('Anubhav Chaturvedi',360,990,38,D,c.ink,{anchor:'middle'})+text('I teach in Bengaluru and build with AI.',360,1038,31,B,c.sub,{anchor:'middle'})
  w(`hero-${th}-phone.svg`,svg(720,1060,body(360,574,.632)+q,{title:'I make still things move. Anubhav Chaturvedi. I teach in Bengaluru and build with AI.',desc,css}))
  // one word: the same disc twice
  const T=THEMES[th], mini=()=>{let s=circ(0,0,300,T.plate)+circ(0,0,297,'none',`stroke="${T.edge}" stroke-width="6"`)+ring(12,294,()=>rrect(-3,0,6,12,3,T.edge)); s+=circ(0,0,150,T.b2)+circ(0,0,150,'none',`stroke="${T.ground}" stroke-width="5"`); s+=ring(12,152,(i)=>walker(((-i/12)%1+1)%1,131/TALL,T.walk)); for(let i=0;i<12;i++)for(let k=0;k<3;k++){const u=(k+((12-i)%12)/12)/3;const [x,y]=polar(34+u*98,i*30);s+=circ(x,y,2+u*u*11,k%2?P.haldi:P.paper)} return s}
  const lab=(x,a,b,ok)=>text(a,x,0,25,'jetbrains-mono/500',c.sub,{anchor:'middle'})+text(b,x,58,46,'jetbrains-mono/700',ok?c.red:c.ink,{anchor:'middle'})
  const oneCSS='.a{animation:o 1s linear infinite}.b{animation:o 1s steps(12) infinite}@keyframes o{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.a,.b{animation:none}}'
  const H=T=>circ(0,0,15,T.hub,`stroke="${T.hubInk}" stroke-width="4"`)+circ(0,0,4.5,T.hubInk)
  const X=(cls,x,y,k)=>g(`translate(${x} ${y}) scale(${k})`,`<g class="${cls}">${mini()}</g>`+H(T))
  w(`one-word-${th}.svg`,svg(1200,700,X('a',300,280,.9)+X('b',900,280,.9)+g('translate(0 612)',lab(300,'animation: turn 1s','linear')+lab(900,'animation: turn 1s','steps(12)',1)),{title:'The same disc twice. With linear it is a blur. With steps(12) the person walks.',css:oneCSS}))
  w(`one-word-${th}-phone.svg`,svg(720,1420,X('a',360,290,.93)+g('translate(60 616)',lab(300,'animation: turn 1s','linear'))+X('b',360,1000,.93)+g('translate(60 1326)',lab(300,'animation: turn 1s','steps(12)',1)),{title:'The same disc twice. With linear it is a blur. With steps(12) the person walks.',css:oneCSS}))
}
