const assert=require('node:assert/strict'),P=require('../src/tickets.js'),fs=require('fs')
for(const d of P.catalog){
 const o={n:223770}
 for(const rev of [true,false]){
  let data=P.save(d,o,rev)
  assert(!/NaN|undefined|<image/.test(data))
  assert(fs.existsSync('svg/'+(rev?'back':'front')+'/'+d.id+'.svg'))
 }
 assert(P.save(d,o).includes('223770'))
 if(d.reverse==='blank')assert.equal(P.design(d,o,true),'')
 if(['book','double'].includes(d.format))for(const part of ['stub','keep'])assert(P.save(d,o,false,part,true).includes('223770'))
 if(d.format!=='pass')assert.notEqual(P.save(d,o,false,d.format==='book'?'keep':'all',true),P.save(d,{...o,seed:20},false,d.format==='book'?'keep':'all',true))
}
console.log(P.catalog.length+' layouts checked')
