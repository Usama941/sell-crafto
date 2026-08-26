"use client";

import {
  Component,
  Suspense,
  useEffect,
  type ReactNode,
} from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";
import ShippingBox from "@/components/hero/ShippingBox";
import RisingPayload from "@/components/hero/RisingPayload";
import { useHeroScroll } from "@/components/hero/HeroScrollContext";
import { useThemeOptional } from "@/components/ThemeProvider";

/** The HDRI is fetched from a CDN — never let a failed load break the hero. */
class OptionalFeature extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function ScrollInvalidator() {
  const { progress } = useHeroScroll();
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    invalidate();
  }, [progress, invalidate]);

  useEffect(() => {
    if (progress < 0.8) return;
    let raf = 0;
    const loop = () => {
      invalidate();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [progress, invalidate]);

  return null;
}

function ThemeSync() {
  const theme = useThemeOptional()?.theme ?? "light";
  const { gl, scene, invalidate } = useThree();
  const isDark = theme === "dark";
  const bg = isDark ? "#0B0B14" : "#F6F4FF";

  useEffect(() => {
    gl.setClearColor(bg);
    scene.background = null;
    invalidate();
  }, [bg, gl, scene, invalidate]);

  return <color attach="background" args={[bg]} />;
}

/** Image-based lighting for believable reflections on the bars and arrow. */
function EnvironmentRig({ intensity }: { intensity: number }) {
  const { scene, invalidate } = useThree();

  useEffect(() => {
    scene.environmentIntensity = intensity;
    invalidate();
    const id = window.setTimeout(invalidate, 300);
    return () => window.clearTimeout(id);
  }, [scene, intensity, invalidate]);

  return <Environment preset="city" background={false} />;
}

function Scene() {
  const { progressRef } = useHeroScroll();
  const theme = useThemeOptional()?.theme ?? "light";
  const isDark = theme === "dark";

  return (
    <>
      <ThemeSync />

      <OptionalFeature>
        <Suspense fallback={null}>
          <EnvironmentRig intensity={isDark ? 0.42 : 0.72} />
        </Suspense>
      </OptionalFeature>

      <ambientLight intensity={isDark ? 0.32 : 0.5} color="#FFFFFF" />
      <hemisphereLight
        color={isDark ? "#CFC6FF" : "#FFFFFF"}
        groundColor={isDark ? "#150E28" : "#E3DEF7"}
        intensity={isDark ? 0.3 : 0.45}
      />

      {/* Key. PCF penumbra scales with shadow texel size, so a 1024 map over
          this frustum reads softer than a higher-resolution one. */}
      <directionalLight
        castShadow
        position={[3.6, 6.2, 4.2]}
        intensity={isDark ? 1.5 : 1.9}
        color="#FFF6EA"
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={0.5}
        shadow-camera-far={22}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />
      {/* Soft fill from camera-left */}
      <directionalLight
        position={[-4.2, 1.8, 3.2]}
        intensity={isDark ? 0.3 : 0.5}
        color="#E8E2FF"
      />
      {/* Rim / kicker from behind for edge definition */}
      <directionalLight
        position={[-2.4, 3.4, -4.2]}
        intensity={isDark ? 1.05 : 0.7}
        color="#9D5CFF"
      />

      <ScrollInvalidator />

      <Suspense fallback={null}>
        {/* Box + growth cluster framed in the right ~55–60% */}
        <group position={[0.9, 0, 0]}>
          <ShippingBox progressRef={progressRef} />
          <RisingPayload progressRef={progressRef} />
        </group>
      </Suspense>

      <ContactShadows
        position={[0.9, -0.33, 0]}
        opacity={isDark ? 0.5 : 0.3}
        scale={8}
        blur={2.6}
        far={4}
        resolution={512}
        color="#0B0B14"
      />
    </>
  );
}

export default function HeroCanvas() {
  const theme = useThemeOptional()?.theme ?? "light";
  const bg = theme === "dark" ? "#0B0B14" : "#F6F4FF";

  return (
    <Canvas
      key={theme}
      className="h-full w-full touch-none"
      shadows="soft"
      dpr={[1, 2]}
      frameloop="demand"
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: theme === "dark" ? 1.05 : 1.12,
      }}
      camera={{
        position: [2.85, 1.55, 3.15],
        fov: 38,
        near: 0.1,
        far: 50,
      }}
      onCreated={({ camera, gl }) => {
        camera.lookAt(0.9, 0.5, 0);
        gl.setClearColor(bg);
        // Built-in PCF soft shadows — drei's PCSS shader fails to compile
        // on some GPUs and takes every material down with it.
        gl.shadowMap.enabled = true;
        gl.shadowMap.type = THREE.PCFSoftShadowMap;
      }}
    >
      <Scene />
    </Canvas>
  );
}
