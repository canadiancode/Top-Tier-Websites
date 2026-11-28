// The hero object: the Top Tier mark built in voxels, assembled block by block.
// Three tiers step up like the logo, and each carries one part of a service business:
//   tier 1  a service van        (out on the job)
//   tier 2  a storefront         (looking established: Chosen)
//   tier 3  the orange top tier  with a map pin above it (Found, and Booked at the top)
// Loaded lazily from Hero.jsx so three.js never blocks the first paint.
import * as THREE from 'three'

const C = {
  paper: '#F3EEE4',
  fog: '#E4DED1',
  green: '#0B4F3A',
  green2: '#16774F',
  green3: '#2A8F64',
  orange: '#FF5B1A',
  black: '#10110E',
}

/** Deterministic pseudo-random, matching src/brand.js. */
const rand = (seed) => {
  const s = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return s - Math.floor(s)
}

/** Build the voxel list: { x, y, z, color, group } in grid units. */
function buildVoxels() {
  const v = []
  const add = (x, y, z, color, group = 'body') => v.push({ x, y, z, color, group })
  const box = (x0, x1, y0, y1, z0, z1, color, group) => {
    for (let x = x0; x < x1; x++) for (let y = y0; y < y1; y++) for (let z = z0; z < z1; z++) add(x, y, z, typeof color === 'function' ? color(x, y, z) : color, group)
  }
  const D = 6 // depth of every tier

  // The three tiers (the mark: full width, right two-thirds, right third), lighter as they climb.
  const tierTone = (base, top) => (x, y) => (y % 2 === 1 ? top : base)
  box(0, 12, 0, 2, 0, D, tierTone('#1A6B4C', '#22805A'), 'tier1')
  box(4, 12, 2, 4, 0, D, tierTone('#2B8D63', '#36A171'), 'tier2')
  box(8, 12, 4, 6, 0, D, tierTone('#E5501A', C.orange), 'tier3')

  // Tier 1 (top at y=2): a service van at the front edge, stripe along its side, windscreen forward.
  box(0, 3, 3, 5, 2, 5, (x, y) => (y === 3 ? C.orange : C.paper), 'van')
  box(0, 3, 5, 6, 2, 5, C.paper, 'van')
  box(3, 4, 3, 5, 2, 5, (x, y) => (y === 4 ? C.black : C.paper), 'van')
  for (const x of [0, 3]) for (const z of [2, 4]) add(x, 2, z, C.black, 'wheels')

  // Tier 2 (top at y=4): a storefront facing out, door, lit windows, striped awning over the front.
  box(4, 8, 4, 7, 2, 5, (x, y, z) => {
    if (z === 4 && x === 5 && y < 6) return C.black // door
    if (z === 4 && y === 5 && (x === 4 || x === 7)) return C.green3 // windows
    return C.paper
  }, 'shop')
  box(4, 8, 7, 8, 2, 5, C.black, 'shop') // roof line
  box(4, 8, 6, 7, 5, 6, (x) => (x % 2 === 0 ? C.orange : C.paper), 'awning')

  // Tier 3 (top, orange): a map pin hovering above it.
  const pin = ['.###.', '#####', '##o##', '#####', '.###.', '..#..', '..#..']
  pin.forEach((row, r) =>
    [...row].forEach((c, i) => {
      if (c === '.') return
      add(7.5 + i, 13.5 - r, 2.5, c === 'o' ? C.orange : C.paper, 'pin')
    }),
  )
  return v
}

