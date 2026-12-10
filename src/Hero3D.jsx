import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

function buildRobot() {
  const whiteMat = new THREE.MeshPhysicalMaterial({
    color: '#f8fafc',
    roughness: 0.22,
    metalness: 0.18,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    reflectivity: 0.95
  })

  const darkMat = new THREE.MeshPhysicalMaterial({
    color: '#0f172a',
    roughness: 0.32,
    metalness: 0.85,
    clearcoat: 0.6
  })

  const goldAccentMat = new THREE.MeshPhysicalMaterial({
    color: '#38bdf8',
    roughness: 0.2,
    metalness: 0.9
  })

  const glowCyan = new THREE.MeshStandardMaterial({
    color: '#083344',
    emissive: '#06b6d4',
    emissiveIntensity: 3.2,
    roughness: 0.15
  })

  const glowPurple = new THREE.MeshStandardMaterial({
    color: '#2e1065',
    emissive: '#a855f7',
    emissiveIntensity: 2.6,
    roughness: 0.15
  })

  const plasmaMat = new THREE.MeshBasicMaterial({
    color: '#38bdf8',
    transparent: true,
    opacity: 0.85
  })

  const mesh = (geo, mat, x = 0, y = 0, z = 0) => {
    const o = new THREE.Mesh(geo, mat)
    o.position.set(x, y, z)
    return o
  }
  const sphere = (r, mat, x, y, z) => mesh(new THREE.SphereGeometry(r, 32, 24), mat, x, y, z)
  const capsule = (r, l, mat, y) => mesh(new THREE.CapsuleGeometry(r, l, 10, 20), mat, 0, y, 0)
  const rbox = (w, h, d, r, mat, x, y, z) => mesh(new RoundedBoxGeometry(w, h, d, 4, r), mat, x, y, z)

  const limb = (r1, l1, r2, l2, upper, lower, joint) => {
    const root = new THREE.Group()
    const mid = new THREE.Group()
    const end = new THREE.Group()
    root.add(sphere(r1 * 1.25, joint), capsule(r1, l1, upper, -l1 / 2))
    mid.position.y = -l1
    mid.add(sphere(r2 * 1.1, joint), capsule(r2, l2, lower, -l2 / 2))
    end.position.y = -l2
    mid.add(end)
    root.add(mid)
    return { root, mid, end }
  }

  const robot = new THREE.Group()
  const body = new THREE.Group()

  // Torso
  body.add(rbox(0.96, 1.18, 0.62, 0.2, whiteMat, 0, 0, 0))
  // Belt / lower torso
  body.add(rbox(0.74, 0.34, 0.52, 0.1, darkMat, 0, -0.76, 0))

  // Chest energy reactor core
  const coreOuter = mesh(new THREE.TorusGeometry(0.18, 0.035, 16, 36), darkMat, 0, 0.18, 0.32)
  const coreInnerRing = mesh(new THREE.TorusGeometry(0.12, 0.02, 16, 32), goldAccentMat, 0, 0.18, 0.322)
  const coreGlow = mesh(new THREE.CircleGeometry(0.11, 32), glowCyan, 0, 0.18, 0.324)
  body.add(coreOuter, coreInnerRing, coreGlow)

  // Neck collar
  body.add(mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.18, 24), darkMat, 0, 0.64, 0))

  // Jetpack thrusters on back with plasma fire
  const jetpack = new THREE.Group()
  jetpack.position.set(0, 0.1, -0.38)
  jetpack.add(rbox(0.68, 0.72, 0.24, 0.08, darkMat, 0, 0, 0))

  const flames = []
  for (const sx of [-0.22, 0.22]) {
    const nozzle = mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.22, 20), goldAccentMat, sx, -0.42, 0)
    // Plasma thrust cone
    const flameGeo = new THREE.ConeGeometry(0.1, 0.36, 16)
    flameGeo.rotateX(Math.PI)
    const flame = mesh(flameGeo, plasmaMat, sx, -0.62, 0)
    jetpack.add(nozzle, flame)
    flames.push(flame)
  }
  body.add(jetpack)

  // Head group
  const head = new THREE.Group()
  head.position.set(0, 1.02, 0)
  const skull = sphere(0.42, whiteMat)
  skull.scale.set(1, 1.06, 1.02)

  // Glowing cyber visor
  const visor = mesh(new THREE.CapsuleGeometry(0.11, 0.42, 8, 20), glowCyan, 0, 0.02, 0.33)
  visor.rotation.z = Math.PI / 2
  visor.scale.set(1, 1, 0.65)
  head.add(skull, visor)

  // Ear audio nodes
  for (const s of [-1, 1]) {
    const ear = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.14, 24), darkMat, s * 0.43, 0, 0)
    ear.rotation.z = Math.PI / 2
    const earRing = mesh(new THREE.TorusGeometry(0.11, 0.02, 12, 24), goldAccentMat, s * 0.51, 0, 0)
    earRing.rotation.y = Math.PI / 2
    head.add(ear, earRing)
  }

  // Antenna with pulse orb
  const antenna = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.32, 12), darkMat, 0, 0.58, 0)
  const antennaOrb = sphere(0.05, glowPurple, 0, 0.76, 0)
  head.add(antenna, antennaOrb)
  body.add(head)

  // Arms
  const rArm = limb(0.15, 0.52, 0.13, 0.52, whiteMat, darkMat, darkMat)
  const lArm = limb(0.15, 0.52, 0.13, 0.52, whiteMat, darkMat, darkMat)
  rArm.root.position.set(0.64, 0.44, 0)
  lArm.root.position.set(-0.64, 0.44, 0)

  for (const a of [rArm, lArm]) {
    a.end.add(sphere(0.17, darkMat))
  }

  // Cyber shooter ring on right wrist
  const shooter = mesh(new THREE.TorusGeometry(0.16, 0.024, 12, 32), glowCyan, 0, -0.32, 0)
  shooter.rotation.x = Math.PI / 2
  rArm.mid.add(shooter)

  // Cyber wrist pad on left arm
  const leftPad = mesh(new THREE.BoxGeometry(0.18, 0.1, 0.04), glowPurple, 0, -0.25, 0.14)
  lArm.mid.add(leftPad)

  // Legs (floating anti-gravity hover pose)
  const rLeg = limb(0.17, 0.56, 0.15, 0.56, whiteMat, darkMat, darkMat)
  const lLeg = limb(0.17, 0.56, 0.15, 0.56, whiteMat, darkMat, darkMat)
  rLeg.root.position.set(0.24, -0.86, 0)
  lLeg.root.position.set(-0.24, -0.86, 0)

  for (const l of [rLeg, lLeg]) {
    l.end.add(rbox(0.32, 0.17, 0.56, 0.06, darkMat, 0, -0.06, 0.14))
  }

  body.add(rArm.root, lArm.root, rLeg.root, lLeg.root)
  robot.add(body)

  return { robot, body, head, rArm, lArm, rLeg, lLeg, coreGlow, visor, antennaOrb, flames }
}

