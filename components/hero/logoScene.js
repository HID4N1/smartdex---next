import {
  BufferGeometry,
  Color,
  CubicBezierCurve,
  CurvePath,
  DirectionalLight,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  Vector2,
  WebGLRenderer,
} from 'three'
import { ARC } from '../ui/BrandMark'

const CENTER = { x: 112, y: 125 }
const LENGTH_STEPS = 180
const RING_STEPS = 40

// The canvas is larger than its stage, so the halves are never cut off as they fly in.
// Keep in sync with the canvas size in HeroLogo.css.
const BLEED = { x: 0.35, y: 0.2 }

const ENTRANCE = 1.9
const TURN_EVERY = 9
const TURN_LENGTH = 3

const clamp01 = (value) => Math.min(1, Math.max(0, value))
const easeOut = (t) => 1 - (1 - t) ** 4
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

/** Splits the logo path into its outer edge (three curves) and inner edge (two curves). */
function readEdges() {
  const n = ARC.match(/-?\d+(\.\d+)?/g).map(Number)
  const point = (i) => new Vector2(n[i] - CENTER.x, CENTER.y - n[i + 1])
  const curves = [0, 1, 2, 3, 4].map(
    (k) => new CubicBezierCurve(point(k * 6), point(k * 6 + 2), point(k * 6 + 4), point((k * 6 + 6) % n.length)),
  )
  const outer = new CurvePath()
  curves.slice(0, 3).forEach((curve) => outer.add(curve))
  const inner = new CurvePath()
  curves.slice(3).forEach((curve) => inner.add(curve))
  return { outer, inner }
}

/**
 * Lofts a rounded, tapered volume between the two edges.
 * Seen from the front, its outline is exactly the logo curve.
 */
function createHalfGeometry() {
  const { outer, inner } = readEdges()
  const outerPoints = outer.getSpacedPoints(LENGTH_STEPS)
  const innerPoints = inner.getSpacedPoints(LENGTH_STEPS).reverse()

  const positions = []
  const colors = []
  const indices = []
  const cyan = new Color('#12c4ff')
  const blue = new Color('#0058ff')
  const color = new Color()

  for (let i = 0; i <= LENGTH_STEPS; i += 1) {
    const a = outerPoints[i]
    const b = innerPoints[i]
    const halfX = (a.x - b.x) / 2
    const halfY = (a.y - b.y) / 2
    const depth = Math.hypot(halfX, halfY) * 0.95

    for (let j = 0; j < RING_STEPS; j += 1) {
      const angle = (j / RING_STEPS) * Math.PI * 2
      const y = (a.y + b.y) / 2 + halfY * Math.cos(angle)
      positions.push((a.x + b.x) / 2 + halfX * Math.cos(angle), y, depth * Math.sin(angle))
      color.lerpColors(blue, cyan, clamp01((y + 5) / 90))
      colors.push(color.r, color.g, color.b)

      if (i < LENGTH_STEPS) {
        const next = (j + 1) % RING_STEPS
        const p = i * RING_STEPS + j
        const q = i * RING_STEPS + next
        indices.push(p, q, p + RING_STEPS, q, q + RING_STEPS, p + RING_STEPS)
      }
    }
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

/** A small studio of soft panels, used only for reflections. */
function createReflections(renderer) {
  const studio = new Scene()
  studio.background = new Color('#3d5f8f')
  const plane = new PlaneGeometry(1, 1)
  const panels = [
    { color: '#ffffff', power: 9, position: [0, 9, 3], size: [11, 3] },
    { color: '#ffffff', power: 5, position: [-9, 2, 5], size: [2, 10] },
    { color: '#31c6ff', power: 4, position: [9, -1, 3], size: [4, 9] },
    { color: '#ffffff', power: 2.2, position: [2, 3, 11], size: [9, 5] },
  ]
  const materials = panels.map(({ color, power, position, size }) => {
    const material = new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power), side: 2 })
    const panel = new Mesh(plane, material)
    panel.position.set(...position)
    panel.scale.set(size[0], size[1], 1)
    panel.lookAt(0, 0, 0)
    studio.add(panel)
    return material
  })

  const generator = new PMREMGenerator(renderer)
  const target = generator.fromScene(studio, 0.03)
  generator.dispose()
  plane.dispose()
  materials.forEach((material) => material.dispose())
  return target
}

/**
 * Starts the 3D logo in `canvas`. `stage` receives pointer input.
 * With `still`, the assembled mark is drawn without any motion.
 */
