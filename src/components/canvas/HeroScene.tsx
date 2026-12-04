"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

type SceneProps = {
  /** Fewer points and a lower pixel ratio for phones. */
  small: boolean;
  /** Fires once the first frame is ready, and if the WebGL context is lost. */
  onReady: () => void;
  onContextLost: () => void;
  /** When false the render loop is paused (hero scrolled off-screen). */
  active: boolean;
};

const CYAN = new THREE.Color("#00e5ff");

/** Soft round sprite so points render as dots instead of squares. */
function makeDotTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.4, "rgba(255,255,255,0.8)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}
const smooth = (x: number) => x * x * (3 - 2 * x);

/**
 * One field of points that morphs between two layouts: a rolling "data
 * surface" and a "code/network" sphere. Scroll drives the morph; a slow idle
 * sine keeps it alive before the visitor scrolls. The pointer tilts the field.
 */
function PointField({ small }: { small: boolean }) {
  const cols = small ? 18 : 30;
  const rows = small ? 12 : 20;
  const count = cols * rows;

  const pointsRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const tilt = useRef({ x: 0, y: 0 });
  const size = useThree((s) => s.size);
  const dot = useMemo(() => makeDotTexture(), []);

  const { surface, sphere, positions } = useMemo(() => {
    const surface = new Float32Array(count * 3);
    const sphere = new Float32Array(count * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const c = i % cols;
      const r = Math.floor(i / cols);
      surface[i * 3] = (c / (cols - 1) - 0.5) * 7;
      surface[i * 3 + 2] = (r / (rows - 1) - 0.5) * 4.6;

      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = golden * i;
      sphere[i * 3] = Math.cos(theta) * radius * 2.1;
      sphere[i * 3 + 1] = y * 2.1;
      sphere[i * 3 + 2] = Math.sin(theta) * radius * 2.1;
    }
    return { surface, sphere, positions: new Float32Array(count * 3) };
  }, [cols, rows, count]);

  // Pointer is tracked on window so text layered above the canvas can't block it.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame(({ clock }, delta) => {
    const points = pointsRef.current;
    const group = groupRef.current;
    if (!points || !group) return;

    const t = clock.elapsedTime;
    const scroll = Math.min(Math.max(window.scrollY / (window.innerHeight * 0.9), 0), 1);
    const idle = 0.5 + 0.5 * Math.sin(t * 0.4);
    const morph = smooth(Math.min(1, idle * (1 - scroll) + scroll * 1.15));

    const attr = points.geometry.attributes.position;
    const out = attr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const sx = surface[i * 3];
      const sz = surface[i * 3 + 2];
      const sy = Math.sin(sx * 1.3 + t) * 0.35 + Math.cos(sz * 1.7 + t * 0.8) * 0.3;
      out[i * 3] = sx + (sphere[i * 3] - sx) * morph;
      out[i * 3 + 1] = sy + (sphere[i * 3 + 1] - sy) * morph;
      out[i * 3 + 2] = sz + (sphere[i * 3 + 2] - sz) * morph;
    }
    attr.needsUpdate = true;

    // Ease toward the pointer so the motion feels weighty, not twitchy.
    const k = 1 - Math.exp(-delta * 3);
    tilt.current.x += (pointer.current.y * 0.3 - tilt.current.x) * k;
    tilt.current.y += (pointer.current.x * 0.45 - tilt.current.y) * k;
    group.rotation.x = 0.35 + tilt.current.x;
    group.rotation.y = t * 0.12 + tilt.current.y;
    group.position.x = size.width / size.height > 1.2 ? 1.7 : 0;
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={CYAN}
          map={dot}
          alphaMap={dot}
          size={small ? 0.1 : 0.13}
          sizeAttenuation
          transparent
          opacity={small ? 0.5 : 0.9}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export default function HeroScene({ small, onReady, onContextLost, active }: SceneProps) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={small ? 1 : [1, 1.5]}
      camera={{ position: [0, 0, small ? 9 : 6.5], fov: 45 }}
      gl={{ antialias: !small, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onContextLost();
        });
        onReady();
      }}
    >
      <PointField small={small} />
    </Canvas>
  );
}
