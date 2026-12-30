function preview(pageId){
 const ride=routes[pageId.split('/')[1]]
 if(!ride)return
 const img=q('article img[src$="-map.svg"]')
 if(!img)return
 const wrap=document.createElement('div');wrap.style.cssText='position:relative;line-height:0'
 img.parentElement.before(wrap);wrap.append(img)
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('viewBox','0 0 800 449');svg.style.cssText='position:absolute;inset:0;width:100%;height:100%'
 wrap.append(svg)
 const ui=document.createElement('div')
 ui.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#0e2e48;padding:12px;border-radius:10px;margin:12px 0'
 ui.innerHTML='<label>Place <select style="font:inherit;padding:5px">'+ride.paths.map((p,i)=>'<option value="'+i+'">'+p.seat+'</option>').join('')+'</select></label><button id="enter">Board</button><button id="exit">Leave</button><button id="play">Play path</button><output></output><input aria-label="Walk progress" type="range" min="0" max="100" value="0" style="width:100%;flex-basis:100%">'
 wrap.before(ui)
 const pick=ui.querySelector('select'),slider=ui.querySelector('input'),play=q('#play')
 let way='enter',frame=0,route
 function draw(){
   const {x,y}=route.getPointAtLength(route.getTotalLength()*slider.value/100)
   svg.lastChild.setAttribute('transform','translate('+x+' '+y+')')
 }
 function pause(){cancelAnimationFrame(frame);play.textContent='Play path';frame=0}
 function renderPath(){
   pause();slider.value=0
   const p=ride.paths[pick.value],color=way==='enter'?'#4ee0d0':'#ffc461'
   q('#enter').className=way==='enter'?'on':'';q('#exit').className=way==='exit'?'on':''
   ui.querySelector('output').textContent='Group '+p.batch+' / '+ride.groups.length+' · Unit '+p.unit
   svg.innerHTML='<polyline points="'+p[way].join(' ')+'" fill="none" stroke="'+color+'" stroke-width="5" stroke-linejoin="round"/><g><circle r="11" stroke="#051424" stroke-width="3" fill="#fff"/><circle r="5" fill="#f45855"/></g>'
   route=svg.firstChild;draw()
 }
 pick.onchange=renderPath;q('#enter').onclick=()=>{way='enter';renderPath()};q('#exit').onclick=()=>{way='exit';renderPath()}
 slider.oninput=()=>{pause();draw()}
 play.onclick=()=>{
   if(frame)return pause()
   if(+slider.value>=100)slider.value=0
   play.textContent='Pause'
   const begin=performance.now()-slider.value*42
   function tick(n){
     if(!ui.isConnected)return
     slider.value=Math.min(100,(n-begin)/42);draw()
     if(+slider.value<100)frame=requestAnimationFrame(tick);else pause()
   }
   frame=requestAnimationFrame(tick)
 }
 renderPath()
}
