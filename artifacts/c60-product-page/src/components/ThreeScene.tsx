import { useRef, useEffect, useState, Component, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

class WebGLErrorBoundary extends Component<{ children: ReactNode; fallback?: ReactNode }, { errored: boolean }> {
  constructor(props: { children: ReactNode; fallback?: ReactNode }) {
    super(props);
    this.state = { errored: false };
  }
  static getDerivedStateFromError() { return { errored: true }; }
  render() {
    if (this.state.errored) return this.props.fallback ?? null;
    return this.props.children;
  }
}

function MixerDrum() {
  const groupRef = useRef<THREE.Group>(null!);
  const outerRingRef = useRef<THREE.Mesh>(null!);
  const innerRef = useRef<THREE.Mesh>(null!);
  const wireRef = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25;
      groupRef.current.rotation.x = Math.sin(Date.now() * 0.0004) * 0.12;
    }
    if (outerRingRef.current) outerRingRef.current.rotation.x += delta * 0.4;
    if (innerRef.current) innerRef.current.rotation.z -= delta * 0.35;
    if (wireRef.current) {
      wireRef.current.rotation.y += delta * 0.15;
      wireRef.current.rotation.x -= delta * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh castShadow>
        <cylinderGeometry args={[0.7, 0.85, 2.2, 32]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.95} roughness={0.15} />
      </mesh>
      <mesh position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.68, 0.68, 0.08, 32]} />
        <meshStandardMaterial color="#FF5A00" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, -1.1, 0]}>
        <cylinderGeometry args={[0.84, 0.84, 0.06, 32]} />
        <meshStandardMaterial color="#FF5A00" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh ref={outerRingRef}>
        <torusGeometry args={[1.3, 0.04, 16, 64]} />
        <meshStandardMaterial color="#FF5A00" metalness={0.9} roughness={0.1} emissive="#FF5A00" emissiveIntensity={0.3} />
      </mesh>
      <mesh ref={innerRef}>
        <torusGeometry args={[1.0, 0.025, 12, 48]} />
        <meshStandardMaterial color="#888888" metalness={0.95} roughness={0.05} />
      </mesh>
      <mesh ref={wireRef}>
        <sphereGeometry args={[1.7, 12, 8]} />
        <meshBasicMaterial color="#FF5A00" wireframe transparent opacity={0.06} />
      </mesh>
      {[0, 60, 120, 180, 240, 300].map((deg, i) => (
        <mesh
          key={i}
          position={[
            Math.cos((deg * Math.PI) / 180) * 0.82,
            0,
            Math.sin((deg * Math.PI) / 180) * 0.82,
          ]}
          rotation={[0, (-deg * Math.PI) / 180, 0]}
        >
          <boxGeometry args={[0.06, 2.0, 0.04]} />
          <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[4, 4, 4]} intensity={2.5} color="#FF5A00" />
      <pointLight position={[-4, -2, -4]} intensity={1.2} color="#ffffff" />
      <pointLight position={[0, 6, 2]} intensity={1.0} color="#cccccc" />
      <MixerDrum />
    </>
  );
}

function isWebGLSupported(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

interface ThreeSceneProps {
  className?: string;
}

export default function ThreeScene({ className }: ThreeSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [supported] = useState(() => isWebGLSupported());

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (!supported) return null;

  return (
    <div ref={containerRef} className={className}>
      <WebGLErrorBoundary fallback={null}>
        <Canvas
          camera={{ position: [0, 0.5, 4.5], fov: 38 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance", failIfMajorPerformanceCaveat: false }}
          dpr={[1, 1.5]}
          frameloop={visible ? "always" : "never"}
        >
          <Scene />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
