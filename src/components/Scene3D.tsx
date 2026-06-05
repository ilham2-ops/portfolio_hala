import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere, Torus, Box } from '@react-three/drei'
import * as THREE from 'three'

function FloatingOrb({ position, color, speed = 1 }: { position: [number, number, number]; color: string; speed?: number }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.2 * speed
      ref.current.rotation.y = state.clock.elapsedTime * 0.3 * speed
    }
  })
  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={1.2}>
      <Sphere ref={ref} args={[0.55, 64, 64]} position={position}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.3}
          speed={1.8}
          roughness={0.25}
          metalness={0.65}
          emissive={color}
          emissiveIntensity={0.08}
        />
      </Sphere>
    </Float>
  )
}

function Ring({ position, color }: { position: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (ref.current) ref.current.rotation.z = state.clock.elapsedTime * 0.5
  })
  return (
    <Torus ref={ref} args={[1.2, 0.04, 16, 100]} position={position}>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} metalness={0.9} roughness={0.1} />
    </Torus>
  )
}

function DataCube() {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.15
      ref.current.rotation.y = state.clock.elapsedTime * 0.25
    }
  })
  return (
    <Float speed={1.5} rotationIntensity={0.6} floatIntensity={0.8}>
      <Box ref={ref} args={[0.7, 0.7, 0.7]} position={[2.2, -0.5, -1]}>
        <meshStandardMaterial color="#d4af9a" wireframe metalness={0.6} roughness={0.3} />
      </Box>
    </Float>
  )
}

function Particles() {
  const count = 120
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8
    }
    return pos
  }, [])

  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.02
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#c4b5fd" transparent opacity={0.7} sizeAttenuation />
    </points>
  )
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#fff5f7" />
      <pointLight position={[-3, 2, 2]} intensity={0.7} color="#e8b4b8" />
      <pointLight position={[3, -2, 1]} intensity={0.5} color="#d4af9a" />
      <FloatingOrb position={[-1.8, 0.8, 0]} color="#e8b4b8" speed={1} />
      <FloatingOrb position={[1.5, -0.3, 0.5]} color="#d4af9a" speed={1.2} />
      <FloatingOrb position={[0.2, 1.2, -0.8]} color="#c9a0dc" speed={0.8} />
      <Ring position={[0, 0, -0.5]} color="#c9956b" />
      <DataCube />
      <Particles />
    </>
  )
}

export default function Scene3D() {
  return (
    <div className="scene-3d">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <SceneContent />
      </Canvas>
    </div>
  )
}
