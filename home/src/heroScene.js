// The hero object: a voxel building that keeps getting rebuilt.
// One fixed pool of blocks morphs house → apartment → commercial building → house, forever.
// Nothing ever disappears: blocks the current building doesn't need sit stacked on a supply
// pallet beside it, so every change reads as construction. Blocks lift off the pallet into the
// next building, or are taken down and stacked back. The loop is a pure function of time,
// so it repeats seamlessly. Loaded lazily from HeroObject.jsx so three.js never blocks first paint.
import * as THREE from 'three'

const C = {
  paper: '#F3EEE4',
  fog: '#E4DED1',
  green: '#0B4F3A',
  green3: '#2A8F64',
  orange: '#FF5B1A',
  orangeDeep: '#E5501A',
  black: '#10110E',
  stockA: '#2B8D63',
  stockB: '#36A171',
}

/** Deterministic pseudo-random, matching src/brand.js. */
const rand = (seed) => {
  const s = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return s - Math.floor(s)
}

/* ---------- The three buildings, as voxel lists ---------- */

/** Outer shell of a box (walls only), one layer per y. */
function shell(out, x0, x1, z0, z1, y0, y1, color) {
  for (let y = y0; y < y1; y++)
    for (let x = x0; x < x1; x++)
      for (let z = z0; z < z1; z++) {
        if (x !== x0 && x !== x1 - 1 && z !== z0 && z !== z1 - 1) continue
        out.push({ x, y, z, color: color(x, y, z) })
      }
}
/** A solid slab one block thick. */
function slab(out, x0, x1, z0, z1, y, color) {
  for (let x = x0; x < x1; x++) for (let z = z0; z < z1; z++) out.push({ x, y, z, color: color(x, y, z) })
}

// A small house: walls, door, windows, a stepped orange roof and a chimney.
function house() {
  const v = []
  shell(v, 1, 7, 2, 6, 0, 3, (x, y, z) => {
    if (z === 5 && x === 3 && y < 2) return C.black // door
    if (y === 1 && ((z === 5 && x === 5) || (x === 6 && (z === 3 || z === 4)) || (x === 1 && z === 3))) return C.green3 // windows
    return C.paper
  })
  const roof = (x, y) => ((x + y) % 2 ? C.orange : C.orangeDeep)
  slab(v, 1, 7, 2, 6, 3, roof)
  slab(v, 2, 6, 2, 6, 4, roof)
  slab(v, 3, 5, 2, 6, 5, roof)
  v.push({ x: 5, y: 5, z: 3, color: C.black }, { x: 5, y: 6, z: 3, color: C.black }) // chimney
  return v
}

// An apartment block: eight floors, window rows, a black roof and a rooftop box.
function apartment() {
  const v = []
  shell(v, 1, 6, 1, 6, 0, 8, (x, y, z) => {
    const front = z === 5
    const side = x === 5
    if (y === 0) return front && x === 3 ? C.black : C.fog // lobby + door
    const corner = (front && (x === 1 || x === 5)) || (side && (z === 1 || z === 5))
    if (corner) return C.paper
    if ((front || side) && y % 2 === 1) return front && x === 3 ? C.orange : C.green3 // windows, orange balconies
    return C.paper
  })
  slab(v, 1, 6, 1, 6, 8, () => C.black)
  slab(v, 2, 4, 2, 4, 9, () => C.orange)
  return v
}

// A commercial building: glass curtain wall, an orange entrance floor and an orange crown.
function commercial() {
  const v = []
  shell(v, 0, 7, 1, 6, 0, 10, (x, y, z) => {
    const front = z === 5
    const side = x === 6
    if (y === 0) return front && x >= 2 && x <= 4 ? C.black : C.orange // entrance
    if (y === 9) return C.orange // crown
    const col = front ? x : side ? z : x + z
    return col % 2 === 0 ? C.black : C.green3 // mullions and glass
  })
  slab(v, 0, 7, 1, 6, 10, () => C.black)
  return v
}

// Build order inside each building: bottom layer first, shuffled within a layer.
const ordered = (list) =>
  list
    .map((b, i) => ({ ...b, k: b.y + rand(i * 7 + b.x * 3 + b.z) * 0.9 }))
    .sort((a, b) => a.k - b.k)

