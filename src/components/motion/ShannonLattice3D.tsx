"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { Component, Suspense, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function LatticeGeometry({ reducedMotion }: { reducedMotion: boolean }) {
  const outerRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const outerEdges = useMemo(
    () => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.75, 1)),
    []
  );

  const innerEdges = useMemo(
    () => new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.96, 0)),
    []
  );

  const bitNodes = useMemo(() => {
    const phi = Math.PI * (3 - Math.sqrt(5));
    return Array.from({ length: 14 }, (_, i) => {
      const y = 1 - (i / 13) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;
      return new THREE.Vector3(
        Math.cos(theta) * r * 1.76,
        y * 1.76,
        Math.sin(theta) * r * 1.76
      );
    });
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.16;
      outerRef.current.rotation.x = THREE.MathUtils.lerp(
        outerRef.current.rotation.x,
        state.pointer.y * 0.25,
        0.04
      );
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.28;
      innerRef.current.rotation.z += delta * 0.12;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.1;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.4} rotationIntensity={0.22} floatIntensity={0.35}>
      <group ref={outerRef}>
        {/* Outer Information Channel Geodesic Wireframe (Burnt Copper) */}
        <lineSegments geometry={outerEdges}>
          <lineBasicMaterial color="#C4774A" transparent opacity={0.72} />
        </lineSegments>

        {/* Inner Entropy Core (Muted Sage) */}
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.96, 0]} />
          <meshStandardMaterial
            color="#343B32"
            roughness={0.5}
            metalness={0.35}
            transparent
            opacity={0.78}
          />
          <lineSegments geometry={innerEdges}>
            <lineBasicMaterial color="#A7B39A" transparent opacity={0.85} />
          </lineSegments>
        </mesh>

        {/* Equatorial Signal Ring (Warm Ivory) */}
        <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.2, 0]}>
          <torusGeometry args={[2.25, 0.014, 12, 96]} />
          <meshBasicMaterial color="#A7B39A" transparent opacity={0.45} />
        </mesh>

        {/* Quantized Bit Nodes */}
        {bitNodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[idx % 3 === 0 ? 0.065 : 0.045, 12, 12]} />
            <meshBasicMaterial
              color={idx % 2 === 0 ? "#F3EFE5" : "#C4774A"}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function GeometricFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 280 280"
        className="h-60 w-60 opacity-85"
        aria-hidden="true"
      >
        <circle
          cx="140"
          cy="140"
          r="105"
          fill="none"
          stroke="#C4774A"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <polygon
          points="140,36 230,88 230,192 140,244 50,192 50,88"
          fill="rgba(52,59,50,0.35)"
          stroke="#A7B39A"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        <polygon
          points="140,68 202,140 140,212 78,140"
          fill="none"
          stroke="#C4774A"
          strokeOpacity="0.8"
          strokeWidth="1.2"
        />
        <circle cx="140" cy="36" r="4" fill="#F3EFE5" />
        <circle cx="230" cy="88" r="4" fill="#C4774A" />
        <circle cx="50" cy="192" r="4" fill="#A7B39A" />
      </svg>
    </div>
  );
}

export function ShannonLattice3D() {
  const shouldReduce = useReducedMotion();

  return (
    <div className="relative h-[280px] w-full sm:h-[320px]">
      <WebGLErrorBoundary fallback={<GeometricFallback />}>
        <Suspense fallback={<GeometricFallback />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 5.4], fov: 42 }}
            gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
          >
            <ambientLight intensity={0.75} color="#F3EFE5" />
            <directionalLight position={[4, 4, 4]} intensity={1.15} color="#C4774A" />
            <directionalLight position={[-4, -3, -2]} intensity={0.6} color="#A7B39A" />
            <LatticeGeometry reducedMotion={Boolean(shouldReduce)} />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
      <div className="pointer-events-none absolute right-3 bottom-3 rounded-md border border-[#A7B39A]/25 bg-[#171A17]/80 px-2.5 py-1 font-mono text-[10px] tracking-widest text-[#A7B39A] uppercase backdrop-blur-sm">
        C = B log₂(1 + S/N)
      </div>
    </div>
  );
}
