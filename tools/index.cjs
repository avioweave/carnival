const fs=require('fs'),{parse}=require('marked')
const cat=require('../catalog.json'),read=p=>fs.readFileSync(p,'utf8')
const routes=Object.fromEntries(cat.filter(x=>x.capacity).map(x=>[x.id,JSON.parse(read('data/'+x.id+'.json'))]));const pages={}
for(const p of ['SIM','SITE','SOURCES','SWINGS',...cat.map(x=>'pages/'+x.id)]){
pages[p]=parse(read(p+'.md')).replaceAll('../','').replace(/href="([^"]+)\.md"/g,'href="#$1"').replace('href="#README"','href="#home"')
}
let s=`<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>AvioWeave Carnival</title>
<style>
*{box-sizing:border-box}body{background:#051424;color:#f0f6ff;font:16px/1.58 system-ui;margin:0}main,header{max-width:1120px;margin:auto;padding:0 18px}header{display:flex;gap:18px;align-items:center;flex-wrap:wrap;padding-block:15px}header a:first-child{margin-right:auto;font-weight:800;color:white;font-size:20px}a{color:#61e0ed;text-decoration:none}a:hover{text-decoration:underline}img{width:100%;display:block;border-radius:10px}.hero{max-width:860px;margin:auto}nav{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:20px 0;position:sticky;top:0;background:#051424}button,input{font:inherit;background:#11314b;border:1px solid #34516b;color:white;border-radius:7px;padding:6px 12px}input{min-width:160px;flex:1}button{cursor:pointer}button.on{background:#6ce4d8;color:#051424}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(295px,100%),1fr));gap:20px;padding-bottom:55px}section a{background:#0d263e;border-radius:12px;overflow:hidden;padding-bottom:15px}section a strong,section a span{display:block;margin:5px 16px}section a strong{font-size:21px;color:#fff;margin-top:14px}span{color:#abc4db}article{max-width:800px;margin:0 auto 70px}article h1{line-height:1.1}article h2{margin-top:1.7em;color:#f8c66e}blockquote{border-left:3px solid #eabb72;padding-left:17px;margin:16px 0;color:#afc6d8}table{border-collapse:collapse;display:block;overflow:auto}td,th{padding:8px;border:1px solid #31516a;text-align:left}th{background:#133149}code{overflow-wrap:anywhere}small{color:#f8c66e;margin-left:16px}
</style>
<header><a href="#home">Avio<span style="color:#34cffc">Weave</span> / Carnival</a><a href="#SWINGS">Chain swings</a><a href="#SITE">Power & site</a><a href="#SIM">Scene data</a><a href="#SOURCES">Sources</a></header>
<main><div id="home"><img class=hero src="cover.jpg" alt="Carnival at sunset"><nav></nav><section></section></div><article></article></main>
<script>
const cat=${JSON.stringify(cat)},pages=${JSON.stringify(pages)},q=s=>document.querySelector(s)
const routes=${JSON.stringify(routes)}
${read('tools/paths.js')}
let filter='All',scroll=0
for(let n of ['All','Rides','Games','Food','Grounds']){
let b=document.createElement('button');b.textContent=n;b.onclick=()=>{filter=n;render()};q('nav').append(b)}
q('nav').insertAdjacentHTML('beforeend','<input type=search placeholder="Find a name or ride type" aria-label="Search">')
q('input').oninput=render
function render(){
document.querySelectorAll('button').forEach(b=>b.className=b.textContent===filter?'on':'')
let items=cat.filter(x=>(filter==='All'||x.category===filter)&&(x.name+' '+x.alias+' '+x.id).toLowerCase().includes(q('input').value.trim().toLowerCase()))
q('section').innerHTML=items.map(x=>'<a href="#pages/'+x.id+'"><img loading="lazy" style="aspect-ratio:2/1" alt="" src="art/'+x.id+'.webp"><strong>'+x.name+'</strong><span>'+x.alias+'</span><small>'+x.category+(x.tickets?' · '+x.tickets+' tickets':'')+'</small></a>').join('')||'Try another name or category.'}
function show(){let page=pages[location.hash.slice(1)]
if(!q('#home').hidden&&page)scroll=window.scrollY
q('#home').hidden=!!page;q('article').innerHTML=page?'<a href="#home">← Midway</a>'+page:''
if(page)preview(location.hash.slice(1));window.scrollTo(0,page?0:scroll)}
render();show();onhashchange=show</script></html>`
for(const id of Object.keys(routes)){
const svg=read('svg/'+id+'-map.svg').replace(/<polyline .*?\/>/g,'').replace('Unit 1 route','Selected route')
s=s.replace('svg/'+id+'-map.svg','data:image/svg+xml;base64,'+Buffer.from(svg).toString('base64')+'#-map.svg')
}
fs.writeFileSync('index.html',s)
