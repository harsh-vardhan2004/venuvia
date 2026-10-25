import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export const Hero3DCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)
  const [webglSupported, setWebglSupported] = useState(true)

  useEffect(() => {
    // Check for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setWebglSupported(false)
      return
    }

    const container = mountRef.current
    if (!container) return

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    )
    camera.position.set(0, 0, 7.5)

    // 2. WebGL Renderer with safe fallbacks
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'default'
      })
      renderer.setSize(container.clientWidth, container.clientHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
      container.appendChild(renderer.domElement)
    } catch {
      setWebglSupported(false)
      return
    }

    // 3. Lighting (Warm off-white ambient + vivid orange highlights)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85)
    scene.add(ambientLight)

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.2)
    mainLight.position.set(5, 8, 5)
    scene.add(mainLight)

    const orangeLight = new THREE.PointLight(0xff5a1f, 3.5, 12)
    orangeLight.position.set(-3, -1, 3)
    scene.add(orangeLight)

    const fillLight = new THREE.PointLight(0xffaa85, 2.0, 10)
    fillLight.position.set(3, 2, 2)
    scene.add(fillLight)

    // 4. Ticket Geometry Group
    const ticketGroup = new THREE.Group()

    // Main Ticket Body: Rounded dimensional plate
    const ticketWidth = 3.6
    const ticketHeight = 2.1
    const ticketDepth = 0.1

    const ticketShape = new THREE.Shape()
    const x = -ticketWidth / 2
    const y = -ticketHeight / 2
    const r = 0.16

    ticketShape.moveTo(x + r, y)
    ticketShape.lineTo(x + ticketWidth - r, y)
    ticketShape.quadraticCurveTo(x + ticketWidth, y, x + ticketWidth, y + r)
    // Stub notch top
    ticketShape.lineTo(x + ticketWidth, y + ticketHeight - r)
    ticketShape.quadraticCurveTo(x + ticketWidth, y + ticketHeight, x + ticketWidth - r, y + ticketHeight)
    ticketShape.lineTo(x + r, y + ticketHeight)
    ticketShape.quadraticCurveTo(x, y + ticketHeight, x, y + ticketHeight - r)
    ticketShape.lineTo(x, y + r)
    ticketShape.quadraticCurveTo(x, y, x + r, y)

    const extrudeSettings = {
      depth: ticketDepth,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.04,
      bevelThickness: 0.04
    }

    const ticketGeometry = new THREE.ExtrudeGeometry(ticketShape, extrudeSettings)
    ticketGeometry.center()

    const ticketMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.1,
      roughness: 0.25,
      clearcoat: 0.8,
      clearcoatRoughness: 0.15,
      transmission: 0.2, // Subtle translucent frosted sheen
      transparent: true,
      opacity: 0.95
    })

    const ticketMesh = new THREE.Mesh(ticketGeometry, ticketMaterial)
    ticketGroup.add(ticketMesh)

    // Holographic Brand Band across the ticket
    const bandGeo = new THREE.BoxGeometry(3.5, 0.45, 0.12)
    const bandMat = new THREE.MeshStandardMaterial({
      color: 0xff5a1f, // Venuvia Orange
      metalness: 0.6,
      roughness: 0.3,
      emissive: 0xff4500,
      emissiveIntensity: 0.2
    })
    const bandMesh = new THREE.Mesh(bandGeo, bandMat)
    bandMesh.position.set(0, 0.45, 0.04)
    ticketGroup.add(bandMesh)

    // Perforation line
    const perfGeo = new THREE.BoxGeometry(0.04, 1.9, 0.15)
    const perfMat = new THREE.MeshBasicMaterial({ color: 0xdedede })
    const perfMesh = new THREE.Mesh(perfGeo, perfMat)
    perfMesh.position.set(0.9, 0, 0.03)
    ticketGroup.add(perfMesh)

    // Abstract Barcode Lines on the ticket stub
    const barcodeGroup = new THREE.Group()
    const barWidths = [0.03, 0.06, 0.02, 0.05, 0.03, 0.08, 0.04, 0.02, 0.06]
    let currentX = 1.15
    for (const w of barWidths) {
      const barGeo = new THREE.BoxGeometry(w, 0.8, 0.12)
      const barMat = new THREE.MeshBasicMaterial({ color: 0x333333 })
      const bar = new THREE.Mesh(barGeo, barMat)
      bar.position.set(currentX, -0.3, 0.04)
      barcodeGroup.add(bar)
      currentX += w + 0.035
    }
    ticketGroup.add(barcodeGroup)

    scene.add(ticketGroup)

    // 5. Floating Dimensional Venue Rings & Confetti particles
    const particlesCount = 28
    const particleGeometry = new THREE.IcosahedronGeometry(0.08, 0)
    const particleMaterial = new THREE.MeshStandardMaterial({
      color: 0xff5a1f,
      roughness: 0.4,
      metalness: 0.7
    })

    const particles: THREE.Mesh[] = []
    for (let i = 0; i < particlesCount; i++) {
      const p = new THREE.Mesh(particleGeometry, particleMaterial)
      const angle = (i / particlesCount) * Math.PI * 2
      const radius = 2.8 + Math.random() * 1.5
      p.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle) * (radius * 0.6) + (Math.random() - 0.5) * 1.2,
        (Math.random() - 0.5) * 2.5
      )
      p.scale.setScalar(0.6 + Math.random() * 0.8)
      scene.add(p)
      particles.push(p)
    }

    // Floating venue halo ring
    const torusGeo = new THREE.TorusGeometry(2.8, 0.02, 16, 64)
    const torusMat = new THREE.MeshBasicMaterial({
      color: 0xffaa85,
      transparent: true,
      opacity: 0.35
    })
    const haloTorus = new THREE.Mesh(torusGeo, torusMat)
    haloTorus.rotation.x = Math.PI / 3
    scene.add(haloTorus)

    // Initial positioning
    ticketGroup.rotation.x = 0.25
    ticketGroup.rotation.y = -0.35
    ticketGroup.rotation.z = 0.08

    // 6. Smooth Mouse Parallax
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      mouseX = ((event.clientX - rect.left) / rect.width) * 2 - 1
      mouseY = -(((event.clientY - rect.top) / rect.height) * 2 - 1)
    }

    window.addEventListener('mousemove', handleMouseMove)

    // 7. Animation Loop with smooth damping
    let animationFrameId: number
    let clock = new THREE.Clock()

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)
      const elapsedTime = clock.getElapsedTime()

      // Smooth pointer interpolation
      targetX += (mouseX - targetX) * 0.05
      targetY += (mouseY - targetY) * 0.05

      // Gentle floating oscillation
      const floatY = Math.sin(elapsedTime * 1.5) * 0.12
      const floatRotZ = Math.cos(elapsedTime * 1.2) * 0.04

      ticketGroup.position.y = floatY
      ticketGroup.rotation.y = -0.35 + targetX * 0.45
      ticketGroup.rotation.x = 0.25 - targetY * 0.35
      ticketGroup.rotation.z = 0.08 + floatRotZ + targetX * 0.1

      // Rotate particles and halo
      haloTorus.rotation.z = elapsedTime * 0.15
      particles.forEach((p, idx) => {
        p.rotation.x += 0.02
        p.rotation.y += 0.02
        p.position.y += Math.sin(elapsedTime * 2 + idx) * 0.003
      })

      renderer.render(scene, camera)
    }

    animate()

    // 8. Resize Handler
    const handleResize = () => {
      if (!container) return
      camera.aspect = container.clientWidth / container.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.clientWidth, container.clientHeight)
    }

    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [])

  // Static Fallback if WebGL disabled/unavailable
  if (!webglSupported) {
    return (
      <div className="w-full h-full flex items-center justify-center p-8">
        <div className="relative w-80 h-48 bg-gradient-to-tr from-brand-500 to-amber-400 rounded-2xl shadow-2xl p-6 text-white transform rotate-6 border border-white/20">
          <div className="flex justify-between items-start">
            <span className="font-bold tracking-widest text-xs uppercase opacity-90">VIP ADMISSION</span>
            <span className="text-xs bg-white/25 px-2 py-0.5 rounded-full font-mono">₹ LIVE</span>
          </div>
          <div className="mt-6">
            <p className="text-xl font-bold">VENUVIA EXPERIENCE</p>
            <p className="text-xs opacity-80 mt-1">Discover Life Out There</p>
          </div>
          <div className="absolute bottom-4 right-4 text-xs font-mono opacity-70">
            TKT-2026-VIP
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-full min-h-[380px] lg:min-h-[460px] cursor-grab active:cursor-grabbing relative"
      aria-label="Interactive 3D Venuvia Ticket Scene"
    />
  )
}