/* ---------- Scene ---------- */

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
  camera.lookAt(0, 4.6, 0)

  scene.add(new THREE.HemisphereLight('#FFF6EA', '#0B4F3A', 1.35))
  const key = new THREE.DirectionalLight('#FFFFFF', 1.9)
  key.position.set(-16, 28, 20)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  Object.assign(key.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 90 })
  key.shadow.bias = -0.0008
  key.shadow.normalBias = 0.02
  scene.add(key)

  const world = new THREE.Group()
  scene.add(world)

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: 0.28 }))
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -2.5
  ground.receiveShadow = true
  scene.add(ground)

  // Centre the lot (x -1..12, z 0..6) on the origin.
  const CX = 5.5
  const CZ = 3
  const geo = new THREE.BoxGeometry(0.94, 0.94, 0.94)
  const mat = new THREE.MeshLambertMaterial({ color: '#ffffff' })

  // The lot: a two-layer plinth, the same greens as the brand mark's tiers.
  const lot = []
  for (let x = -1; x < 13; x++) for (let z = 0; z < 7; z++) for (const y of [-2, -1]) lot.push({ x, y, z, color: y === -1 ? '#1A6B4C' : C.green })
  const lotMesh = new THREE.InstancedMesh(geo, mat, lot.length)
  lotMesh.castShadow = true
  lotMesh.receiveShadow = true
  const col = new THREE.Color()
  const dummy = new THREE.Object3D()
  lot.forEach((b, i) => {
    dummy.position.set(b.x - CX, b.y, b.z - CZ)
    dummy.updateMatrix()
    lotMesh.setMatrixAt(i, dummy.matrix)
    lotMesh.setColorAt(i, col.set(b.color))
  })
  world.add(lotMesh)

  // Every state places the whole pool: building blocks first, the rest on the pallet.
  const STATES = [ordered(house()), ordered(apartment()), ordered(commercial())]
  const POOL = Math.max(...STATES.map((s) => s.length))
  const PALLET = { x: 8, z: 1, w: 5, d: 5 } // stock stacks on the lot beside the building
  const palletSlot = (s) => {
    const layer = Math.floor(s / (PALLET.w * PALLET.d))
    const idx = s % (PALLET.w * PALLET.d)
    return { x: PALLET.x + (idx % PALLET.w), y: layer, z: PALLET.z + Math.floor(idx / PALLET.w) }
  }
  const pos = STATES.map((list) =>
    Array.from({ length: POOL }, (_, i) => {
      // Spare blocks: the highest pool indices sit at the bottom of the pallet, so the blocks a
      // bigger building needs next are always the ones on top.
      const b = i < list.length ? list[i] : palletSlot(POOL - 1 - i)
      return new THREE.Vector3(b.x - CX, b.y, b.z - CZ)
    }),
  )
  const cols = STATES.map((list) =>
    Array.from({ length: POOL }, (_, i) => new THREE.Color(i < list.length ? list[i].color : (POOL - 1 - i) % 2 ? C.stockA : C.stockB)),
  )

  const mesh = new THREE.InstancedMesh(geo, mat, POOL)
  mesh.castShadow = true
  mesh.receiveShadow = true
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  for (let i = 0; i < POOL; i++) mesh.setColorAt(i, cols[0][i])
  world.add(mesh)

  // A few loose blocks drifting around the lot, like the page's pixel fields.
  const loose = []
  const looseGeo = new THREE.BoxGeometry(0.6, 0.6, 0.6)
  const looseColors = [C.orange, C.paper, C.stockA, C.green3]
  for (let i = 0; i < 10; i++) {
    const m = new THREE.Mesh(looseGeo, new THREE.MeshLambertMaterial({ color: looseColors[i % looseColors.length] }))
    m.userData = { a: rand(i * 3 + 7) * Math.PI * 2, r: 9 + rand(i * 5 + 2) * 3.5, y: 2 + rand(i * 11) * 10, s: 0.15 + rand(i * 13) * 0.25, ph: rand(i * 17) * 6 }
    m.castShadow = true
    world.add(m)
    loose.push(m)
  }

  // Fit the orthographic camera to the container.
  const VIEW = 8.3
  const resize = () => {
    const w = Math.max(1, container.clientWidth)
    const h = Math.max(1, container.clientHeight)
    renderer.setSize(w, h, false)
    const aspect = w / h
    const half = aspect < 1 ? VIEW / aspect : VIEW
    Object.assign(camera, { left: -half * aspect, right: half * aspect, top: half, bottom: -half })
    camera.updateProjectionMatrix()
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(container)

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  const onPointer = (e) => {
    const r = container.getBoundingClientRect()
    pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2
    pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2
  }
  window.addEventListener('pointermove', onPointer, { passive: true })

  /* ---------- Timeline: intro once, then a seamless loop ---------- */
  const INTRO = 2.4 // drop-in of the house + stocked pallet (only reached when seeking below INTRO)
  const HOLD = 2.6 // each building stands this long
  const MOVE = 3.8 // and takes this long to become the next
  const STEP = HOLD + MOVE
  const LOOP = STEP * STATES.length
  const DUR = 0.7 // one block's flight
  const smooth = (p) => p * p * (3 - 2 * p)
  const easeOutBack = (p) => 1 + 2.4 * Math.pow(p - 1, 3) + 1.4 * Math.pow(p - 1, 2)
  const tmp = new THREE.Color()

  const place = (t) => {
    // Loose blocks orbit inside the visible width at any screen size.
    const maxR = Math.max(5, camera.right - 1.4)
    if (t < INTRO) {
      for (let i = 0; i < POOL; i++) {
        const delay = (i / POOL) * (INTRO - 0.8) + rand(i + 3) * 0.2
        const p = Math.min(1, Math.max(0, (t - delay) / 0.7))
        dummy.position.copy(pos[0][i])
        dummy.position.y += (1 - Math.min(1, easeOutBack(p))) * 8
        dummy.rotation.set(0, 0, 0)
        dummy.scale.setScalar(p <= 0 ? 0.0001 : Math.min(1, 0.35 + p))
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
        mesh.setColorAt(i, cols[0][i])
      }
    } else {
      const tau = (t - INTRO) % LOOP
      const stage = Math.floor(tau / STEP)
      const from = stage
      const to = (stage + 1) % STATES.length
      const local = tau - stage * STEP - HOLD // < 0 while the building holds
      const growing = STATES[to].length >= STATES[from].length
      for (let i = 0; i < POOL; i++) {
        // Growing: bottom blocks move first. Shrinking: the top comes down first.
        const f = i / POOL
        const delay = (growing ? f : 1 - f) * (MOVE - DUR) * 0.88 + rand(i * 5 + stage) * (MOVE - DUR) * 0.12
        const p = local <= 0 ? 0 : smooth(Math.min(1, Math.max(0, (local - delay) / DUR)))
        const a = pos[from][i]
        const b = pos[to][i]
        dummy.position.lerpVectors(a, b, p)
        const dist = a.distanceTo(b)
        if (dist > 0.01) dummy.position.y += Math.sin(Math.PI * p) * (1 + dist * 0.12)
        dummy.rotation.set(0, Math.sin(Math.PI * p) * 0.3, 0)
        dummy.scale.setScalar(1)
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
        // Colour changes in a short window mid-flight, so blocks never pass through muddy in-betweens.
        const cp = Math.min(1, Math.max(0, (p - 0.42) / 0.16))
        mesh.setColorAt(i, tmp.copy(cols[from][i]).lerp(cols[to][i], cp))
      }
    }
    mesh.instanceMatrix.needsUpdate = true
    mesh.instanceColor.needsUpdate = true

    loose.forEach((m) => {
      const d = m.userData
      const ang = d.a + t * d.s * 0.4
      const r = Math.min(d.r, maxR)
      m.position.set(Math.cos(ang) * r, d.y + Math.sin(t * d.s * 2 + d.ph) * 0.8, Math.sin(ang) * r)
      m.rotation.set(t * d.s, t * d.s * 1.3, 0)
      m.scale.setScalar(Math.max(0.0001, Math.min(1, (t - 0.8 - d.ph * 0.15) / 0.8)))
    })
  }

  const frame = (t) => {
    pointer.x += (pointer.tx - pointer.x) * 0.05
    pointer.y += (pointer.ty - pointer.y) * 0.05
    world.rotation.y = 0.05 + Math.sin(t * 0.25) * 0.16 + pointer.x * 0.2
    world.rotation.x = pointer.y * 0.05
    place(t)
    renderer.render(scene, camera)
  }

  let raf = 0
  let running = false
  let start = 0
  let elapsed = 0
  const loop = (now) => {
    frame(elapsed + (now - start) / 1000)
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
    elapsed += (performance.now() - start) / 1000
  }

  // Start on the finished house, which is also the still poster shown before three.js loads,
  // so the hand-off is seamless. Reduced motion: the house simply stands still.
  elapsed = INTRO
  frame(INTRO)
  play()
  container.dataset.ready = 'true'

  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : pause()), { threshold: 0.01 })
  io.observe(container)
  const onVis = () => (document.hidden ? pause() : play())
  document.addEventListener('visibilitychange', onVis)

  // Exposed for the poster script and tests: jump the timeline to a moment.
  container.__heroSeek = (t) => {
    pause()
    elapsed = t
    frame(t)
  }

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
      delete container.__heroSeek
    },
  }
}
