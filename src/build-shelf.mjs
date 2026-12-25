import fs from 'node:fs'; import {tile} from './family.mjs'; import {SHELF} from './shelf.mjs'; const O='../assets/shelf'; fs.mkdirSync(O,{recursive:true}); let kb=0
SHELF.forEach(([id,n,s],i)=>['light','dark'].forEach(th=>{const x=tile(id,th,n,s,(i%5)*.35);kb+=x.length/1024;fs.writeFileSync(`${O}/${id}-${th}.svg`,x)})); console.log(SHELF.length,'tiles',kb.toFixed(0),'KB')