export function createLogoScene({ canvas, stage, still }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = NeutralToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap

  const scene = new Scene()
  const reflections = createReflections(renderer)
  scene.environment = reflections.texture

  const camera = new PerspectiveCamera(30, 1, 10, 2000)

  const key = new DirectionalLight('#ffffff', 2.8)
  key.position.set(-120, 220, 260)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.radius = 5
  key.shadow.normalBias = 1.5
  Object.assign(key.shadow.camera, { left: -170, right: 170, top: 170, bottom: -170, near: 20, far: 700 })
  scene.add(key)

  const geometry = createHalfGeometry()
  const material = new MeshPhysicalMaterial({
    vertexColors: true,
    metalness: 0.1,
    roughness: 0.32,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
  })

  const mark = new Group()
  const halves = [0, Math.PI].map((turn) => {
    const pivot = new Group()
    const mesh = new Mesh(geometry, material)
    mesh.rotation.z = turn
    mesh.castShadow = true
    mesh.receiveShadow = true
    pivot.add(mesh)
    mark.add(pivot)
    return pivot
  })
  scene.add(mark)

  const pointer = { x: 0, y: 0 }
  const tilt = { x: 0, y: 0 }
  const drag = { id: null, lastX: 0, angle: 0, speed: 0 }
  let clock = 0
  let previous = 0
  let frame = 0
  let visible = false
  let paused = still

  const pose = () => {
    const entrance = still ? 1 : clamp01(clock / ENTRANCE)
    const arrival = 1 - easeOut(entrance)

    const idle = Math.max(0, clock - ENTRANCE)
    const cycle = idle % TURN_EVERY
    const turn = clamp01((cycle - (TURN_EVERY - TURN_LENGTH)) / TURN_LENGTH)
    const opening = Math.sin(turn * Math.PI) ** 2 * 34
    const settle = clamp01(idle / 2)

    halves.forEach((half, index) => {
      const side = index === 0 ? 1 : -1
      half.position.set(side * -60 * arrival, side * 45 * arrival, side * (120 * arrival + opening))
      half.rotation.set(side * 0.9 * arrival, side * 2.4 * arrival, side * 0.7 * arrival)
    })

    const sway = still ? 0 : Math.sin(idle * 0.7) * 0.3 * settle
    mark.rotation.y = -0.42 + sway + tilt.x * 0.4 + drag.angle + easeInOut(turn) * Math.PI * 2
    mark.rotation.x = 0.12 + (still ? 0 : Math.sin(idle * 0.5) * 0.07 * settle) + tilt.y * 0.25
    mark.position.y = still ? 0 : Math.sin(idle * 0.9) * 2.5 * settle
  }

  const draw = () => {
    pose()
    renderer.render(scene, camera)
  }

  const tick = (now) => {
    const delta = Math.min(0.05, (now - previous) / 1000)
    previous = now
    clock += delta

    const follow = 1 - Math.exp(-delta * 5)
    tilt.x += (pointer.x - tilt.x) * follow
    tilt.y += (pointer.y - tilt.y) * follow
    if (drag.id === null) {
      drag.angle += drag.speed * delta
      drag.speed *= Math.exp(-delta * 2.5)
      // Settle on the nearest full turn, so the S always comes back to face the visitor.
      const home = Math.round(drag.angle / (Math.PI * 2)) * Math.PI * 2
      drag.angle += (home - drag.angle) * (1 - Math.exp(-delta * 1.6))
    }

    draw()
    frame = requestAnimationFrame(tick)
  }

  const update = () => {
    cancelAnimationFrame(frame)
    frame = 0
    if (visible && !paused) {
      previous = performance.now()
      frame = requestAnimationFrame(tick)
    }
  }

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = stage
    if (!width || !height) return
    const fullWidth = Math.round(width * (1 + BLEED.x * 2))
    const fullHeight = Math.round(height * (1 + BLEED.y * 2))
    renderer.setSize(fullWidth, fullHeight, false)
    camera.aspect = width / height
    // Keeps the whole mark, and its widest turn, inside the frame.
    const halfView = Math.tan((camera.fov * Math.PI) / 360)
    camera.position.z = Math.max(128 / halfView, 112 / (halfView * camera.aspect))
    camera.setViewOffset(width, height, -width * BLEED.x, -height * BLEED.y, fullWidth, fullHeight)
    draw()
  }

  const onPointerMove = (event) => {
    if (event.pointerId === drag.id) {
      const step = (event.clientX - drag.lastX) * 0.011
      drag.lastX = event.clientX
      drag.angle += step
      drag.speed = step * 45
      return
    }
    if (event.pointerType !== 'mouse') return
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1
  }
  const onPointerDown = (event) => {
    if (paused || event.button !== 0 || event.target.closest('button')) return
    drag.id = event.pointerId
    drag.lastX = event.clientX
    drag.speed = 0
    stage.setPointerCapture(event.pointerId)
  }
  const onPointerUp = (event) => {
    if (event.pointerId === drag.id) drag.id = null
  }

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(stage)
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    update()
  })
  viewObserver.observe(stage)

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  stage.addEventListener('pointerdown', onPointerDown)
  stage.addEventListener('pointerup', onPointerUp)
  stage.addEventListener('pointercancel', onPointerUp)
  resize()

  return {
    setPaused(value) {
      paused = value
      drag.id = null
      update()
    },
    dispose() {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      viewObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      stage.removeEventListener('pointerdown', onPointerDown)
      stage.removeEventListener('pointerup', onPointerUp)
      stage.removeEventListener('pointercancel', onPointerUp)
      geometry.dispose()
      material.dispose()
      reflections.dispose()
      renderer.dispose()
    },
  }
}
