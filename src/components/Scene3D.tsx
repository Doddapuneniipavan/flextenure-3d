import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial, RoundedBox } from "@react-three/drei";
import { Suspense, useMemo, useRef, useState, useEffect } from "react";
import * as THREE from "three";

function CreditCard({
  position,
  rotation,
  color = "#0a0a0a",
  accent = "#f0c870",
  delay = 0,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  color?: string;
  accent?: string;
  delay?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime + delay;
    ref.current.rotation.y = rotation[1] + Math.sin(t * 0.4) * 0.15;
    ref.current.rotation.x = rotation[0] + Math.cos(t * 0.3) * 0.08;
    ref.current.position.y = position[1] + Math.sin(t * 0.6) * 0.15;
  });
  return (
    <group ref={ref} position={position} rotation={rotation}>
      {/* Card body */}
      <RoundedBox args={[2.2, 1.4, 0.05]} radius={0.08} smoothness={6}>
        <meshPhysicalMaterial
          color={color}
          metalness={0.95}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={1.6}
        />
      </RoundedBox>
      {/* Gold accent strip */}
      <mesh position={[0, 0.45, 0.026]}>
        <planeGeometry args={[2.0, 0.18]} />
        <meshStandardMaterial
          color={accent}
          metalness={1}
          roughness={0.2}
          emissive={accent}
          emissiveIntensity={0.15}
        />
      </mesh>
      {/* Chip */}
      <RoundedBox args={[0.32, 0.26, 0.015]} radius={0.03} position={[-0.7, 0.05, 0.028]}>
        <meshStandardMaterial color="#d9b76a" metalness={1} roughness={0.35} />
      </RoundedBox>
      {/* Number lines */}
      {[-0.35, -0.55].map((y, i) => (
        <mesh key={i} position={[0, y, 0.026]}>
          <planeGeometry args={[1.7, 0.04]} />
          <meshStandardMaterial
            color={accent}
            metalness={0.8}
            roughness={0.3}
            emissive={accent}
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

function Particles({ count = 120 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, [count]);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.02;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#f0c870"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function GlassOrb() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.15;
  });
  return (
    <mesh ref={ref} position={[2.5, -1.2, -1]}>
      <sphereGeometry args={[0.7, 64, 64]} />
      <MeshTransmissionMaterial
        thickness={0.8}
        roughness={0.05}
        transmission={1}
        ior={1.4}
        chromaticAberration={0.1}
        backside
        color="#f0c870"
      />
    </mesh>
  );
}

function Scene({ mouseRef }: { mouseRef: React.MutableRefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      mouseRef.current.x * 0.25,
      0.05,
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -mouseRef.current.y * 0.15,
      0.05,
    );
  });

  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 5, 5]} intensity={1.4} color="#f0c870" />
      <directionalLight position={[-5, -2, 3]} intensity={0.6} color="#c8922a" />
      <pointLight position={[0, 0, 3]} intensity={2} color="#f0c870" distance={8} />
      <spotLight
        position={[0, 6, 4]}
        angle={0.5}
        penumbra={1}
        intensity={1.5}
        color="#ffd98a"
        castShadow
      />

      <group ref={group}>
        <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}>
          <CreditCard
            position={[-1.4, 0.6, 0]}
            rotation={[-0.2, 0.4, -0.15]}
            color="#0a0a0a"
            delay={0}
          />
        </Float>
        <Float speed={1.1} rotationIntensity={0.5} floatIntensity={0.8}>
          <CreditCard
            position={[1.5, -0.3, -0.8]}
            rotation={[0.15, -0.5, 0.1]}
            color="#1a1308"
            accent="#c8922a"
            delay={1.2}
          />
        </Float>
        <Float speed={1.7} rotationIntensity={0.3} floatIntensity={0.5}>
          <CreditCard
            position={[0.2, 1.6, -1.6]}
            rotation={[-0.3, 0.1, 0.2]}
            color="#080807"
            accent="#f0c870"
            delay={2.4}
          />
        </Float>
        <GlassOrb />
        <Particles count={150} />
      </group>

      <Suspense fallback={null}>
        <Environment preset="night" />
      </Suspense>
    </>
  );
}

export default function Scene3D() {
  const [ready, setReady] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setReady(true);
    const handleMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  if (!ready) {
    return <div className="fixed inset-0 radial-gold pointer-events-none" />;
  }

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 2]}
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}
    >
      <Scene mouseRef={mouseRef} />
    </Canvas>
  );
}
