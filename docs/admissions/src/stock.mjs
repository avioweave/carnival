// Supply your application's THREE namespace. Each result owns its maps.
export async function makeStock(THREE, kind='pulp', {
  tint=0xffffff, repeat=[1,1], strength, left=false, flipY=true,
  base=new URL('../materials/',import.meta.url), loader=new THREE.TextureLoader()
}={}){
  const scales={pulp:.56,coupon:.45,card:.33,band:.42,edge:.74,cloth:.75}
  if(!Object.hasOwn(scales,kind)) throw new Error('Unknown stock '+kind)
  const edge=kind==='edge'
  const names=['color','normal','roughness','height',...(edge?['alpha']:[])]
  const textures=await Promise.all(names.map(async key=>{
    const tex=await loader.loadAsync(new URL(kind+'-'+key+'.png',base).href)
    tex.name=kind+'-'+key
    tex.wrapS=edge?THREE.ClampToEdgeWrapping:THREE.RepeatWrapping
    tex.wrapT=THREE.RepeatWrapping
    tex.repeat.set(edge?(left?-1:1):repeat[0],repeat[1])
    if(edge&&left)tex.offset.x=1
    tex.colorSpace=key==='color'?THREE.SRGBColorSpace:THREE.NoColorSpace
    tex.flipY=flipY
    tex.needsUpdate=true
    return tex
  }))
  const [map,normalMap,roughnessMap,height,alphaMap]=textures
  const k=strength??scales[kind]
  const mat=new THREE.MeshStandardMaterial({name:'Midway '+kind,color:tint,map,roughnessMap,
    metalness:0,roughness:1,normalMap,normalScale:new THREE.Vector2(edge&&left?-k:k,flipY?k:-k),
    side:THREE.DoubleSide,...(edge?{alphaMap,alphaTest:.48,alphaToCoverage:true}:{})})
  return {material:mat,height,dispose(){mat.dispose();textures.forEach(t=>t.dispose())}}
}
