import { memo, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Lightformer, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

interface Quality { mobile: boolean; reduce: boolean }

/** マウス(タッチ)位置に合わせてゆっくり追従するグループ */
function MainObject({ mobile, reduce }: Quality) {
  const group = useRef<THREE.Group>(null)
  const ring = useRef<THREE.Mesh>(null)
  const ring2 = useRef<THREE.Mesh>(null)

  useFrame((state, dt) => {
    if (reduce) return
    const g = group.current
    if (g) {
      const tx = state.pointer.x * 0.5
      const ty = -state.pointer.y * 0.35
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, tx, 2.2, dt)
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, ty, 2.2, dt)
      g.position.x = THREE.MathUtils.damp(g.position.x, state.pointer.x * 0.25, 2, dt)
    }
    if (ring.current) ring.current.rotation.z += dt * 0.25
    if (ring2.current) ring2.current.rotation.z -= dt * 0.18
  })

  const seg = mobile ? 64 : 128
  return (
    <group ref={group} position={[0, mobile ? 1.3 : 0.85, 0]} scale={mobile ? 0.8 : 0.95}>
      <Float speed={reduce ? 0 : 1.4} rotationIntensity={reduce ? 0 : 0.35} floatIntensity={reduce ? 0 : 0.9}>
        <mesh castShadow>
          <sphereGeometry args={[1.25, seg, seg]} />
          <MeshDistortMaterial
            color="#8fd3ff" distort={reduce ? 0 : 0.22} speed={1.1}
            roughness={0.08} metalness={0.05} clearcoat={1} clearcoatRoughness={0.05}
            transmission={mobile ? 0 : 0.35} thickness={1.2} ior={1.35}
            envMapIntensity={1.4}
          />
        </mesh>
        <mesh ref={ring} rotation={[Math.PI / 2.2, 0.2, 0]}>
          <torusGeometry args={[1.95, 0.035, 24, mobile ? 96 : 200]} />
          <meshPhysicalMaterial color="#ffffff" roughness={0.1} metalness={0.3} clearcoat={1} envMapIntensity={1.6} />
        </mesh>
        <mesh ref={ring2} rotation={[Math.PI / 2.8, -0.5, 0.4]}>
          <torusGeometry args={[2.3, 0.02, 16, mobile ? 80 : 160]} />
          <meshPhysicalMaterial color="#bfe6ff" roughness={0.15} clearcoat={1} envMapIntensity={1.4} />
        </mesh>
      </Float>
    </group>
  )
}

/** 背景に浮かぶ半透明の球体 */
function Bubbles({ mobile, reduce }: Quality) {
  const bubbles = useMemo(() => {
    const n = mobile ? 6 : 12
    // 見た目が毎回同じになるよう固定の疑似乱数を使用
    let s = 7
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
    return Array.from({ length: n }, () => ({
      pos: [(rnd() - 0.5) * 11, (rnd() - 0.5) * 6, -1 - rnd() * 5] as [number, number, number],
      r: 0.18 + rnd() * 0.5,
      speed: 0.6 + rnd() * 1.2,
    }))
  }, [mobile])
  return (
    <>
      {bubbles.map((b, i) => (
        <Float key={i} speed={reduce ? 0 : b.speed} floatIntensity={reduce ? 0 : 1.6} rotationIntensity={0}>
          <mesh position={b.pos}>
            <sphereGeometry args={[b.r, 32, 32]} />
            <meshPhysicalMaterial color="#e6f6ff" transparent opacity={0.55} roughness={0.05} clearcoat={1} envMapIntensity={1.6} />
          </mesh>
        </Float>
      ))}
    </>
  )
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-4, -1, 3]} intensity={18} color="#9edcff" />
      {/* 画像ファイル不要のスタジオ風環境光 */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={4} position={[0, 5, -6]} scale={[14, 4, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={2.5} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 4, 1]} color="#bfe6ff" />
        <Lightformer form="circle" intensity={3} position={[5, 2, 3]} scale={4} color="#ffffff" />
        <Lightformer form="ring" intensity={2} position={[0, -3, 4]} scale={5} color="#7cc8f5" />
      </Environment>
    </>
  )
}

function HeroScene({ mobile, reduce }: Quality) {
  return (
    <Canvas
      dpr={mobile ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, mobile ? 9.5 : 7.6], fov: 40 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
      shadows={!mobile}
      frameloop={reduce ? 'demand' : 'always'}
      aria-hidden
    >
      <Lights />
      <MainObject mobile={mobile} reduce={reduce} />
      <Bubbles mobile={mobile} reduce={reduce} />
      {!mobile && <ContactShadows position={[0, -1.9, 0]} opacity={0.22} scale={9} blur={2.8} far={4} color="#4aa7e0" frames={reduce ? 1 : Infinity} />}
    </Canvas>
  )
}

export default memo(HeroScene)
