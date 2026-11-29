// Nick and Kevin as voxel characters, waving. Built from the same blocks and light as the hero
// building (src/heroScene.js). Each character is a few jointed parts (head, torso, arms, legs),
// each part a set of voxels; the parts are animated, the voxels never change.
// Loaded lazily from Founders.jsx when the card nears the viewport.
import * as THREE from 'three'

const rand = (seed) => {
  const s = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return s - Math.floor(s)
}

// Likeness notes (from their photos): Nick has light-brown hair swept to one side, a dark coat
// and a red-and-black check scarf. Kevin has dark-brown hair styled up, a black tee and white sneakers.
const PEOPLE = {
  nick: {
    skin: '#EBC3A4',
    skinShade: '#D9A989',
    hair: '#7A5638',
    top: '#26282A',
    sleeve: '#26282A',
    sleeveRows: 7, // full-length coat sleeves
    legs: '#2B3B52',
    shoes: '#10110E',
    wavesWith: 'right',
    phase: 0,
  },
  kevin: {
    skin: '#DDAA86',
    skinShade: '#C79270',
    hair: '#2B1F17',
    top: '#141517',
    sleeve: '#141517',
    sleeveRows: 2, // t-shirt sleeves, bare forearms
    legs: '#2B3B52',
    shoes: '#F3EEE4',
    wavesWith: 'left',
    phase: 1.3,
  },
}

const INK = '#10110E'
const MOUTH = '#6B2A1E'

/** Build one character's parts as voxel lists in local grid coordinates. */
function buildParts(who) {
  const p = PEOPLE[who]
  const parts = { legs: [], torso: [], head: [], eyes: [], armL: [], armR: [] }
  const shell = (list, x0, x1, y0, y1, z0, z1, color) => {
    for (let x = x0; x < x1; x++)
      for (let y = y0; y < y1; y++)
        for (let z = z0; z < z1; z++) {
          const edge = x === x0 || x === x1 - 1 || y === y0 || y === y1 - 1 || z === z0 || z === z1 - 1
          if (edge) list.push({ x, y, z, color: color(x, y, z) })
        }
  }

  // Legs (y 0..5): shoes on the bottom row. Two legs, a one-voxel gap between them.
  shell(parts.legs, 0, 3, 0, 6, 1, 4, (x, y) => (y === 0 ? p.shoes : p.legs))
  shell(parts.legs, 3, 6, 0, 6, 1, 4, (x, y) => (y === 0 ? p.shoes : p.legs))

  // Torso (y 6..12).
  shell(parts.torso, 0, 6, 6, 13, 1, 4, (x, y, z) => {
    const front = z === 3
    if (who === 'nick' && front && (x === 2 || x === 3) && y >= 8) return (x + y) % 2 ? '#B8392B' : '#1B1C1D' // check scarf
    if (who === 'nick' && y === 12 && (x === 1 || x === 4) && front) return '#B8392B' // scarf at the collar
    if (who === 'kevin' && front && y === 12 && (x === 2 || x === 3)) return p.skin // neckline
    if (who === 'kevin' && front && ((x === 3 && y === 9) || (x === 4 && y === 9))) return '#2B8D63' // tiny Top Tier mark
    if (who === 'kevin' && front && x === 4 && y === 10) return '#FF5B1A'
    return p.top
  })

  // Arms hang from the shoulder pivot (local y runs downward from 0 to -6); the last row is the hand.
  const arm = (list) =>
    shell(list, 0, 2, -7, 0, 0, 2, (x, y) => {
      if (y === -7) return p.skin // hand
      return -y <= p.sleeveRows ? p.sleeve : p.skin
    })
  arm(parts.armL)
  arm(parts.armR)

  // Head (local y 0..6 above the neck), face on the front (z = 4).
  shell(parts.head, 0, 6, 0, 7, 0, 5, (x, y, z) => {
    const front = z === 4
    const side = x === 0 || x === 5
    if (y === 6) return p.hair
    if (y === 5) {
      if (!front) return p.hair
      if (who === 'nick') return x >= 2 ? p.hair : p.skin // swept fringe
      return p.hair
    }
    if (z <= 1 && y >= 2) return p.hair // back of the head
    if (side && y >= 4 && z <= 2) return p.hair // sideburns
    if (side && y === 3 && z === 2) return p.skinShade // ears
    if (front) {
      if (y === 2 && (x === 1 || x === 4)) return MOUTH // smile corners
      if (y === 1 && (x === 2 || x === 3)) return MOUTH // smile
      if (y === 3 && (x === 0 || x === 5)) return '#E79A86' // cheeks
    }
    return p.skin
  })
  // Hair volume on top: Kevin's styled up, Nick's swept.
  if (who === 'kevin') for (let x = 1; x < 5; x++) for (let z = 1; z < 4; z++) parts.head.push({ x, y: 7, z, color: p.hair })
  else for (let x = 2; x < 6; x++) for (let z = 2; z < 5; z++) if (x + z > 5) parts.head.push({ x, y: 7, z, color: p.hair })
  // Eyes: their own part so they can blink.
  parts.eyes.push({ x: 1, y: 0, z: 0, color: INK }, { x: 4, y: 0, z: 0, color: INK })
  return parts
}