export function createHeroScene(container, { reduced = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  container.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200)
  camera.position.set(-11, 17, 30)
  camera.lookAt(0, 6.6, 0)

  // Light: a warm key from the upper left, cool fill from the band's green.
  scene.add(new THREE.HemisphereLight('#FFF6EA', '#0B4F3A', 1.35))
  const key = new THREE.DirectionalLight('#FFFFFF', 1.9)
  key.position.set(-16, 28, 20)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  const sc = key.shadow.camera
  sc.left = -16
  sc.right = 16
  sc.top = 16
  sc.bottom = -16
  sc.near = 1
  sc.far = 80
  key.shadow.bias = -0.0008
  key.shadow.normalBias = 0.02
  scene.add(key)

  const world = new THREE.Group()
  scene.add(world)

  // A soft shadow catcher under the object so it sits on the band.
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.28 }))
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -0.5
  ground.receiveShadow = true
  scene.add(ground)

  const voxels = buildVoxels()
  // Centre the build on the origin.
  const cx = 5.5
  const cz = 2.5
  const geo = new THREE.BoxGeometry(0.94, 0.94, 0.94)
  const mat = new THREE.MeshLambertMaterial({ color: '#ffffff' })
  const mesh = new THREE.InstancedMesh(geo, mat, voxels.length)
  mesh.castShadow = true
  mesh.receiveShadow = true
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  const col = new THREE.Color()
  voxels.forEach((v, i) => mesh.setColorAt(i, col.set(v.color)))
  world.add(mesh)

  // Build order: tier by tier, bottom to top, so it assembles like a construction.
  const ORDER = { tier1: 0, wheels: 0.55, van: 0.7, tier2: 0.9, shop: 1.45, awning: 1.8, tier3: 1.6, pin: 2.2 }
  voxels.forEach((v, i) => {
    v.delay = ORDER[v.group] + (v.y % 2) * 0.12 + rand(i + 1) * 0.35
    v.home = new THREE.Vector3(v.x - cx, v.y, v.z - cz)
  })

  // Loose pixels drifting around the object, the same cells as the page's pixel fields.
  const loose = []
  const looseGeo = new THREE.BoxGeometry(0.6, 0.6, 0.6)
  const looseColors = [C.orange, C.paper, C.green2, C.green3]
  for (let i = 0; i < 14; i++) {
    const m = new THREE.Mesh(looseGeo, new THREE.MeshLambertMaterial({ color: looseColors[i % looseColors.length] }))
    const a = rand(i * 3 + 7) * Math.PI * 2
    const r = 8 + rand(i * 5 + 2) * 4
    m.userData = { a, r, y: 2 + rand(i * 11) * 10, s: 0.15 + rand(i * 13) * 0.25, ph: rand(i * 17) * 6 }
    m.castShadow = true
    world.add(m)
    loose.push(m)
  }

  // Fit the camera to the container.
  const VIEW = 8.6 // half-height of the view in world units
  let w = 1
  let h = 1
  const resize = () => {
    w = Math.max(1, container.clientWidth)
    h = Math.max(1, container.clientHeight)
    renderer.setSize(w, h, false)
    const aspect = w / h
    const half = aspect < 1 ? VIEW / aspect : VIEW
    camera.left = -half * aspect
    camera.right = half * aspect
    camera.top = half
    camera.bottom = -half
    camera.updateProjectionMatrix()
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(container)

  // Pointer tilts the object a little.
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  const onPointer = (e) => {
    const r = container.getBoundingClientRect()
    pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2
    pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2
  }
  window.addEventListener('pointermove', onPointer, { passive: true })

  const dummy = new THREE.Object3D()
  const easeOutBack = (t) => {
    const c1 = 1.4
    const c3 = c1 + 1
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
  }
  const BUILD = 0.7 // seconds per voxel drop
  const CYCLE = 11 // the orange top tier and the pin rebuild every CYCLE seconds

  const place = (t) => {
    voxels.forEach((v, i) => {
      let local = t - v.delay
      // After the first build, the top tier and pin lift and restack on a loop.
      if (t > 4 && (v.group === 'tier3' || v.group === 'pin')) {
        const c = (t - 4) % CYCLE
        if (c > CYCLE - 1.1) local = -((c - (CYCLE - 1.1)) / 1.1) * BUILD // lifting away
        else if (c < 2) local = c - (v.delay - ORDER[v.group]) * 0.6 // dropping back
      }
      const p = Math.min(1, Math.max(0, local / BUILD))
      const e = p <= 0 ? 0 : easeOutBack(p)
      dummy.position.copy(v.home)
      dummy.position.y += (1 - Math.min(1, e)) * 7
      if (v.group === 'pin') dummy.position.y += Math.sin(t * 1.6) * 0.25
      const s = p <= 0 ? 0.0001 : Math.min(1, 0.3 + p)
      dummy.scale.setScalar(s)
      dummy.rotation.set(0, 0, 0)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
    loose.forEach((m) => {
      const d = m.userData
      const a = d.a + t * d.s * 0.4
      m.position.set(Math.cos(a) * d.r, d.y + Math.sin(t * d.s * 2 + d.ph) * 0.8, Math.sin(a) * d.r)
      m.rotation.set(t * d.s, t * d.s * 1.3, 0)
      const appear = Math.min(1, Math.max(0, (t - 1.2 - d.ph * 0.2) / 0.8))
      m.scale.setScalar(Math.max(0.0001, appear))
    })
  }

  const BASE_ANGLE = 0.05
  const frame = (t) => {
    pointer.x += (pointer.tx - pointer.x) * 0.05
    pointer.y += (pointer.ty - pointer.y) * 0.05
    world.rotation.y = BASE_ANGLE + Math.sin(t * 0.25) * 0.18 + pointer.x * 0.22
    world.rotation.x = pointer.y * 0.05
    place(t)
    renderer.render(scene, camera)
  }

  let raf = 0
  let running = false
  let start = 0
  let elapsedBefore = 0
  const loop = (now) => {
    const t = elapsedBefore + (now - start) / 1000
    frame(t)
    raf = requestAnimationFrame(loop)
  }
  const play = () => {
    if (running || reduced) return
    running = true
    start = performance.now()
    raf = requestAnimationFrame(loop)
  }
  const pause = () => {
    if (!running) return
    running = false
    cancelAnimationFrame(raf)
    elapsedBefore += (performance.now() - start) / 1000
  }

  if (reduced) frame(6) // the finished build, standing still
  else {
    frame(0)
    play()
  }
  container.dataset.ready = 'true'

  // Only animate while visible.
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : pause()), { threshold: 0.01 })
  io.observe(container)
  const onVis = () => (document.hidden ? pause() : play())
  document.addEventListener('visibilitychange', onVis)

  return {
    destroy() {
      pause()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pointermove', onPointer)
      geo.dispose()
      mat.dispose()
      looseGeo.dispose()
      loose.forEach((m) => m.material.dispose())
      ground.geometry.dispose()
      ground.material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
