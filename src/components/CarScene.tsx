import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function Wheel({ position }: { position: [number, number, number] }) {
  return <group position={position} rotation={[Math.PI / 2, 0, 0]}>
    <mesh castShadow receiveShadow><cylinderGeometry args={[0.43, 0.43, 0.25, 48]} /><meshStandardMaterial color="#090b0e" metalness={0.55} roughness={0.42} /></mesh>
    <mesh position={[0, 0.14, 0]}><cylinderGeometry args={[0.25, 0.25, 0.025, 12]} /><meshStandardMaterial color="#aeb5bc" metalness={0.9} roughness={0.2} /></mesh>
    <mesh position={[0, 0.16, 0]}><cylinderGeometry args={[0.075, 0.075, 0.03, 24]} /><meshStandardMaterial color="#252a30" metalness={0.8} /></mesh>
  </group>
}

function SportsCar() {
  const group = useRef<THREE.Group>(null)
  const bodyMat = new THREE.MeshPhysicalMaterial({ color: '#b92d19', metalness: 0.78, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08 })
  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, -0.22 + state.pointer.x * 0.13, 3, delta)
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.035
  })
  return <group ref={group} scale={1.12} rotation={[0, -0.22, 0]}>
    {/* Sculpted low-slung body: custom extruded silhouette, not a flat image */}
    <mesh position={[0, 0.72, 0]} castShadow receiveShadow material={bodyMat}>
      <boxGeometry args={[4.25, 0.62, 1.72, 8, 2, 4]} />
    </mesh>
    <mesh position={[-0.05, 1.06, 0]} castShadow material={bodyMat}>
      <boxGeometry args={[2.05, 0.5, 1.45, 8, 2, 4]} />
    </mesh>
    <mesh position={[0.12, 1.32, 0]} rotation={[0, 0, -0.02]} castShadow>
      <boxGeometry args={[1.62, 0.48, 1.28]} />
      <meshPhysicalMaterial color="#111820" metalness={0.85} roughness={0.12} clearcoat={1} transparent opacity={0.92} />
    </mesh>
    <mesh position={[0, 0.49, 0]} castShadow><boxGeometry args={[3.8, 0.18, 1.78]} /><meshStandardMaterial color="#090b0e" metalness={0.5} roughness={0.3} /></mesh>
    {([-1.28, 1.28] as const).map(x => <Wheel key={x} position={[x, 0.48, 0.91]} />)}
    {([-1.28, 1.28] as const).map(x => <Wheel key={`back-${x}`} position={[x, 0.48, -0.91]} />)}
    <mesh position={[2.13, 0.72, 0]}><boxGeometry args={[0.06, 0.13, 1.25]} /><meshStandardMaterial color="#ffb49e" emissive="#ff3c18" emissiveIntensity={2.2} /></mesh>
    <mesh position={[-2.13, 0.75, 0]}><boxGeometry args={[0.06, 0.12, 1.25]} /><meshStandardMaterial color="#ff3422" emissive="#ff1f12" emissiveIntensity={1.8} /></mesh>
    <mesh position={[0.25, 0.45, 0]}><boxGeometry args={[2.7, 0.08, 1.25]} /><meshStandardMaterial color="#0a0c0f" metalness={0.3} /></mesh>
    <mesh position={[0, 1.0, 0.735]}><boxGeometry args={[0.9, 0.025, 0.012]} /><meshStandardMaterial color="#ff5a1f" emissive="#ff5a1f" emissiveIntensity={1.5} /></mesh>
  </group>
}

function SceneContent() {
  return <>
    <ambientLight intensity={0.55} />
    <spotLight position={[3, 7, 5]} angle={0.55} penumbra={0.8} intensity={150} color="#fff0e8" castShadow />
    <spotLight position={[-5, 3, -3]} angle={0.65} penumbra={1} intensity={110} color="#ff5428" />
    <pointLight position={[1, 2, 4]} intensity={35} color="#d9e8ff" />
    <Float speed={1.2} rotationIntensity={0.025} floatIntensity={0.25}>
      <SportsCar />
    </Float>
    <ContactShadows position={[0, 0.02, 0]} opacity={0.62} scale={11} blur={2.8} far={5} />
    <Sparkles count={55} scale={[8, 3, 5]} size={1.2} speed={0.16} opacity={0.3} color="#ffb08d" />
    <Environment preset="city" />
  </>
}

function CameraRig() {
  useFrame((state, delta) => {
    const scroll = typeof window === 'undefined' ? 0 : Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4)
    const targetX = 5.4 + state.pointer.x * 0.22 - scroll * 0.28
    const targetY = 2.8 + state.pointer.y * 0.12 - scroll * 0.12
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetX, 2.2, delta)
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetY, 2.2, delta)
    state.camera.lookAt(0, 0.7, 0)
  })
  return null
}

export default function CarScene() {
  return <div className="car-scene" aria-label="Интерактивная трёхмерная сцена спортивного автомобиля">
    <Canvas fallback={<div className="scene-fallback">APEX GARAGE <span>PRECISION IN MOTION</span></div>} shadows camera={{ position: [5.4, 2.8, 6.7], fov: 34 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
      <Suspense fallback={null}><CameraRig /><SceneContent /></Suspense>
    </Canvas>
  </div>
}
