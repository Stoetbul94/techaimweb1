"use client";

import { Edges, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

const GREEN = "#3f7f66";
const CRIMSON = "#A80038";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function useLogoTexture() {
  return useMemo(() => {
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 256;
    const ctx = c.getContext("2d");
    if (!ctx) return null;
    ctx.clearRect(0, 0, c.width, c.height);
    // ring mark
    ctx.lineWidth = 16;
    [96, 64, 32].forEach((r) => {
      ctx.strokeStyle = CRIMSON;
      ctx.beginPath();
      ctx.arc(130, 128, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.fillStyle = "#0b0b0b";
    ctx.font = "italic 900 132px Arial, Helvetica, sans-serif";
    ctx.textBaseline = "middle";
    ctx.fillText("TECH AIM", 260, 118);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }, []);
}

/**
 * Match 10 style target. `progress` (0..1) is driven by page scroll:
 * 0.00-0.20 turn into view, 0.20-0.50 open up (exploded view),
 * 0.50-0.65 close, 0.65-0.85 shot lands, 0.85-1 settle.
 */
export default function TargetModel({ progress }: { progress: MutableRefObject<number> }) {
  const root = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Group>(null);
  const face = useRef<THREE.Group>(null);
  const sensors = useRef<THREE.Group>(null);
  const back = useRef<THREE.Group>(null);
  const shot = useRef<THREE.Mesh>(null);
  const scan = useRef<THREE.Mesh>(null);
  const ripple = useRef<THREE.Mesh>(null);
  const beams = useRef<THREE.Group>(null);
  const logo = useLogoTexture();

  // housing: 2.2 wide x 3 high x 0.5 deep; window centred above middle
  const win = { w: 0.8, h: 1.0, y: 0.45 };

  const frontGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    const w = 2.2, h = 3, r = 0.08;
    shape.moveTo(-w / 2 + r, -h / 2);
    shape.lineTo(w / 2 - r, -h / 2);
    shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    shape.lineTo(w / 2, h / 2 - r);
    shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    shape.lineTo(-w / 2 + r, h / 2);
    shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    shape.lineTo(-w / 2, -h / 2 + r);
    shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    const hole = new THREE.Path();
    hole.moveTo(-win.w / 2, win.y - win.h / 2);
    hole.lineTo(win.w / 2, win.y - win.h / 2);
    hole.lineTo(win.w / 2, win.y + win.h / 2);
    hole.lineTo(-win.w / 2, win.y + win.h / 2);
    hole.lineTo(-win.w / 2, win.y - win.h / 2);
    shape.holes.push(hole);
    const g = new THREE.ExtrudeGeometry(shape, { depth: 0.06, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3 });
    g.translate(0, 0, -0.03);
    return g;
  }, [win.h, win.w, win.y]);

  useFrame(({ clock, pointer }, delta) => {
    const p = progress.current;
    const t = clock.elapsedTime;
    if (!root.current) return;

    // turn from 3/4 view to front, then to side for exploded view, back to front for the shot
    const intro = smooth(0, 0.2, p);
    const open = smooth(0.2, 0.42, p) - smooth(0.5, 0.64, p);
    const yaw = THREE.MathUtils.lerp(-0.75, -0.15, intro) - open * 0.75 + smooth(0.85, 1, p) * 0.35;
    const targetRot = yaw + pointer.x * 0.12 + Math.sin(t * 0.5) * 0.03;
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, targetRot, 6, delta);
    root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, 0.08 - pointer.y * 0.08 + open * 0.12, 6, delta);
    root.current.position.y = Math.sin(t * 0.8) * 0.04;
    const scale = THREE.MathUtils.lerp(0.85, 1, intro);
    root.current.scale.setScalar(scale);

    if (shell.current) shell.current.position.z = 0.25 + open * 1.0;
    if (face.current) face.current.position.z = 0.12 + open * 0.75;
    if (sensors.current) sensors.current.position.z = 0.0 + open * 0.05;
    if (back.current) back.current.position.z = -0.25 - open * 0.9;
    if (beams.current) {
      const o = 0.15 + open * 0.75 + Math.sin(t * 6) * 0.05 * open;
      beams.current.children.forEach((m) => {
        ((m as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = o;
      });
    }

    if (scan.current) {
      scan.current.position.y = -1.5 + ((t * 0.6) % 1) * 3;
      (scan.current.material as THREE.MeshBasicMaterial).opacity = open * 0.35;
    }

    // shot lands at p≈0.72
    const hit = smooth(0.68, 0.74, p);
    if (shot.current) {
      shot.current.scale.setScalar(Math.max(0.0001, hit));
    }
    if (ripple.current) {
      const r = ((t * 0.9) % 1) * hit;
      ripple.current.scale.setScalar(0.2 + r * 2.2);
      (ripple.current.material as THREE.MeshBasicMaterial).opacity = hit * (1 - ((t * 0.9) % 1)) * 0.8;
    }
  });

  return (
    <group ref={root} rotation={[0.08, -0.75, 0]}>
      {/* front shell with window + logo */}
      <group ref={shell} position={[0, 0, 0.25]}>
        <mesh geometry={frontGeometry} castShadow>
          <meshStandardMaterial color={GREEN} roughness={0.38} metalness={0.45} />
          <Edges threshold={20} color="#ff3d7f" />
        </mesh>
        {logo && (
          <mesh position={[0, -0.95, 0.06]}>
            <planeGeometry args={[1.5, 0.375]} />
            <meshBasicMaterial map={logo} transparent toneMapped={false} />
          </mesh>
        )}
        {/* glowing window rim */}
        {[
          [0, win.y + win.h / 2, win.w + 0.04, 0.02],
          [0, win.y - win.h / 2, win.w + 0.04, 0.02],
          [win.w / 2, win.y, 0.02, win.h],
          [-win.w / 2, win.y, 0.02, win.h],
        ].map(([x, y, w, h], i) => (
          <mesh key={i} position={[x, y, 0.035]}>
            <boxGeometry args={[w, h, 0.02]} />
            <meshStandardMaterial color="#f4b54a" emissive="#f0a030" emissiveIntensity={1.6} />
          </mesh>
        ))}
      </group>

      {/* target face card */}
      <group ref={face} position={[0, 0, 0.12]}>
        <mesh position={[0, win.y, 0]}>
          <boxGeometry args={[win.w - 0.04, win.h - 0.04, 0.02]} />
          <meshStandardMaterial color="#fbf6ea" emissive="#fff3d6" emissiveIntensity={0.55} roughness={0.9} />
        </mesh>
        <mesh position={[0, win.y, 0.012]}>
          <circleGeometry args={[0.13, 48]} />
          <meshStandardMaterial color="#111" roughness={0.8} />
        </mesh>
        {[0.2, 0.28, 0.36].map((r) => (
          <mesh key={r} position={[0, win.y, 0.012]}>
            <ringGeometry args={[r - 0.003, r, 64]} />
            <meshBasicMaterial color="#9a9a9a" transparent opacity={0.6} />
          </mesh>
        ))}
        <mesh ref={shot} position={[0.035, win.y + 0.02, 0.02]} scale={0.0001}>
          <circleGeometry args={[0.028, 32]} />
          <meshStandardMaterial color={CRIMSON} emissive={CRIMSON} emissiveIntensity={2.5} toneMapped={false} />
        </mesh>
        <mesh ref={ripple} position={[0.035, win.y + 0.02, 0.021]}>
          <ringGeometry args={[0.05, 0.058, 48]} />
          <meshBasicMaterial color={CRIMSON} transparent opacity={0} toneMapped={false} />
        </mesh>
      </group>

      {/* sensor frame: glowing beams across the window opening */}
      <group ref={sensors} position={[0, 0, 0]}>
        <RoundedBox args={[win.w + 0.3, win.h + 0.3, 0.08]} radius={0.02} position={[0, win.y, 0]}>
          <meshStandardMaterial color="#1a1a1a" roughness={0.5} metalness={0.6} />
        </RoundedBox>
        <group ref={beams}>
        {Array.from({ length: 7 }).map((_, i) => (
          <mesh key={`h${i}`} position={[0, win.y - win.h / 2 + 0.08 + (i * (win.h - 0.16)) / 6, 0.05]}>
            <boxGeometry args={[win.w, 0.006, 0.006]} />
            <meshBasicMaterial color={CRIMSON} transparent opacity={0.2} toneMapped={false} />
          </mesh>
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh key={`v${i}`} position={[-win.w / 2 + 0.08 + (i * (win.w - 0.16)) / 4, win.y, 0.05]}>
            <boxGeometry args={[0.006, win.h, 0.006]} />
            <meshBasicMaterial color={CRIMSON} transparent opacity={0.2} toneMapped={false} />
          </mesh>
        ))}
        </group>
        {/* circuit board */}
        <RoundedBox args={[1.6, 1.0, 0.04]} radius={0.01} position={[0, -0.8, 0]}>
          <meshStandardMaterial color="#0f3d2a" roughness={0.6} metalness={0.2} />
        </RoundedBox>
        {[[-0.5, -0.7], [-0.1, -0.85], [0.35, -0.65], [0.5, -1.0]].map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0.035]}>
            <boxGeometry args={[0.18, 0.12, 0.04]} />
            <meshStandardMaterial color="#111" metalness={0.5} roughness={0.4} />
          </mesh>
        ))}
      </group>

      {/* scanning light plane, visible while opened */}
      <mesh ref={scan} rotation={[0, 0, 0]}>
        <boxGeometry args={[2.6, 0.02, 2.4]} />
        <meshBasicMaterial color="#ff3d7f" transparent opacity={0} toneMapped={false} />
      </mesh>

      {/* back housing + black mounting plate */}
      <group ref={back} position={[0, 0, -0.25]}>
        <RoundedBox args={[2.2, 3, 0.36]} radius={0.06} smoothness={4} castShadow>
          <meshStandardMaterial color={GREEN} roughness={0.42} metalness={0.4} />
        </RoundedBox>
        <mesh>
          <boxGeometry args={[2.22, 3.02, 0.38]} />
          <meshBasicMaterial visible={false} />
          <Edges color="#ff3d7f" />
        </mesh>
        <mesh position={[1.22, 0.1, -0.05]}>
          <boxGeometry args={[0.22, 2.6, 0.05]} />
          <meshStandardMaterial color="#0a0a0a" roughness={0.4} metalness={0.7} />
        </mesh>
        <mesh position={[1.12, -0.95, 0]}>
          <boxGeometry args={[0.06, 0.3, 0.12]} />
          <meshStandardMaterial color="#b9b9b9" metalness={0.9} roughness={0.25} />
        </mesh>
      </group>
    </group>
  );
}
