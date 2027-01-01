// Live three.js preview of the real Paper-for-Three.js stock material
// (src/stock.mjs) for the Materials tab. Wires the same cloth/edge/pulp/
// coupon/card/band PNG map sets the 2D lab already shows as flat swatches
// into an actual lit three.js scene, driven by the existing #substrate
// select -- no separate page needed, see README "Crew shirts & 3D" note.
import * as THREE from 'three'
import {makeStock} from './stock.mjs'

let renderer, scene, camera, mesh, current, ready = false

function init(mount) {
  scene = new THREE.Scene()
  scene.background = new THREE.Color(0x0c1420)
  const w = mount.clientWidth || 360
  camera = new THREE.PerspectiveCamera(32, w / 320, 0.1, 10)
  camera.position.set(0, 0, 2.5)
  renderer = new THREE.WebGLRenderer({antialias: true})
  renderer.setSize(w, 320)
  mount.replaceChildren(renderer.domElement)
  scene.add(new THREE.HemisphereLight(0xfff3df, 0x1a2230, 1.15))
  const key = new THREE.DirectionalLight(0xfff4df, 2.3)
  key.position.set(2.4, 3, 3.2)
  scene.add(key)
  const rim = new THREE.DirectionalLight(0x8fd0ff, 0.6)
  rim.position.set(-3, -1, -2)
  scene.add(rim)
  mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), new THREE.MeshStandardMaterial())
  scene.add(mesh)
  window.addEventListener('resize', () => {
    const ww = mount.clientWidth || 360
    camera.aspect = ww / 320
    camera.updateProjectionMatrix()
    renderer.setSize(ww, 320)
  })
  ready = true
  animate()
}

function animate() {
  requestAnimationFrame(animate)
  if (mesh) mesh.rotation.y += 0.008
  if (renderer) renderer.render(scene, camera)
}

const tints = {cloth: 0x254984, edge: 0xffffff, pulp: 0xed453e, coupon: 0xfaf4de, card: 0xfffdf5, band: 0x93daba}

export async function showStock(mount, kind) {
  if (!ready) init(mount)
  if (current) current.dispose()
  const opts = kind === 'edge' ? {repeat: [1, 2]} : {tint: tints[kind] ?? 0xffffff, repeat: [2, 2]}
  current = await makeStock(THREE, kind, opts)
  if (mesh.material && mesh.material.dispose) mesh.material.dispose()
  mesh.material = current.material
}
