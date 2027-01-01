'use strict'
;(()=>{
const {svg,rep,group:G,move:M,box:B,path:P,line:L,ring:C,label:T,escape:E,star:S,motifs}=Art
const $=id=>document.getElementById(id),formats={roll:'Single rolls',double:'Double rolls',book:'Booklets',sheet:'Tear sheets',pass:'Passes',band:'Wristbands',shirt:'Crew shirts',lab:'Materials'}
const colors=['#ed453e','#ffd162','#73bbef','#93daba','#f7a5b7','#faf4de','#b9a6de']
const reverses={blank:'Unprinted',contact:'Name + phone',address:'Name, address + phone',draw:'Name, email + phone',entry:'Raffle entry form',terms:'Entry conditions',staff:'Crew information',dates:'Event date range',punch:'Weekday gate check','back-a':'Star medallion','back-b':'Wheel engraving','back-c':'Sunburst tent','back-d':'Ribbon rosette'}
const rides=['Carousel','Ferris wheel','Roller coaster','Chair swings','Pirate ship','Drop tower','Scrambler','Bumper car']
const option=(a,b)=>'<option value="'+a+'">'+b+'</option>'
let mode='roll',used=0,last=null,flip=false,separate=false,shirt=false,sequence=0
const now=()=>Math.min(999999999999,Math.max(0,Math.trunc(+$('serial').value||0))),get=()=>Press.byId[$('design').value]
const stock=()=>$('paper').value,ink=()=>$('ink').value
const opts=n=>({group:$('group').value,company:$('company').value,year:$('year').value,person:$('person').value,n:$('numbered').checked?n:null,seed:+$('seed').value||0,paper:stock(),ink:ink(),reverse:$('reverse').value})
const photo=(s,k)=>{if(!$('texture').checked)return s;let id='paper'+sequence++
 const defs='<defs><pattern id="'+id+'" patternUnits="userSpaceOnUse" width="440" height="440"><image width="440" height="440" href="'+papers[k]+'"/></pattern></defs>'
 return s.replace('>',()=>'>'+defs).replace(/<g fill="(#[a-fA-F0-9]+)">(<(?:path|rect) [^>]+\/>)/g,(all,c,shape)=>'<g fill="'+c+'">'+shape+'<g opacity=".47" style="mix-blend-mode:multiply" fill="url(#'+id+')">'+shape+'</g>')}
function roll(color,i,pair,detail=false){
 const id='wrap'+i,d=get(),h=d.height,R=370,Y=145,D=h*.936
 const ell=(r,y,fill)=>'<ellipse cx="395" cy="'+y+'" rx="'+r+'" ry="'+r*.35+'" fill="'+fill+'"/>'
 const x=a=>395+R*Math.sin(a), y=a=>Y+R*.35*Math.cos(a)
 const shape='M25 145v'+D+'a370 129.5 0 0 0 740 0V145Z'
 const art=rep(3,j=>M((j-1)*600-300,0,Press.design(d,{...opts(now()+j),paper:color},flip)+(pair?Press.perf(600,0,0,300):'')+Press.perf(0,h,0,0)))
 const defs='<defs><linearGradient id="'+id+'shade">'+['0:.56','12:.21','30:.03','56:0','84:.23','100:.64'].map(s=>{let [p,t]=s.split(':');return '<stop offset="'+p+'%" stop-color="#211008" stop-opacity="'+t+'"/>'}).join('')+'</linearGradient><linearGradient id="'+id+'face" x2=".77" y2="1"><stop stop-color="#fff9e2" stop-opacity=".38"/><stop offset="1" stop-color="#452008" stop-opacity=".18"/></linearGradient><g id="'+id+'art">'+art+'</g></defs>'
 const count=detail?180:46
 const wrap=rep(count,j=>{
  const a=Math.PI*(j/count-.5),b=a+Math.PI/count,dx=x(b)-x(a),dy=y(b)-y(a),w=R*(b-a)
  return G('matrix('+[dx/w,dy/w,0,.936,x(a),y(a)].join(' ')+')','<svg width="'+(w+1.6)+'" height="'+h+'" viewBox="'+[a*R,0,w+1.6,h].join(' ')+'" overflow="hidden"><use href="#'+id+'art"/></svg>')
 })
 const top=ell(R,Y,color)+rep(93,j=>'<ellipse cx="395" cy="145" rx="'+(101+j*2.9)+'" ry="'+(101+j*2.9)*.35+'" fill="none" stroke="'+(j%3?'#3a1d0c':'#fffde9')+'" stroke-width="'+(j%6?1:2)+'" opacity=".33"/>')+ell(R,Y,'url(#'+id+'face)')+ell(100,Y,'#d9ac75')+ell(87,Y,'#482810')+ell(82,Y+4,'#80512d')+ell(72,Y+8,'#342118')
 return svg(790,D+304,defs+P(shape,'fill="'+color+'"')+wrap+P(shape,'fill="url(#'+id+'shade)"')+top,ink(),5,(D+304)/158)
}
function run(d,n,count,rev=false,preview=false){
 const w=d.width,h=d.height
 const g=rep(count,i=>{
  const idx=rev?count-1-i:i
  return M(w*i,0,Press.cut(d,opts(n+idx),rev))+(i?Press.perf(0,h,i*w,0):'')
 })
 const s=svg(w*count,h,g,ink())
 return preview?photo(s,d.stock):s
}
function sheet(d,n,count,rev=false,preview=false){
 const s=svg(1800,1200,rep(12,i=>{
  let row=Math.floor(i/3),col=rev?2-i%3:i%3
  if(count===12)return i?'':T(900,600,'SHEET COMPLETE',74,740,'serif','fill="#fff7de"')
  if(i<count)return ''
  return M(col*600,row*300,Press.cut(d,opts(n+i),rev,'all',i===count&&count>0)+(col?Press.perf(0,300,0,0):'')+(row?Press.perf(600,0,0,0):''))
 }),ink())
 return preview?photo(s,d.stock):s
}
function booklet(d,n){
 let stack=rep(10-used,i=>M(0,(10-used-i)*6,B(0,0,1890,600,2)+L('M0 600H1890',4)))
 let g='<g fill="'+stock()+'">'+stack+'</g>'+B(0,0,90,600)+'<g fill="'+stock()+'">'+B(2,1,85,598)+'</g>'+rep(2,i=>M(39,84+336*i,'<g fill="#afa99b">'+B(0,0,11,99,3)+'</g>'+L('M2 0V99',2)))
 if(flip)g=G('translate(1890 0) scale(-1 1)',g)
 if(used<10)g+=M(flip?0:90,0,Press.cut(d,opts(n),flip))
 else g+=M(flip?1260:90,0,Press.cut(d,opts(n-1),flip,'stub',true))
 return photo(svg(1900,670,g,ink()),d.stock)
}
function card(d,n){
 const g=rep(8,i=>'<g fill="'+stock()+'">'+B(2,5*(8-i),1050,600,12)+'<rect x="2" y="'+(5*(8-i))+'" width="1050" height="600" rx="12" fill="none" stroke="#352d2080" stroke-width="2"/></g>')
 return photo(svg(1060,649,g+M(2,0,Press.cut(d,opts(n),flip)),ink()),d.stock)
}
function shirtArt(){
 return Art.print($('ride').value,$('words').checked?$('company').value.toUpperCase():'',$('words').checked?$('lower').value.toUpperCase():'',ink())
}
function chest(){
 return svg(300,228,motifs[$('ride').value]()+($('words').checked?T(150,217,$('company').value.toUpperCase(),22,276,'serif'):''),ink(),3.5,2.66)
}
function tee(){
 const cut='M290 43Q380 98 470 43L590 79 742 239 622 344 557 281 572 693Q380 715 188 693L203 281 138 344 18 239 170 79Z'
 const defs='<defs><linearGradient id="fabric"><stop stop-opacity=".35"/><stop offset=".32" stop-opacity=".03"/><stop offset=".6" stop-color="white" stop-opacity=".12"/><stop offset="1" stop-opacity=".38"/></linearGradient><pattern id="knit" patternUnits="userSpaceOnUse" width="330" height="330"><image href="'+papers.cloth+'" width="330" height="330"/></pattern></defs>'
 const piece=back=>P(cut,'fill="'+stock()+'"')+P(cut,'fill="url(#knit)" opacity=".32" style="mix-blend-mode:multiply"')+P(cut,'fill="url(#fabric)"')+'<g opacity=".42">'+(back?L('M282 45Q380 130 478 45',6):P('M290 43Q380 90 470 43Q380 201 290 43Z')+L('M277 43Q380 226 483 43',6))+L('M190 674Q380 696 570 674M33 225L151 331M727 225L609 331M203 281Q207 202 169 80M557 281Q550 202 590 80',4)+'</g>'+(back?M(219,147,shirtArt().replace(/<svg [^>]+>/,'<svg width="322" height="251" viewBox="0 0 720 560" color="'+ink()+'" fill="currentColor">').replaceAll('arc','rearArc')):M(419,198,chest().replace(/<svg [^>]+>/,'<svg width="100" height="76" viewBox="0 0 300 228" color="'+ink()+'" fill="currentColor">')))+T(380,760,back?'BACK':'FRONT',29,109,'sans','fill="#fff4d6"')
 return svg(1520,790,defs+piece(false)+M(760,0,piece(true)),'#07171f')
}
function preview(d,o,which,part,torn){
 return photo(Press.save(d,o,which,part,torn),d.stock)
}
const cap=(s,text)=>'<figure>'+s+'<figcaption>'+E(text)+'</figcaption></figure>'
function download(file,svg){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));a.download=file+'.svg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function action(label,file,getSvg){
 const btn=document.createElement('button');btn.textContent=label;btn.onclick=()=>download(file,getSvg());$('actions').append(btn)
}
let layer='lit'
function inspect(){
 const tex=maps[$('substrate').value]
 if(!tex[layer])layer='lit'
 const titles={lit:'Angled light',normal:'Normal',height:'Height',color:'Base color',roughness:'Roughness',alpha:'Opacity'}
 $('mapgrid').innerHTML=Object.keys(tex).reverse().map(k=>'<button class="'+(k===layer?'active':'')+'" data-map="'+k+'"><img src="'+tex[k]+'">'+titles[k]+'</button>').join('')
 $('large').style.backgroundImage='url('+tex[layer]+')'
 $('large').style.backgroundSize=100*$('zoom').value+'% auto'
 $('large').style.backgroundPosition='center'
}
$('mapgrid').onclick=e=>{const btn=e.target.closest('button');if(btn){layer=btn.dataset.map;inspect()}}
$('large').onpointermove=e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.backgroundPosition=(e.clientX-r.left)/r.width*100+'% '+(e.clientY-r.top)/r.height*100+'%'}
function paint(){
 if(mode==='lab')return inspect()

 const d=get(),n=now(),isRoll=['roll','double'].includes(mode),pair=mode==='double'||mode==='book',pass=mode==='pass'
 $('palette').innerHTML=(shirt?['#184697','#16282c','#9d2921','#307150','#ded5b8','#ffffff']:colors).map((c,i)=>'<button title="'+c+'" aria-label="Use '+c+'" data-color="'+c+'" class="'+(stock()===c?'on':'')+'" style="background:'+c+'"></button>').join('')
 $('rack').hidden=!isRoll;$('rack').innerHTML=isRoll?colors.slice(0,5).map((c,i)=>'<button aria-label="Choose '+['red','gold','blue','green','pink'][i]+' roll" class="'+(c===stock()?'on':'')+'" data-color="'+c+'">'+roll(c,i,pair)+'</button>').join(''):''
 $('mode').textContent=shirt?'SCREEN PRINT':({roll:'SINGLE  /  CONNECTED STRIP',double:'DOUBLE  /  MATCHED PAIRS',book:'STAPLED  /  10 LEAVES',sheet:'PERFORATED  /  12 UP',band:'WRISTBANDS  /  ADHESIVE SEAL',pass:'PASS DESK  /  CARD STOCK'})[mode]
 $('status').textContent=shirt?'ONE INK':(mode==='book'||mode==='sheet'?((mode==='book'?10:12)-used)+' LEFT':used+' ISSUED')+'  ·  '+(flip?'BACK':'FRONT')
 $('stage').className=shirt?'shirt':pass?'passes':mode
 $('stage').innerHTML=shirt?tee():mode==='band'?photo(svg(3000,1200,rep(4,j=>M(0,j*300,Press.cut(d,opts(n+j),flip)+(j?Press.perf(3000,0,0,0):''))),ink()),'band'):isRoll?run(d,n,3,flip,true):pass?card(d,n):mode==='book'?booklet(d,n):sheet(d,n-used,used,flip,true)
 $('issue').hidden=$('flip').hidden=$('reset').hidden=shirt
 $('issue').textContent=(mode==='book'&&used>=10||mode==='sheet'&&used>=12)?'Load next '+(mode==='book'?'book':'sheet'):pass?'Issue pass':pair?'Tear pair':'Tear one'
 $('flip').textContent=flip?'Show front':'Turn over'
 $('split').hidden=!pair
 $('split').textContent=separate?'Show joined':'Separate pair'
 $('actions').replaceChildren()
 if(shirt){
  $('title').textContent=rides[$('ride').selectedIndex];$('eyebrow').textContent='INK ARTWORK'
  $('proof').innerHTML='<div style="max-width:460px;width:100%;background:'+stock()+'">'+shirtArt()+'</div>'
  action('Chest SVG','chest-'+$('ride').value,chest);action('Back SVG','crew-'+$('ride').value,shirtArt);action('Save silhouette',$('ride').value,()=>svg(300,190,motifs[$('ride').value](),ink()))
  $('note').textContent='The print SVG has a transparent background. The garment is a preview only.';$('spec').textContent='Choose a ride, garment and ink. Turn off lettering to use your own type.';return
 }
 const value=last??n,o=opts(value),id=d.id+'-'+(Press.number(o.n)||'plain'),torn=last!=null&&!pass
 $('spec').textContent=(d.width/300)+' × '+(d.height/300)+' in  ·  '+({band:'Paper wristband',pulp:'Fibrous roll stock',coupon:'Uncoated coupon paper',card:'Heavy pass card'})[d.stock]+'. '+(d.id==='midway'?'Based on the three red tickets from July 1996.':pair?'The entry and claim share a single serial.':'')
 $('title').textContent=d.title+(o.n===null?'':'  ·  '+Press.number(o.n))
 $('eyebrow').textContent=last==null?'NEXT '+(pass?'CARD':'TICKET'):pass?'ISSUED CARD':'TORN FROM STOCK'
 $('proof').classList.toggle('bands',mode==='band')
 $('proof').innerHTML=''
 for(let part of separate&&pair?['stub','keep']:['all']){
  const label=part==='all'?'':part==='stub'?'STUB · ':'KEEP · '
  for(let rev of [false,true]){
   const side=rev?'back':'front',blank=rev&&!Press.design(d,o,true,part)
   $('proof').innerHTML+=cap(preview(d,o,rev,part,torn||separate),label+side.toUpperCase()+(blank?' · BLANK':''))
   action((part==='all'?'':part+' ')+side+' SVG',id+'-'+part+'-'+side,()=>Press.save(d,o,rev,part,torn||separate))
  }
 }
 if(isRoll)action('Roll SVG',id+'-roll',()=>roll(stock(),0,mode==='double',true))
 if(isRoll)action('Strip SVG',id+'-strip',()=>run(d,n,3,flip))
 if(mode==='band')action('Band sheet SVG',id+'-bands',()=>svg(3000,1200,rep(4,j=>M(0,j*300,Press.cut(d,opts(n+j),flip)+(j?Press.perf(3000,0,0,0):''))),ink()))
 if(mode==='sheet')action('Sheet SVG',id+'-sheet',()=>sheet(d,n-used,0,flip))
 if(mode==='book')action('10 leaves SVG',id+'-book',()=>svg(3600,3000,rep(10,i=>M(i%2*1800,Math.floor(i/2)*600,Press.cut(d,opts(n-used+i),flip))),ink()))
 $('note').textContent=mode==='band'?'Four adhesive wristbands per sheet. Turn over to see the release liner.':pair?'Separate the pair to inspect or save each half. '+(mode==='book'?'The short stub stays with the seller.':'The top half goes into the drawing or stays with the attendant.'):pass?'A thicker card with clean edges. Type a name or leave the line open for handwriting.':'Tear one to see the broken paper ties along its edge. Change the tear seed for another fiber pattern.'
}
function reset(){used=0;last=null;separate=false;flip=false}
function setup(){
 const d=get();reset()
 $('groupLabel').hidden=mode!=='band';$('reverseLabel').hidden=mode==='band'
 const staff=d.id.endsWith('employee'),pass=mode==='pass'
 $('signature').hidden=!staff;$('year').parentElement.hidden=!pass
 const backs=pass?['blank','terms','staff','dates','punch']:mode==='book'?['blank','entry']:['blank','contact','address','draw','back-a','back-b','back-c','back-d']
 $('reverse').innerHTML=backs.map(k=>option(k,reverses[k])).join('');$('reverse').value=d.reverse
 if(pass){$('paper').value='#fffdf5';$('ink').value=staff?'#3154a3':'#203f44'}
 paint()
}
function tab(k){
 const returnFromLab=mode==='lab'&&k===tab.last
 if(mode!=='lab')tab.last=mode
 const modeBefore=shirt?'cloth':get()?.stock
 mode=k;shirt=k==='shirt'
 $('tabs').innerHTML=Object.entries(formats).map(([id,t])=>'<button data-mode="'+id+'" class="'+(k===id?'active':'')+'">'+t+'</button>').join('')
 if(k==='lab'&&modeBefore&&maps[modeBefore])$('substrate').value=modeBefore
 $('work').hidden=$('controls').hidden=k==='lab';$('lab').hidden=$('labOptions').hidden=k!=='lab'
 if(k==='lab')return inspect()
 if(returnFromLab)return paint()
 $('ticketOptions').hidden=shirt;$('shirtOptions').hidden=!shirt;$('textureLabel').hidden=shirt;$('wearRow').hidden=shirt||mode==='pass'
 $('paletteTitle').textContent=shirt?'SHIRT COLOR':'PAPER COLOR'
 $('paper').value=({roll:colors[0],double:colors[1],sheet:colors[3],book:colors[4],band:colors[2],pass:'#fffdf5',shirt:'#184697'})[k]
 $('ink').value=shirt?'#ffffff':'#1b1817'
 if(shirt){reset();paint();return}
 $('design').innerHTML=Press.catalog.filter(d=>d.format===k).map(d=>option(d.id,d.id==='midway'?'One ticket · 1996':d.id==='employee'?'Employee · 1996':d.title+' · '+(d.group|| (d.style==='classic'?'Engraved':d.style)))).join('')
 if(k==='pass')$('design').value='employee'
 setup()
}
$('badge').innerHTML=svg(300,190,motifs.wheel(),'#ffe9ad')
$('ride').innerHTML=Press.ridesByName.map((r,i)=>option(r,rides[i])).join('')
$('tabs').onclick=e=>{if(e.target.dataset.mode)tab(e.target.dataset.mode)}
$('palette').onclick=$('rack').onclick=e=>{const b=e.target.closest('[data-color]');if(b){$('paper').value=b.dataset.color;paint()}}
$('design').onchange=setup
document.querySelectorAll('aside input,aside select:not(#design)').forEach(el=>el.oninput=()=>{if(el.id==='serial')reset();paint()})
$('historical').onclick=()=>{tab.last=null;$('year').value=1996;$('company').value='Midway Amusements';$('serial').value=223770;$('person').value='';$('numbered').checked=true;tab('roll')}
$('issue').onclick=()=>{
 if(mode==='book'&&used>=10||mode==='sheet'&&used>=12){reset();paint();return}
 if(mode==='book')separate=true;last=now();$('serial').value=last+1;used++;paint()
 $('stage').classList.remove('pop');void $('stage').offsetWidth;$('stage').classList.add('pop')
}
$('flip').onclick=()=>{flip=!flip;paint()}
$('reset').onclick=()=>{ $('serial').value=Math.max(0,now()-used);reset();paint()}
$('split').onclick=()=>{separate=!separate;paint()}
document.documentElement.style.setProperty('--grain','url('+papers.pulp+')')
tab('roll')
})()
