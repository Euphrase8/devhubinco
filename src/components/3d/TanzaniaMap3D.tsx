import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

function TanzaniaShape() {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  
  // Simplified Tanzania outline as a 3D extrusion
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    // Simplified Tanzania shape coordinates (normalized)
    s.moveTo(0, 0.8);
    s.lineTo(0.3, 1);
    s.lineTo(0.6, 0.95);
    s.lineTo(0.9, 0.85);
    s.lineTo(1, 0.6);
    s.lineTo(0.95, 0.3);
    s.lineTo(0.85, 0.1);
    s.lineTo(0.7, 0);
    s.lineTo(0.4, 0.05);
    s.lineTo(0.2, 0.15);
    s.lineTo(0.1, 0.35);
    s.lineTo(0.05, 0.55);
    s.lineTo(0, 0.8);
    return s;
  }, []);

  const extrudeSettings = useMemo(() => ({
    steps: 2,
    depth: 0.15,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 3,
  }), []);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1 + 0.1;
    }
    if (glowRef.current) {
      glowRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      glowRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1 + 0.1;
      const scale = 1.05 + Math.sin(state.clock.elapsedTime * 2) * 0.02;
      glowRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group position={[-0.5, -0.5, 0]}>
      {/* Glow layer */}
      <mesh ref={glowRef}>
        <extrudeGeometry args={[shape, { ...extrudeSettings, depth: 0.05 }]} />
        <meshBasicMaterial color="#8b2635" transparent opacity={0.3} />
      </mesh>
      
      {/* Main shape */}
      <mesh ref={meshRef}>
        <extrudeGeometry args={[shape, extrudeSettings]} />
        <meshStandardMaterial
          color="#1a1f35"
          metalness={0.8}
          roughness={0.2}
          emissive="#6b1f2a"
          emissiveIntensity={0.15}
        />
      </mesh>
      
      {/* Location markers */}
      <LocationMarker position={[0.5, 0.6, 0.2]} label="Dar es Salaam" />
      <LocationMarker position={[0.35, 0.75, 0.2]} label="Dodoma" />
      <LocationMarker position={[0.25, 0.45, 0.2]} label="Mwanza" />
    </group>
  );
}

function LocationMarker({ position, label }: { position: [number, number, number]; label: string }) {
  const markerRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (markerRef.current) {
      markerRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2 + position[0] * 10) * 0.02;
    }
  });

  return (
    <group ref={markerRef} position={position}>
      {/* Marker pin */}
      <mesh>
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshStandardMaterial
          color="#8b2635"
          emissive="#ff4444"
          emissiveIntensity={0.8}
        />
      </mesh>
      {/* Glow ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.04, 0.06, 32]} />
        <meshBasicMaterial color="#8b2635" transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>
      {/* Light beam */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.005, 0.02, 0.3, 8]} />
        <meshBasicMaterial color="#8b2635" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

function FloatingParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  
  const particleCount = 100;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 4;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 4;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      particlesRef.current.rotation.x = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color="#8b2635"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function GlowingRings() {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = state.clock.elapsedTime * 0.3;
      ring1Ref.current.rotation.z = state.clock.elapsedTime * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = state.clock.elapsedTime * 0.4;
      ring2Ref.current.rotation.x = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <>
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.2, 0.01, 16, 100]} />
        <meshBasicMaterial color="#8b2635" transparent opacity={0.3} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[1.4, 0.008, 16, 100]} />
        <meshBasicMaterial color="#4a5568" transparent opacity={0.2} />
      </mesh>
    </>
  );
}

export default function TanzaniaMap3D() {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 2.5], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[2, 2, 2]} intensity={1} color="#ffffff" />
        <pointLight position={[-2, -2, 2]} intensity={0.5} color="#8b2635" />
        <spotLight
          position={[0, 3, 2]}
          angle={0.3}
          penumbra={0.8}
          intensity={1.5}
          color="#8b2635"
        />

        {/* Central 3D map REMOVED */}
        {/* <TanzaniaShape /> */}

        {/* Remaining elements */}
        <FloatingParticles />
        <GlowingRings />
      </Canvas>
    </div>
  );
}

