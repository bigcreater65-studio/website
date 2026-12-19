import { useMemo, useRef, type MutableRefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles, Line } from '@react-three/drei'
import * as THREE from 'three'

const NODE_COUNT = 14
// Subtle push-in as the hero scrolls past; kept small so it reads as depth, not a jump cut.
const SCROLL_Z_RANGE = 1.2

function useNodePositions() {
  return useMemo(() => {
    const positions: [number, number, number][] = []
    for (let i = 0; i < NODE_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 2.6 + Math.random() * 1.4
      positions.push([r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta) * 0.6, r * Math.cos(phi)])
    }
    return positions
  }, [])
}

function Nodes({ scrollProgress }: { scrollProgress?: MutableRefObject<number> }) {
  const positions = useNodePositions()
  const groupRef = useRef<THREE.Group>(null)

  // Connect each node to its two nearest neighbors for a network look.
  const connections = useMemo(() => {
    const lines: [[number, number, number], [number, number, number]][] = []
    positions.forEach((p, i) => {
      const dists = positions
        .map((q, j) => ({ j, d: i === j ? Infinity : new THREE.Vector3(...p).distanceTo(new THREE.Vector3(...q)) }))
        .sort((a, b) => a.d - b.d)
      dists.slice(0, 2).forEach(({ j }) => {
        lines.push([p, positions[j]])
      })
    })
    return lines
  }, [positions])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08
      groupRef.current.rotation.x = Math.sin(Date.now() * 0.00008) * 0.1
      const progress = scrollProgress?.current ?? 0
      groupRef.current.position.z = -progress * SCROLL_Z_RANGE
    }
  })

  return (
    <group ref={groupRef}>
      {positions.map((p, i) => (
        <mesh key={i} position={p}>
          <icosahedronGeometry args={[i % 3 === 0 ? 0.16 : 0.09, 0]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? '#06b6d4' : '#2563eb'}
            emissive={i % 3 === 0 ? '#06b6d4' : '#2563eb'}
            emissiveIntensity={0.25}
            roughness={0.3}
          />
        </mesh>
      ))}
      {connections.map(([a, b], i) => (
        <Line key={i} points={[a, b]} color="#2563eb" transparent opacity={0.14} lineWidth={1} />
      ))}
    </group>
  )
}

export default function Hero3DScene({ scrollProgress }: { scrollProgress?: MutableRefObject<number> }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7], fov: 45 }}
      gl={{ antialias: true, powerPreference: 'low-power' }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={40} color="#3478f6" />
      <pointLight position={[-5, -3, -5]} intensity={20} color="#27d8e8" />
      <Nodes scrollProgress={scrollProgress} />
      <Sparkles count={50} scale={[8, 5, 4]} size={1.6} speed={0.25} opacity={0.35} color="#2563eb" />
    </Canvas>
  )
}
