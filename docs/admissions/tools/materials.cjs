const sharp=require('sharp'),fs=require('fs')
;(async()=>{
const n=1024,N=n*n,tau=2*Math.PI,clamp=v=>Math.max(0,Math.min(255,Math.round(v))),idx=(x,y)=>(x&1023)+((y&1023)<<10)
let seed=773,rand=()=>((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296
let sheets={},papers={}
const source=await sharp('materials/source.png').resize(1152,1152).greyscale().raw().toBuffer()
for(let key of ['pulp','coupon','card','cloth','edge','band']){
 const edge=key==='edge',cloth=key==='cloth',relief={pulp:1,coupon:.7,card:.48,cloth:1,band:.84,edge:1.2}[key]
 const h=new Float32Array(N),f=new Float32Array(N),alpha=Buffer.alloc(N,255)
 for(let j=0;j<(edge?65000:32000);j++){
  let x=rand()*n,y=rand()*n,a=edge?(rand()-.5)*1.7:rand()*tau,l=4+rand()*(key==='band'?112:edge?76:31),c=(rand()-.49)*48,dr=(rand()-.5)*.032
  for(let k=0;k<l;k++){
    let t=c*Math.sin(Math.PI*k/l),i=Math.floor(x),b=Math.floor(y),u=x-i,v=y-b
    f[idx(i,b)]+=t*(1-u)*(1-v);f[idx(i+1,b)]+=t*u*(1-v);f[idx(i,b+1)]+=t*v*(1-u);f[idx(i+1,b+1)]+=t*u*v
    x+=Math.cos(a);y+=Math.sin(a);a+=dr
  }
 }
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  let i=y*n+x,a=.5+.5*Math.cos(Math.PI*Math.min(x/128,1)),b=.5+.5*Math.cos(Math.PI*Math.min(y/128,1))
  function row(Y){return source[Y*1152+x]*(1-a)+(a?source[Y*1152+x+n]*a:0)}
  const q=row(y)*(1-b)+(b?row(y+n)*b:0)
  let u=x*tau/16,v=y*tau/32
  const jersey=34*Math.cos(u+1.5*Math.sin(v))+15*Math.sin(2*v+.8*Math.sin(u))+9*Math.sin(5*u+3*v)
  h[i]=cloth?jersey+f[i]*.35+14*(rand()-.5):relief*(f[i]+(q-232)*1.36+11*(rand()-.5))
  if(edge){
    const limit=760+32*Math.sin(2*v)+22*Math.cos(v*3)+68*Math.sin(v/8)+.71*f[i]+(rand()-.5)*29
    alpha[i]=clamp(128+(limit-x)*48)
  }
 }
 let color=Buffer.alloc(N*3),normal=Buffer.alloc(N*3),rough=Buffer.alloc(N),height=Buffer.alloc(N),lit=Buffer.alloc(N*3)
 for(let i=0;i<N;i++){
  let x=i%1024,y=i>>10,d=h[i],u=(h[idx(x-1,y)]-h[idx(x+1,y)])*.013,v=(h[idx(x,y+1)]-h[idx(x,y-1)])*.013,t=127/Math.hypot(1,u,v)
  let q=222+d*(cloth?.44:.84)
  color.set([clamp(q+6),clamp(q+3),clamp(q-4)],i*3)
  normal.set([clamp(128+t*u),clamp(128+t*v),clamp(128+t)],i*3)
  rough[i]=clamp(({pulp:210,coupon:190,card:160,band:184,cloth:220,edge:219}[key])-d*.98)
  height[i]=clamp(128+d*1.9)
  let l=clamp(q*(.49+(1.4*v-1.4*u+.46)*t/127))
  lit.set(alpha[i]>127?[l,l*.973,l*.91]:[24,55,52],3*i)
 }
 sheets[key]={}
 for(const [name,data] of Object.entries({color,normal,roughness:rough,height,...(edge?{alpha}:{}),lit})){
  const channels=data.length/N,im=sharp(data,{raw:{width:n,height:n,channels}})
  if(name!=='lit')await im.clone().png().toFile('materials/'+key+'-'+name+'.png')
  const uri=async s=>'data:image/webp;base64,'+(await s.webp({quality:94}).toBuffer()).toString('base64')
  sheets[key][name]=await uri(im.clone().extract({left:edge?535:260,top:210,width:448,height:448}))
  if(name==='lit')papers[key]=await uri(im.clone().resize(512))
 }
}
fs.writeFileSync('src/paper.js','const papers='+JSON.stringify(papers)+',maps='+JSON.stringify(sheets)+';')
})()