// Concentric holographic cyber rings
function createCyberRings() {
  const group = new THREE.Group()

  const geo1 = new THREE.TorusGeometry(1.45, 0.012, 12, 64)
  const mat1 = new THREE.MeshBasicMaterial({ color: '#22d3ee', transparent: true, opacity: 0.7, wireframe: true })
  const ring1 = new THREE.Mesh(geo1, mat1)
  ring1.rotation.x = Math.PI / 3

  const geo2 = new THREE.TorusGeometry(1.85, 0.01, 12, 64)
  const mat2 = new THREE.MeshBasicMaterial({ color: '#c084fc', transparent: true, opacity: 0.5, wireframe: true })
  const ring2 = new THREE.Mesh(geo2, mat2)
  ring2.rotation.x = -Math.PI / 3.8
  ring2.rotation.y = Math.PI / 5

  group.add(ring1, ring2)
  return { group, ring1, ring2 }
}

// Glowing energy particle sparkles
function createParticles(count = 95) {
  const geo = new THREE.BufferGeometry()
  const pos = new Float32Array(count * 3)
  const speeds = new Float32Array(count)

  for (let i = 0; i < count; i++) {
    pos[i * 3 + 0] = (Math.random() - 0.5) * 14
    pos[i * 3 + 1] = (Math.random() - 0.5) * 9
    pos[i * 3 + 2] = (Math.random() - 0.5) * 6
    speeds[i] = 0.5 + Math.random() * 0.8
  }

  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  const mat = new THREE.PointsMaterial({
    color: '#38bdf8',
    size: 0.075,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
  })

  const points = new THREE.Points(geo, mat)
  return { points, speeds, pos }
}

