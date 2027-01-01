const A=require('../src/art.js'),P=require('../src/tickets.js'),fs=require('fs'),path=require('path')
const write=(f,data)=>{fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,data)}
const read=f=>fs.readFileSync(f,'utf8')
const plain={company:'COMPANY NAME',year:'YEAR',ink:'#101010',paper:'#ffffff',n:null}
const entries=[]
for(const d of P.catalog){
 const item={...d,inches:[d.width/300,d.height/300]}
 for(const rev of [false,true]){
  const side=rev?'back':'front'
  write(item[side]='svg/'+side+'/'+d.id+'.svg',P.save(d,plain,rev))
  write('svg/ink/'+d.id+'-'+side+'.svg',P.save(d,plain,rev,'all',false,true))
  if(['double','book'].includes(d.format))for(const part of ['stub','keep'])write('svg/parts/'+d.id+'-'+part+'-'+side+'.svg',P.save(d,plain,rev,part))
 }
 entries.push(item)
}
for(const k of 'abcd')write('svg/alternates/back-'+k+'.svg',A.svg(600,300,P.back('back-'+k,600,300,P.defaults)))
for(const id of P.ridesByName)write('svg/rides/'+id+'.svg',A.svg(300,190,A.motifs[id](),'#000',12,7.6))
write('catalog.json',JSON.stringify({unitsPerInch:300,entries,rides:P.ridesByName},null,2))
const red={...P.defaults,n:223770,paper:'#ed453e'},gold={...red,paper:'#ffd162'}
for(const [id,o] of [['midway',red],['raffle-a',gold]]){
 const d=P.byId[id]
 for(const rev of [false,true]){
 const side=rev?'back':'front'
 write('examples/'+id+'-strip-'+side+'.svg',A.svg(1800,d.height,A.rep(3,i=>A.move(600*i,0,P.cut(d,{...o,n:o.n+(rev?2-i:i)},rev))+(i?P.perf(0,d.height,600*i,0):''))))
 for(const part of id==='midway'?['all']:['stub','keep'])write('examples/'+id+'-torn-'+part+'-'+side+'.svg',P.save(d,o,rev,part,true))
 }}
write('examples/employee-1996.svg',P.save(P.byId.employee,{ink:'#3154a3',paper:'#fffdf5'}))
write('examples/crew-chest.svg',A.svg(300,228,A.motifs.carousel()+A.label(150,217,'MIDWAY AMUSEMENTS',22,276,'serif'),'#184697',3.5,2.66))
for(const group of ['Child','Adult','Senior'])write('examples/band-'+group.toLowerCase()+'.svg',P.save(P.byId['band-week'],{...gold,group}))
write('examples/crew-print.svg',A.print('carousel','MIDWAY AMUSEMENTS','MIDWAY CREW','#184697'))
write('Midway-Ticket-Booth-v2.html',read('index.html').replace('<link rel="stylesheet" href="src/style.css">',()=>'<style>'+read('src/style.css')+'</style>').replace(/<script src="([^"]+)"><\/script>/g,(_,file)=>'<script>'+read(file)+'</script>'))
