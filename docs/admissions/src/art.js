// Common vector primitives. Ride motifs fit 300 × 190, with no embedded canvas.
const Art=(()=>{
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''), pi=Math.PI
const group=(t,g)=>'<g transform="'+t+'">'+g+'</g>',move=(x,y,g,k=1)=>group('translate('+x+' '+y+') scale('+k+')',g)
const path=(d,props='')=>'<path d="'+d+'" '+props+'/>'
const line=(d,w=2)=>path(d,'fill="none" stroke="currentColor" stroke-width="'+w+'" stroke-linejoin="round"')
const ring=(x,y,r,w=0)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" '+(w?'fill="none" stroke="currentColor" stroke-width="'+w+'"':'')+'/>'
const box=(x,y,w,h,r=0,b=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" '+(b?'fill="none" stroke="currentColor" stroke-width="'+b+'"':'')+'/>'
const star=(x,y,r)=>path('M'+rep(10,i=>[x+Math.sin(i*pi/5)*r*(i%2?.43:1),y-Math.cos(i*pi/5)*r*(i%2?.43:1)].map(a=>+a.toFixed(2)).join(',')+' ')+'Z')
const horse=path('M0 24Q5 12 11 16L22 15 26 6 33 0 33 5 39 10 38 14 32 12 30 21 37 21 41 28 39 30 34 24 28 26 34 33 31 34 22 26 14 25 7 34 4 34 9 25 5 29 0 30 5 25 7 19Q4 22 0 24Z')
const flag=(x,y)=>move(x,y,path('M0 0V-23L27 -16 2 -11V0Z'))
const mirror=g=>g+group('translate(300 0) scale(-1 1)',g)
const rail='M4 126Q46 118 89 48C133 -19 165 49 201 95Q235 140 296 65'
const motifs={
 carousel:()=>flag(150,27)+path('M16 76Q102 55 150 22Q198 55 284 76ZM15 80H285V88H15ZM25 166H275L284 177H16Z')+
 rep(10,i=>move(15+27*i,89,path('M0 0H27Q13 20 0 0')))+box(142,93,16,75)+
 rep(6,i=>move(26+i*42,98,line('M17 0V69',3)+move(0,i%2?23:8,horse,.93))),
 wheel:()=>ring(150,84,74,5)+ring(150,84,66,2)+ring(150,84,19,4)+ring(150,84,9)+
 rep(16,i=>{let a=i*pi/8,x=150+74*Math.cos(a),y=84+74*Math.sin(a);return line('M150 84L'+x+' '+y,2)+move(x,y,line('M-7 9L0 0 7 9',1.8)+path('M-10 7H10L7 16H-7Z'))})+mirror(path('M84 178L147 81H153L99 178Z'))+box(67,175,166,6),
 coaster:()=>rep(23,i=>{let x=10+12.5*i,h=112-83*Math.exp(-(((x-123)/59)**2))-32*Math.exp(-(((x-292)/36)**2));return line('M'+x+' '+h+'V175l12 -22',2.7)})+line(rail,7)+move(0,9,line(rail,2))+box(4,174,292,6)+rep(3,i=>move(22+i*20,103-i*19,group('rotate(-43)',box(0,0,22,11,3)+ring(10,-7,5)+box(5,-4,10,7)+line('M8 -6L2 -18M12 -5L18 -18',3)))),
 swings:()=>path('M129 176L143 49H157L171 176ZM62 47L150 21 238 47 227 58H73Z')+flag(150,24)+box(114,171,72,9)+mirror(rep(4,i=>move(70+20*i,54,group('rotate(29)',line('M0 0L-8 93M0 0L9 93',2)+box(-12,92,24,6,3)+box(-9,77,7,17)+ring(-1,78,5))))),
 ship:()=>mirror(path('M42 179L146 14H154L59 179Z'))+ring(150,20,14)+move(150,20,group('rotate(-20)',line('M-82 98L0 0 82 98M0 0V111',5)+path('M-103 80Q-18 122 108 80L83 116 57 130H-52L-90 112Z')+rep(9,i=>ring(-72+i*18,85+10*Math.sin(i*pi/8),6))))+box(19,176,262,6),
 tower:()=>box(136,15,28,165,0,4)+rep(8,i=>move(0,14+20*i,line('M136 0L164 20H136L164 0',2)))+box(123,11,54,10)+box(110,46,80,10)+rep(7,i=>move(115+i*11,62,ring(0,0,5)+box(-4,5,8,19,2)+line('M-3 20V35M3 20V35',3)))+path('M89 180L137 129V144L106 180ZM211 180L163 129V144L194 180Z')+box(68,176,164,5),
 spinner:()=>box(139,85,22,93)+box(98,174,104,7)+move(150,88,rep(6,i=>group('rotate('+i*60+')',path('M-2 0L-5 -59H5L2 0Z')+rep(3,j=>move(0,-61,group('rotate('+120*j+')',box(-2,-19,4,21)+box(-11,-26,22,13,5))))))+ring(0,0,13)),
 bumper:()=>box(27,141,243,24,12)+path('M40 136Q42 85 105 86L148 117H195L202 65Q234 65 254 136ZM209 72L237 8H240L215 72Z')+path('M228 39L189 26 237 9Z')+ring(173,69,17)+line('M165 91L140 103 120 88M181 114L169 92',12)+line('M132 109L117 84M104 95L129 77',5),
 tent:()=>flag(150,30)+path('M15 97Q115 61 150 25Q185 61 285 97Z')+rep(9,i=>move(24+i*28,100,path('M0 0H26V10Q13 28 0 10Z')+(i%2?'':box(1,15,23,57))))+line('M25 110V172H275V110',4),
 balloons:()=>rep(3,i=>move(82+i*68,i===1?42:78,group('rotate('+(i-1)*18+')','<ellipse rx="32" ry="41"/>'+path('M0 40L-6 46H6Z'))+line('M0 41Q10 68 '+(68-i*68)+' '+(i===1?132:96),2))),
 bow:()=>mirror(path('M146 83Q45 5 43 51Q20 138 136 108Q64 115 35 149L84 145 91 174Q122 121 146 111ZM129 96Q49 113 59 66Z'))+box(133,75,34,43,10),
 star:()=>star(150,98,92)
}
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function label(x,y,s,size,w,kind='sans',extra=''){
 if(!s)return ''
 const family={serif:'Georgia,serif',mono:'Courier New,monospace',script:'Georgia,serif',sans:'Arial,sans-serif'}[kind]
 return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="'+family+'" font-weight="'+(kind==='script'?400:900)+'" '+(kind==='script'?'font-style="italic" ':'')+'font-size="'+size+'" '+(w?'textLength="'+w+'" lengthAdjust="spacingAndGlyphs" ':'')+extra+'>'+escape(s)+'</text>'
}
const svg=(w,h,g,ink='#151619',width=w/300,height=h/300)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'in" height="'+height+'in" viewBox="0 0 '+w+' '+h+'" color="'+ink+'" fill="currentColor">'+g+'</svg>'
function print(ride,above,below,ink){
 let name=escape(above)
 return svg(720,560,'<defs><path id="arc" d="M40 207 Q360 -92 680 207"/></defs><text font-size="65" font-family="Georgia,serif" font-weight="bold" text-anchor="middle"><textPath href="#arc" startOffset="50%" textLength="'+Math.min(640,above.length*45)+'" lengthAdjust="spacingAndGlyphs">'+name+'</textPath></text>'+move(78,108,motifs[ride](),1.88)+label(360,519,below,52,Math.min(600,below.length*35),'sans'),ink,12,9.333)
}
return {rep,group,move,path,line,ring,box,star,motifs,escape,label,svg,print}
})()
if(typeof module!=='undefined')module.exports=Art
