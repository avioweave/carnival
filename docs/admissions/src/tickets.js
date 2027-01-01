const Press=(A=>{
const {rep,group:G,move:M,path:P,line:L,ring:C,box:B,star:S,motifs:rides,label:T,svg}=A
const catalog=[],ridesByName=Object.keys(rides).slice(0,8)
function add(id,title,format,reverse,motif,style='classic'){
 const pass=format==='pass',long=format==='book',pair=format==='double'
 const width=pass?1050:long?1800:600,height=pass?600:pair||long?600:300
 catalog.push({id,title,format,reverse,motif,style,width,height,stock:pass?'card':long||format==='sheet'?'coupon':'pulp'})
}
add('midway','One ticket','roll','blank','carousel','1996')
const passBacks={day:'dates',weekend:'punch',week:'terms'}
const rollBacks={ride:'back-a',game:'back-b','admit-one':'back-c',carousel:'back-d'}
for(let [id,title,motif] of [['ride','Ride ticket','wheel'],['game','Game ticket','star'],['admit-one','Admit one','tent'],['carousel','Ticket','carousel'],['day','Day pass','swings'],['weekend','Weekend pass','wheel'],['week','Week pass','coaster'],['employee','Employee pass','carousel']]){
 for(let style of ['classic','star','block'])add((style==='classic'?'':style+'-')+id,title,['day','weekend','week','employee'].includes(id)?'pass':'roll',id==='employee'?(style==='classic'?'blank':'staff'):['day','weekend','week'].includes(id)?(style==='classic'?'terms':passBacks[id]):(style==='classic'?'back-a':rollBacks[id]),motif,style)
}
for(let [i,m] of ['star','tent','balloons','bow'].entries())add('raffle-'+'abcd'[i],['Raffle','Prize draw','Lucky draw','Gift raffle'][i],'double',['contact','address','draw','blank'][i],m)
add('fifty-fifty','50 / 50','double','contact','star','star')
add('coat-check','Claim check','double','blank','bow','block')
add('ride-book','Ride coupon','book','blank','wheel')
add('benefit-book','Benefit raffle','book','entry','tent')
add('family-sheet','Ride ticket','sheet','blank','carousel','star')
add('game-sheet','Game ticket','sheet','back-d','star','block')
add('meal-sheet','Food coupon','sheet','back-b','tent')
for(let [id,title] of [['day','Day'],['weekend','Weekend'],['week','Week']]){
 for(let group of ['Child','Adult','Senior']){
  add(id+'-'+group.toLowerCase(),title+' pass','pass','terms','wheel')
  Object.assign(catalog.at(-1),{group,period:id})
 }
 add('band-'+id,title+' pass','band','seal','wheel')
 Object.assign(catalog.at(-1),{width:3000,height:300,stock:'band'})
}
const byId=Object.fromEntries(catalog.map(d=>[d.id,d]))
const number=n=>n==null?'':String(n).padStart(6,'0')
const starrow=(x,y,d)=>rep(5,i=>S(x+(i-2)*d,y,i===2?d*.51:d*.3))
const column=(x,n)=>G('translate('+x+' 150) rotate(90)',T(0,18,number(n),68,252,'mono'))
function frame(w,h){
 const c=P('M0 0H40Q8 6 13 30Q0 10 0 0Z')+C(25,25,6)
 return B(11,11,w-22,h-22,16,4)+B(20,20,w-40,h-40,10,1.6)+G('translate(16 16)',c)+G('translate('+(w-16)+' 16) scale(-1 1)',c)+G('translate(16 '+(h-16)+') scale(1 -1)',c)+G('translate('+(w-16)+' '+(h-16)+') scale(-1 -1)',c)
}
function face(d,o,claim=false){
 const name=claim?(d.id==='coat-check'?'KEEP THIS STUB':'KEEP THIS COUPON'):d.title.toUpperCase(),n=column(549,o.n),m=rides[d.motif]()
 if(d.id==='midway'){
  const a=o.company.toUpperCase().split(/\s+/),top=a.shift(),bottom=a.join(' ')
  return B(17,15,566,270,9,3)+L('M498 15V285M18 152H498',4)+T(258,bottom?78:110,top,65,Math.min(440,top.length*40))+T(258,135,bottom,55,432)+T(256,253,'ONE TICKET',102,445,'serif')+column(540,o.n)
 }
 let art=frame(600,300)+L('M513 20V280',3)+n
 if(claim)return art+starrow(266,65,46)+T(266,146,name,53,437,'serif')+L('M72 166H456',3)+T(266,226,number(o.n),53,224,'mono')
 if(d.style==='block')return art+B(41,38,450,132,4)+T(266,130,name,77,411,'sans','fill="'+o.paper+'"')+T(266,234,o.company.toUpperCase(),32,392)
 if(d.style==='star')return art+starrow(268,77,56)+T(266,181,name,77,423,'serif')+T(266,245,o.company.toUpperCase(),31,392)
 return art+T(266,94,name,68,Math.min(424,44*name.length),'serif')+L('M57 111H478M80 117H454',2.7)+M(144,118,m,.81)+rep(2,i=>M(101+328*i,197,S(0,0,22)+S(0,-45,9)+S(0,45,9)))
}
function pass(d,o){
 let staff=d.id.endsWith('employee'),name=d.title.toUpperCase(),year=String(o.year)
 if(staff&&d.style==='classic')return T(525,130,name,104,849)+T(525,204,'This is to certify that',57,540,'script')+T(525,373,year,175,544,'sans','fill="#8ac8fb" opacity=".49"')+T(525,372,o.person,69,Math.min(854,o.person.length*39),'script','fill="#1c233b"')+L('M42 388H1008',3)+T(525,453,'is employed by',55,364,'script')+B(42,475,966,93)+T(525,543,o.company,65,Math.min(897,o.company.length*39),'sans','fill="'+o.paper+'"')+T(919,49,number(o.n),27,130,'mono')
 if(d.group)name=d.group.toUpperCase()+' '+name
 let main=frame(1050,600)+T(525,97,o.company.toUpperCase(),53,790)+L('M47 126H1003M47 477H1003',4)
 if(d.style==='classic')main+=M(57,195,rides[d.motif](),1.12)+T(692,271,d.title.toUpperCase(),83,550,'serif')+(d.group?T(690,355,d.group.toUpperCase(),59,327):starrow(690,353,63))
 else if(d.style==='star')main+=starrow(525,192,82)+T(525,327,name,122,886,'serif')
 else main+=B(50,150,950,199)+T(525,289,name,105,865,'sans','fill="'+o.paper+'"')
 return main+(staff?T(132,438,'NAME',29,106)+L('M210 448H954',2)+T(582,435,o.person,52,Math.min(680,o.person.length*32),'script'):T(d.style==='classic'?695:525,437,d.id.includes('weekend')?'SATURDAY   /   SUNDAY':d.id.includes('week')?'VALID FOR THE EVENT WEEK':'VALID ON DATE STAMPED',32,480))+T(200,550,year,56,201)+T(800,550,number(o.n),57,273,'mono')
}
function book(d,o,stub){
 const raffle=d.id==='benefit-book',w=stub?540:1260
 return frame(w,600)+(stub?T(270,114,raffle?'DRAW STUB':'BOOK STUB',57,417,'serif')+M(120,160,rides[d.motif]())+T(270,480,number(o.n),65,289,'mono'):T(630,114,o.company.toUpperCase(),57,960)+M(72,183,rides[d.motif](),1.26)+T(837,297,d.title.toUpperCase(),102,696,'serif')+T(830,395,raffle?'RETAIN FOR THE DRAWING':'VALID FOR ONE RIDE',42,620)+L('M70 465H1190',4)+T(630,544,number(o.n),62,277,'mono'))
}
function back(k,w,h,o){
 if(k==='dates')return frame(w,h)+T(525,130,'EVENT DATES',62,573,'serif')+T(152,260,'FROM',39,145)+T(152,409,'THRU',39,145)+L('M250 265H967M250 414H967',3)+T(525,526,o.company,35,531)
 if(k==='blank')return ''
 if(k.startsWith('back-')){
  let index='abcd'.indexOf(k.at(-1))
  return G('scale('+w/600+' '+h/300+')',frame(600,300)+rep(2,i=>G('translate('+(i?460:140)+' 150)',rep(16,j=>G('rotate('+j*11.25+')','<ellipse rx="106" ry="'+(27+index*9)+'" fill="none" stroke="currentColor" stroke-width="1.7"/>'))))+C(300,150,78,4)+C(300,150,71,2)+M(215,94,rides[['star','wheel','tent','bow'][index]](),.565))
 }
 if(['contact','address','draw','entry'].includes(k)){
  const fields={contact:['NAME','PHONE'],address:['NAME','ADDRESS','PHONE'],draw:['NAME','EMAIL','PHONE'],entry:['NAME','PHONE','EMAIL','SELLER']}[k]
  return frame(w,h)+fields.map((s,i)=>{let y=(i+1)*(h-24)/(fields.length+1)+26;return T(81,y,s,21,82)+L('M139 '+y+'H'+(w-43),1.8)}).join('')+(k==='entry'?T(w/2,76,number(o.n),35,154,'mono'):'')
 }
 const title=k==='staff'?'CREW INFORMATION':k==='punch'?'GATE CHECK':'PASS CONDITIONS'
 return frame(w,h)+T(w/2,112,title,55,591,'serif')+L('M80 145H970',3)+(k==='punch'?rep(7,i=>C(148+i*126,314,51,3)+T(148+i*126,329,'MTWTFSS'[i],37,32)):k==='staff'?['DEPARTMENT','SUPERVISOR','CONTACT'].map((s,i)=>T(196,245+i*106,s,27,218)+L('M330 '+(245+i*106)+'H944',2)).join(''):['Present this card at the gate.','Valid for the marked dates only.','Keep your pass for re-entry.'].map((s,i)=>T(525,245+i*82,s,43,Math.min(806,s.length*23),'script')).join(''))+T(525,526,o.company,35,531)
}
const defaults={company:'Midway Amusements',person:'',year:1996,n:null,ink:'#15191c',paper:'#fff',seed:96}
function design(d,opts={},flip=false,part='all'){
 const o={...defaults,...opts},k=o.reverse||d.reverse
 if(d.format==='band'){
  const seal=rep(7,i=>L('M'+(i*42+20)+' 30l20 35-20 35 20 35-20 35 20 35-20 35',3))
  if(flip)return M(2670,0,seal+T(152,278,'PEEL',24,104))
  return seal+L('M349 15V285M2560 15V285',4)+M(415,52,rides.wheel())+T(1540,115,o.company.toUpperCase(),98,1300,'serif')+T(1540,240,((o.group||'')+' '+d.title).trim().toUpperCase(),96,1030)+rep(2,i=>M(825+i*1460,150,starrow(0,0,40)))+T(2770,172,number(o.n),77,349,'mono')
 }
 if(d.format==='pass')return flip?back(k,1050,600,o):pass(d,o)
 if(d.format==='book'){
  const s=flip?back(k,540,600,o):book(d,o,true),t=flip?back(k==='entry'?'blank':k,1260,600,o):book(d,o,false)
  if(part!=='all')return part==='stub'?s:t
  if(flip&&!t&&!s)return ""
  return flip?t+M(1260,0,s):s+M(540,0,t)
 }
 let a=flip?back(k,600,300,o):face(d,o)
 if(d.format!=='double')return a
 let b=flip?(k==='draw'?back('back-b',600,300,o):''):face(d,o,true)
 if(flip&&!a&&!b)return ''
 return part==='stub'?a:part==='keep'?b:a+M(0,300,b)
}
function dims(d,part='all'){return part==='all'?[d.width,d.height]:d.format==='book'?[part==='stub'?540:1260,600]:[600,300]}
function perf(w,h,x,y){return P('M'+x+' '+y+'l'+w+' '+h,'stroke="#22170e" opacity=".7" stroke-width="2.5" stroke-dasharray="11 5"')}
function edge(x,y,X,Y,seed,rough){
 if(!rough)return "L"+X+" "+Y
 let n=Math.hypot(X-x,Y-y),v=X===x,r=seed>>>0
 function rnd(){r=(Math.imul(r,1664525)+1013904223)>>>0;return r/4294967296}
 const out=[]
 for(let i=0;i<=n;i+=2){
  let a=rough&&i>2&&i<n-2?(rnd()-.5)*(i%16>=10?13:1.3):0
  out.push(v?[x+a,Math.min(y,Y)+i]:[Math.min(x,X)+i,y+a])
 }
 if(X<x||Y<y)out.reverse()
 return out.map(p=>'L'+p.map(v=>+v.toFixed(2)).join(' ')).join('')
}
function outline(w,h,seed,sides='LR',notch=0){
 const r=notch
 return 'M'+r+' 0'+edge(r,0,w-r,0,seed+3,sides.includes('T'))+'Q'+(w-r)+' '+r+' '+w+' '+r+edge(w,r,w,h-r,seed+1,sides.includes('R'))+'Q'+(w-r)+' '+(h-r)+' '+(w-r)+' '+h+edge(w-r,h,r,h,seed+4,sides.includes('B'))+'Q'+r+' '+(h-r)+' 0 '+(h-r)+edge(0,h-r,0,r,seed,sides.includes('L'))+'Q'+r+' '+r+' '+r+' 0Z'
}
function cut(d,o,flip=false,part='all',torn=false){
 const [w,h]=dims(d,part),s=d.format==='pass',paired=d.format==='double',book=d.format==='book',seed=(o.seed||0)+Number(o.n||0)
 let sides=d.format==='band'?'TB':s?'':book?(part==='keep'?'L':part==='stub'?'R':''):d.format==='sheet'?'LTRB':'LR'
 if(paired&&part!=='all')sides+=part==='stub'?'B':'T'

 let faceShape=s?B(0,0,w,h,12):P(outline(w,h,seed+((paired||book)&&part==='keep'?1:0),torn?sides:'',book||d.format==='sheet'||d.format==='band'?0:16))
 if(flip&&torn)faceShape=faceShape.replace('<path ', '<path transform="translate('+w+' 0) scale(-1 1)" ')
 const cutline=part!=='all'?'':paired?perf(600,0,0,300):book?perf(0,600,flip?1260:540,0):''
 return '<g fill="'+o.paper+'">'+faceShape+'</g>'+design(d,o,flip,part)+cutline
}
function save(d,opts={},flip=false,part='all',torn=false,inkOnly=false){
 let o={...defaults,...opts},[w,h]=dims(d,part),margin=torn&&d.format!=='pass'?8:0
 let art=inkOnly?design(d,o,flip,part):cut(d,o,flip,part,torn)
 if(inkOnly&&art.includes('fill="'+o.paper+'"')){
  const id='knockout-'+d.id
  art='<defs><mask id="'+id+'"><g color="white" fill="white">'+art.replaceAll('fill="'+o.paper+'"','fill="black"')+'</g></mask></defs><rect width="'+w+'" height="'+h+'" mask="url(#'+id+')"/>'
 }
 return svg(w+margin*2,h+margin*2,M(margin,margin,art),o.ink)
}
return {catalog,byId,defaults,number,design,cut,save,dims,perf,outline,ridesByName,back}
})(typeof module==='undefined'?Art:require('./art.js'))
if(typeof module!=='undefined')module.exports=Press
