import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Stars } from '@react-three/drei';
import * as THREE from 'three';

interface Scene3DProps {
  scrollProgress: number;
}

const NEON_COLORS = ['#ff6eb4', '#5cefff', '#b388ff', '#c8ff6e', '#ff9a5c'];

function NeonShape({
  position,
  color,
  geometry,
  speed = 1,
}: {
  position: [number, number, number];
  color: string;
  geometry: 'torus' | 'icosa' | 'octa' | 'box';
  speed?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.15 * speed;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2 * speed;
  });

  const geo = useMemo(() => {
    switch (geometry) {
      case 'torus':
        return <torusKnotGeometry args={[0.6, 0.18, 128, 16]} />;
      case 'icosa':
        return <icosahedronGeometry args={[0.7, 1]} />;
      case 'octa':
        return <octahedronGeometry args={[0.65, 0]} />;
      case 'box':
        return <boxGeometry args={[0.8, 0.8, 0.8]} />;
    }
  }, [geometry]);

  return (
    <Float speed={1.5 * speed} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh ref={meshRef} position={position}>
        {geo}
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.8}
          distort={0.25}
          speed={2}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  );
}

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 800;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30;

      const c = new THREE.Color(NEON_COLORS[i % NEON_COLORS.length]);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} vertexColors transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

export function Scene3D({ scrollProgress }: Scene3DProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.position.y = scrollProgress * 8;
    groupRef.current.rotation.y = scrollProgress * Math.PI * 0.5;
  });

  return (
    <>
      <color attach="background" args={['#08080e']} />
      <fog attach="fog" args={['#08080e', 8, 25]} />

      <ambientLight intensity={0.15} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#ff6eb4" />
      <pointLight position={[-5, -3, 3]} intensity={1.2} color="#5cefff" />
      <pointLight position={[0, 4, -5]} intensity={0.8} color="#b388ff" />

      <group ref={groupRef}>
        <NeonShape position={[-3, 1, -2]} color="#ff6eb4" geometry="torus" speed={0.8} />
        <NeonShape position={[3.5, -1, -3]} color="#5cefff" geometry="icosa" speed={1.2} />
        <NeonShape position={[-2, -2.5, -4]} color="#b388ff" geometry="octa" />
        <NeonShape position={[2, 2.5, -5]} color="#c8ff6e" geometry="box" speed={0.6} />
        <NeonShape position={[0, 0, -6]} color="#ff9a5c" geometry="torus" speed={1.5} />
        <NeonShape position={[-4, 3, -7]} color="#5cefff" geometry="box" />
        <NeonShape position={[4, -3, -8]} color="#ff6eb4" geometry="icosa" speed={0.9} />
        <ParticleField />
      </group>

      <Stars radius={50} depth={30} count={2000} factor={3} saturation={0.5} fade speed={0.5} />
    </>
  );
}