export function createFounder(container, who, { reduced = false } = {}) {
  const person = PEOPLE[who]
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  container.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200)
  camera.position.set(who === 'nick' ? 9 : -9, 9, 30)
  camera.lookAt(0, 11.4, 0)

  scene.add(new THREE.HemisphereLight('#FFF6EA', '#0B4F3A', 1.4))
  const key = new THREE.DirectionalLight('#FFFFFF', 1.8)
  key.position.set(-10, 26, 18)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  Object.assign(key.shadow.camera, { left: -14, right: 14, top: 26, bottom: -6, near: 1, far: 80 })
  key.shadow.bias = -0.0008
  key.shadow.normalBias = 0.02
  scene.add(key)

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.3 }))
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -0.5
  ground.receiveShadow = true
  scene.add(ground)

  // A small stepped plinth to stand on: the brand mark's bottom tier.
  const geo = new THREE.BoxGeometry(0.94, 0.94, 0.94)
  const mat = new THREE.MeshLambertMaterial({ color: '#ffffff' })
  const color = new THREE.Color()
  const dummy = new THREE.Object3D()
  const meshOf = (list, offset = [0, 0, 0]) => {
    const m = new THREE.InstancedMesh(geo, mat, list.length)
    m.castShadow = true
    m.receiveShadow = true
    list.forEach((v, i) => {
      dummy.position.set(v.x + offset[0], v.y + offset[1], v.z + offset[2])
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
      m.setColorAt(i, color.set(v.color))
    })
    return m
  }

  const plinth = []
  for (let x = -5; x < 5; x++) for (let z = -3; z < 3; z++) plinth.push({ x, y: 0, z, color: (x + z) % 2 ? '#1A6B4C' : '#22805A' })
  const plinthMesh = meshOf(plinth, [0.5, 0, 0.5])
  scene.add(plinthMesh)

  // The character, centred over the plinth (grid x 0..5 → -2.5..2.5, z 0..4 → -2..2).
  const parts = buildParts(who)
  const root = new THREE.Group()
  root.position.set(0, 1, 0)
  scene.add(root)
  const body = new THREE.Group() // bobs as one
  root.add(body)
  const C = [-2.5, 0, -2]
  body.add(meshOf(parts.legs, C))
  body.add(meshOf(parts.torso, C))

  const head = new THREE.Group() // pivots at the neck
  head.position.set(0, 13, 0)
  head.add(meshOf(parts.head, [-2.5, 0, -2]))
  const eyes = new THREE.Group()
  eyes.position.set(-2.5, 4, 2.08) // on the face, row 4
  eyes.add(meshOf(parts.eyes))
  head.add(eyes)
  body.add(head)

  // Shoulders: pivots at the top outside corners of the torso.
  const armL = new THREE.Group()
  armL.position.set(-4, 12.5, 0)
  armL.add(meshOf(parts.armL, [-0.5, 0.5, -0.5]))
  const armR = new THREE.Group()
  armR.position.set(4, 12.5, 0)
  armR.add(meshOf(parts.armR, [-0.5, 0.5, -0.5]))
  body.add(armL, armR)
  const waving = person.wavesWith === 'right' ? armR : armL
  const resting = waving === armR ? armL : armR
  const sign = waving === armR ? 1 : -1

  // Fit the orthographic camera.
  const VIEW = 13.8
  const resize = () => {
    const w = Math.max(1, container.clientWidth)
    const h = Math.max(1, container.clientHeight)
    renderer.setSize(w, h, false)
    const aspect = w / h
    const half = aspect < 0.8 ? (VIEW * 0.8) / aspect : VIEW
    Object.assign(camera, { left: -half * aspect, right: half * aspect, top: half, bottom: -half })
    camera.updateProjectionMatrix()
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(container)

  const pointer = { x: 0, tx: 0 }
  const onPointer = (e) => {
    const r = container.getBoundingClientRect()
    pointer.tx = Math.max(-1, Math.min(1, ((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 2))
  }
  window.addEventListener('pointermove', onPointer, { passive: true })

  const easeOutBack = (p) => 1 + 2.4 * Math.pow(p - 1, 3) + 1.4 * Math.pow(p - 1, 2)
  const pose = (t) => {
    const ph = person.phase
    // Pop up onto the plinth once, then settle into a friendly loop.
    const intro = Math.min(1, t / 0.8)
    root.scale.setScalar(Math.max(0.0001, easeOutBack(intro)))
    root.position.y = 1 + (1 - Math.min(1, intro)) * 4

    const bounce = Math.abs(Math.sin(t * 2.2 + ph))
    body.position.y = bounce * 0.35
    body.rotation.y = Math.sin(t * 0.6 + ph) * 0.12 + pointer.x * 0.25

    // The wave: arm raised outward, hand swinging.
    waving.rotation.z = sign * (2.55 + Math.sin(t * 7.5 + ph) * 0.32)
    waving.rotation.x = -0.15
    resting.rotation.z = -sign * (0.08 + Math.sin(t * 2.2 + ph) * 0.05)

    // Head: a happy tilt in time with the wave, turning a little toward the pointer.
    head.rotation.z = -sign * (0.08 + Math.sin(t * 3.75 + ph) * 0.06)
    head.rotation.y = pointer.x * 0.35 + Math.sin(t * 0.9 + ph) * 0.08

    // Blink every ~3.4 s.
    const b = (t + ph * 2) % 3.4
    eyes.scale.y = b < 0.12 ? 0.15 : 1
  }

  const frame = (t) => {
    pointer.x += (pointer.tx - pointer.x) * 0.06
    pose(t)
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

  // Reduced motion: a still pose, mid-wave.
  if (reduced) frame(1.6 + rand(who.length))
  else {
    frame(0)
    play()
  }
  container.dataset.ready = 'true'

  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : pause()), { threshold: 0.01 })
  io.observe(container)
  const onVis = () => (document.hidden ? pause() : play())
  document.addEventListener('visibilitychange', onVis)
  container.__seek = (t) => {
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
      scene.traverse((o) => o.isInstancedMesh && o.dispose())
      geo.dispose()
      mat.dispose()
      ground.geometry.dispose()
      ground.material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
      delete container.__seek
    },
  }
}