export default function Hero3D() {
  const mount = useRef(null)
  const isDragging = useRef(false)
  const dragStart = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const el = mount.current
    if (!el) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.05).texture

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)

    // Vibrant 3-point cyber studio lights
    const mainLight = new THREE.DirectionalLight('#ffffff', 3.0)
    mainLight.position.set(5, 7, 7)

    const cyanRim = new THREE.DirectionalLight('#22d3ee', 2.8)
    cyanRim.position.set(-6, 2, -4)

    const purpleFill = new THREE.PointLight('#a855f7', 2.2, 16)
    purpleFill.position.set(3, -2, 4)

    const ambientLight = new THREE.AmbientLight('#0f172a', 0.8)

    scene.add(mainLight, cyanRim, purpleFill, ambientLight)

    // Master robot group
    const robotGroup = new THREE.Group()
    scene.add(robotGroup)

    const R = buildRobot()
    robotGroup.add(R.robot)

    // Cyber Rings orbiting the robot
    const cyberRings = createCyberRings()
    robotGroup.add(cyberRings.group)

    // Floating particles drifting across the entire scene
    const particleData = createParticles(95)
    scene.add(particleData.points)

    // Responsive camera and position sizing across full screen
    let baseRobotX = 2.2
    let baseRobotY = 0.1
    let baseRobotScale = 0.76

    const resize = () => {
      if (!el) return
      const w = el.clientWidth || window.innerWidth
      const h = el.clientHeight || window.innerHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h

      const isDesktop = w >= 900
      if (isDesktop) {
        // Desktop: Position smaller robot neatly in right half
        baseRobotX = Math.min(2.4, Math.max(1.6, camera.aspect * 1.3))
        baseRobotY = 0.1
        baseRobotScale = 0.76
        camera.position.set(0, 0, 8.2)
        camera.lookAt(0, 0, 0)
      } else {
        // Mobile/Tablet: Center smaller robot below hero text
        baseRobotX = 0
        baseRobotY = -0.95
        baseRobotScale = Math.min(0.68, Math.max(0.48, (w / 480) * 0.62))
        camera.position.set(0, 0, 8.8)
        camera.lookAt(0, -0.3, 0)
      }

      robotGroup.position.set(baseRobotX, baseRobotY, 0)
      robotGroup.scale.setScalar(baseRobotScale)
      camera.updateProjectionMatrix()
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    window.addEventListener('resize', resize)

    // Pointer tracking across the whole window
    const ptr = { x: 0, y: 0 }
    const sm = { x: 0, y: 0 }
    const userOrbit = { x: 0, y: 0, targetX: 0, targetY: 0 }

    const onPointerMove = (e) => {
      const w = window.innerWidth || 1000
      const h = window.innerHeight || 800
      ptr.x = Math.max(-1, Math.min(1, (e.clientX / w - 0.5) * 2))
      ptr.y = Math.max(-1, Math.min(1, (e.clientY / h - 0.5) * 2))

      if (isDragging.current) {
        const deltaX = e.clientX - dragStart.current.x
        const deltaY = e.clientY - dragStart.current.y
        userOrbit.targetY += deltaX * 0.007
        userOrbit.targetX = Math.max(-0.55, Math.min(0.55, userOrbit.targetX + deltaY * 0.007))
        dragStart.current = { x: e.clientX, y: e.clientY }
      }
    }

    const onPointerDown = (e) => {
      // Allow dragging from anywhere on the canvas
      if (e.target.tagName.toLowerCase() === 'button' || e.target.closest('button, a, input, textarea')) return
      isDragging.current = true
      dragStart.current = { x: e.clientX, y: e.clientY }
    }

    const onPointerUp = () => {
      isDragging.current = false
    }

    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointerup', onPointerUp)

    // Gesture Triggers
    let waveStartTime = -99
    const triggerWave = () => {
      waveStartTime = performance.now()
    }

    let pulseStartTime = -99
    const triggerPulse = () => {
      pulseStartTime = performance.now()
    }

    const triggerReset = () => {
      userOrbit.targetX = 0
      userOrbit.targetY = 0
    }

    window.addEventListener('hero3d-wave', triggerWave)
    window.addEventListener('hero3d-pulse', triggerPulse)
    window.addEventListener('hero3d-reset', triggerReset)

    let visible = true
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(el)

    const reduceMotion = window.matchMedia('(prefers-reduced-motion:reduce)').matches
    let t = 0
    let raf
    let last = performance.now()

    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!visible) return

      const now = performance.now()
      const dt = Math.min((now - last) / 1000, 0.033)
      last = now
      t += dt

      // Smooth pointer interpolation
      sm.x += (ptr.x - sm.x) * 0.08
      sm.y += (ptr.y - sm.y) * 0.08

      // Smooth user orbit interpolation
      userOrbit.x += (userOrbit.targetX - userOrbit.x) * 0.1
      userOrbit.y += (userOrbit.targetY - userOrbit.y) * 0.1

      // Natural Anti-Gravity Floating Physics
      const levitateY = reduceMotion ? 0 : Math.sin(t * 1.7) * 0.09
      const levitateRoll = reduceMotion ? 0 : Math.sin(t * 1.2) * 0.035

      robotGroup.position.y = baseRobotY + levitateY

      // Banking and steering into mouse position
      const steerRoll = -sm.x * 0.22 + levitateRoll
      const steerPitch = sm.y * 0.16 + userOrbit.x
      const steerYaw = sm.x * 0.42 + userOrbit.y

      R.robot.rotation.z = steerRoll
      R.robot.rotation.x = steerPitch
      R.robot.rotation.y = steerYaw

      // Head cursor gaze tracking
      R.head.rotation.y = sm.x * 0.55
      R.head.rotation.x = sm.y * 0.32

      // Cyber rings spin in 3D
      cyberRings.ring1.rotation.z = t * 0.65
      cyberRings.ring2.rotation.y = -t * 0.45

      // Thruster plasma flicker
      const pulseFlicker1 = 1.3 + Math.sin(t * 16) * 0.25
      const pulseFlicker2 = 1.3 + Math.cos(t * 18) * 0.25
      if (R.flames[0]) R.flames[0].scale.set(1, pulseFlicker1, 1)
      if (R.flames[1]) R.flames[1].scale.set(1, pulseFlicker2, 1)

      // Limb kinematics
      const s = reduceMotion ? 0 : 1

      // Right arm: relaxed floating posture
      R.rArm.root.rotation.set(0.3 + Math.sin(t * 2) * 0.08 * s, 0, 0.45)
      R.rArm.mid.rotation.set(0.4, 0, -0.2)

      // Left arm: Wave gesture or hover
      const timeSinceWave = (now - waveStartTime) / 1000
      if (timeSinceWave >= 0 && timeSinceWave < 2.5) {
        // Cheerful wave gesture
        const waveAngle = Math.sin(timeSinceWave * 12) * 0.55
        R.lArm.root.rotation.set(2.4, 0, -0.65)
        R.lArm.mid.rotation.set(0, waveAngle, 0.2)
      } else {
        // Natural hover posture
        R.lArm.root.rotation.set(0.3 + Math.sin(t * 2.2 + 0.5) * 0.08 * s, 0, -0.45)
        R.lArm.mid.rotation.set(0.4, 0, 0.2)
      }

      // Legs: Floating anti-gravity stance
      R.rLeg.root.rotation.set(0.35 + Math.sin(t * 1.8) * 0.06 * s, 0, 0.12)
      R.rLeg.mid.rotation.set(0.4, 0, 0)
      R.lLeg.root.rotation.set(0.45 + Math.sin(t * 1.8 + 1) * 0.06 * s, 0, -0.12)
      R.lLeg.mid.rotation.set(0.35, 0, 0)

      // Energy pulse effect
      const timeSincePulse = (now - pulseStartTime) / 1000
      if (timeSincePulse >= 0 && timeSincePulse < 1.6) {
        const pulseAmt = Math.sin(timeSincePulse * Math.PI) * 4.5
        R.coreGlow.material.emissiveIntensity = 3.2 + pulseAmt
        R.visor.material.emissiveIntensity = 3.2 + pulseAmt
      } else {
        const subtlePulse = Math.sin(t * 3.5) * 0.6
        R.coreGlow.material.emissiveIntensity = 2.8 + subtlePulse
        R.visor.material.emissiveIntensity = 3.0 + subtlePulse
      }

      // Particle floating animation across full screen
      const positions = particleData.points.geometry.attributes.position.array
      for (let i = 0; i < 95; i++) {
        positions[i * 3 + 1] += particleData.speeds[i] * dt * 0.7
        if (positions[i * 3 + 1] > 5) {
          positions[i * 3 + 1] = -5
          positions[i * 3 + 0] = (Math.random() - 0.5) * 14
        }
      }
      particleData.points.geometry.attributes.position.needsUpdate = true

      renderer.render(scene, camera)
    }
    frame()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('hero3d-wave', triggerWave)
      window.removeEventListener('hero3d-pulse', triggerPulse)
      window.removeEventListener('hero3d-reset', triggerReset)
      scene.traverse(o => {
        o.geometry?.dispose?.()
        if (Array.isArray(o.material)) {
          o.material.forEach(m => m.dispose?.())
        } else {
          o.material?.dispose?.()
        }
      })
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return (
    <div className="hero-3d-canvas-wrap">
      <div className="h3d-fullscreen-cv" ref={mount} />
    </div>
  )
}
