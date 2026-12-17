"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Grid, Sparkles } from "@react-three/drei";
import { Suspense, type MutableRefObject } from "react";
import TargetModel from "./TargetModel";

/** Pull the camera back and lift the target on narrow (phone) screens so text fits underneath. */
function ResponsiveCamera() {
  useFrame(({ camera, size }) => {
    const narrow = size.width / size.height < 0.8;
    camera.position.z += ((narrow ? 11 : 6.5) - camera.position.z) * 0.2;
    camera.position.y += ((narrow ? -1.3 : 0.2) - camera.position.y) * 0.2;
    camera.lookAt(0, narrow ? -1.3 : 0.2, 0);
  });
  return null;
}

export default function TargetCanvas({ progress }: { progress: MutableRefObject<number> }) {
  return (
    <Canvas camera={{ position: [0, 0.2, 6.5], fov: 38 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={2.6} />
      <directionalLight position={[-4, 2, -2]} intensity={1.2} color="#9fb7ff" />
      <hemisphereLight args={["#ffffff", "#202020", 0.8]} />
      <pointLight position={[-3, 1, 3]} intensity={18} color="#A80038" />
      <ResponsiveCamera />
      <Suspense fallback={null}>
        <TargetModel progress={progress} />
        <Grid
          position={[0, -1.95, 0]}
          args={[30, 30]}
          cellSize={0.4}
          cellThickness={0.6}
          cellColor="#5a0020"
          sectionSize={2}
          sectionThickness={1.1}
          sectionColor="#ff3d7f"
          fadeDistance={14}
          fadeStrength={1.5}
          infiniteGrid
        />
        <Sparkles count={70} scale={[7, 5, 4]} size={2.2} speed={0.35} color="#ff3d7f" opacity={0.7} />
        <ContactShadows position={[0, -1.9, 0]} opacity={0.5} scale={8} blur={2.6} far={3} />
      </Suspense>
    </Canvas>
  );
}
