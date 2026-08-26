"use client";

import { useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export const BOX = {
  width: 1.7,
  depth: 1.15,
  height: 0.95,
  thickness: 0.028,
  kraft: "#C8A97E",
  kraftDark: "#B8956A",
  tape: "#D4C4A0",
} as const;

const FLAP_OPEN = Math.PI * 0.92; // ~166° outward

type ShippingBoxProps = {
  progressRef: MutableRefObject<number>;
};

function useKraftMaterial() {
  return useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: BOX.kraft,
        roughness: 0.92,
        metalness: 0.02,
        flatShading: false,
      }),
    [],
  );
}

function Panel({
  args,
  position,
  material,
}: {
  args: [number, number, number];
  position: [number, number, number];
  material: THREE.MeshStandardMaterial;
}) {
  return (
    <mesh position={position} material={material} castShadow receiveShadow>
      <boxGeometry args={args} />
    </mesh>
  );
}

export default function ShippingBox({ progressRef }: ShippingBoxProps) {
  const rootRef = useRef<THREE.Group>(null);
  const frontFlap = useRef<THREE.Group>(null);
  const backFlap = useRef<THREE.Group>(null);
  const leftFlap = useRef<THREE.Group>(null);
  const rightFlap = useRef<THREE.Group>(null);
  const tapeRef = useRef<THREE.Mesh>(null);
  const tapeCrossRef = useRef<THREE.Mesh>(null);

  const kraft = useKraftMaterial();
  const kraftInner = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: BOX.kraftDark,
        roughness: 0.95,
        metalness: 0,
      }),
    [],
  );
  const tapeMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: BOX.tape,
        roughness: 0.55,
        metalness: 0.05,
        transparent: true,
        opacity: 0.88,
      }),
    [],
  );
  const tapeCrossMat = useMemo(() => tapeMat.clone(), [tapeMat]);

  const labelMap = useTexture("/logo.png");
  useMemo(() => {
    labelMap.colorSpace = THREE.SRGBColorSpace;
    labelMap.anisotropy = 4;
    labelMap.generateMipmaps = true;
    labelMap.minFilter = THREE.LinearMipmapLinearFilter;
  }, [labelMap]);

  const labelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: labelMap,
        transparent: true,
        roughness: 0.65,
        metalness: 0,
        emissive: new THREE.Color("#ffffff"),
        emissiveIntensity: 0.05,
        emissiveMap: labelMap,
        depthWrite: false,
      }),
    [labelMap],
  );

  const { width: W, depth: D, height: H, thickness: T } = BOX;
  const majorFlap = D / 2; // front/back flap length
  const minorFlap = W / 2; // left/right flap length

  useFrame(() => {
    const progress = progressRef.current;
    // 0–40%: flaps unfold
    const flapT = THREE.MathUtils.clamp(progress / 0.4, 0, 1);
    const eased = flapT * flapT * (3 - 2 * flapT); // smoothstep
    const angle = eased * FLAP_OPEN;

    if (frontFlap.current) frontFlap.current.rotation.x = -angle;
    if (backFlap.current) backFlap.current.rotation.x = angle;
    if (leftFlap.current) leftFlap.current.rotation.z = angle;
    if (rightFlap.current) rightFlap.current.rotation.z = -angle;

    // Packing tape fades as flaps open
    const tapeOpacity = 0.88 * (1 - eased * 0.85);
    if (tapeRef.current) {
      const mat = tapeRef.current.material as THREE.MeshStandardMaterial;
      mat.opacity = tapeOpacity;
      tapeRef.current.visible = tapeOpacity > 0.05;
    }
    if (tapeCrossRef.current) {
      const mat = tapeCrossRef.current.material as THREE.MeshStandardMaterial;
      mat.opacity = tapeOpacity;
      tapeCrossRef.current.visible = tapeOpacity > 0.05;
    }

    // Gentle life rotation across full timeline
    if (rootRef.current) {
      rootRef.current.rotation.y = -0.35 + progress * 0.45;
      rootRef.current.rotation.x = 0.12 + progress * 0.08;
      rootRef.current.rotation.z = Math.sin(progress * Math.PI) * 0.04;
    }
  });

  // Center box vertically around origin for nicer framing
  const yBase = -H / 2;

  return (
    <group ref={rootRef} position={[0, 0.15, 0]}>
      <group position={[0, yBase, 0]}>
        {/* Bottom */}
        <Panel
          args={[W, T, D]}
          position={[0, T / 2, 0]}
          material={kraft}
        />

        {/* Front wall (+Z) */}
        <Panel
          args={[W, H, T]}
          position={[0, H / 2, D / 2 - T / 2]}
          material={kraft}
        />
        {/* Back wall (-Z) */}
        <Panel
          args={[W, H, T]}
          position={[0, H / 2, -D / 2 + T / 2]}
          material={kraft}
        />
        {/* Left wall (-X) */}
        <Panel
          args={[T, H, D - T * 2]}
          position={[-W / 2 + T / 2, H / 2, 0]}
          material={kraft}
        />
        {/* Right wall (+X) */}
        <Panel
          args={[T, H, D - T * 2]}
          position={[W / 2 - T / 2, H / 2, 0]}
          material={kraft}
        />

        {/* Front flap — hinged at front top edge */}
        <group ref={frontFlap} position={[0, H, D / 2 - T / 2]}>
          <mesh
            position={[0, T / 2, -majorFlap / 2]}
            material={kraft}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[W - T * 2, T, majorFlap]} />
          </mesh>
          <mesh
            position={[0, T * 0.15, -majorFlap / 2]}
            material={kraftInner}
            castShadow
          >
            <boxGeometry args={[W - T * 2.5, T * 0.2, majorFlap * 0.98]} />
          </mesh>
        </group>

        {/* Back flap */}
        <group ref={backFlap} position={[0, H, -D / 2 + T / 2]}>
          <mesh
            position={[0, T / 2, majorFlap / 2]}
            material={kraft}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[W - T * 2, T, majorFlap]} />
          </mesh>
        </group>

        {/* Left flap */}
        <group ref={leftFlap} position={[-W / 2 + T / 2, H, 0]}>
          <mesh
            position={[minorFlap / 2, T / 2, 0]}
            material={kraft}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[minorFlap, T, D - T * 4]} />
          </mesh>
        </group>

        {/* Right flap */}
        <group ref={rightFlap} position={[W / 2 - T / 2, H, 0]}>
          <mesh
            position={[-minorFlap / 2, T / 2, 0]}
            material={kraft}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[minorFlap, T, D - T * 4]} />
          </mesh>
        </group>

        {/* Packing tape across top center seam (along X) */}
        <mesh
          ref={tapeRef}
          position={[0, H + T * 1.1, 0]}
          material={tapeMat}
          castShadow
        >
          <boxGeometry args={[W * 0.92, T * 0.35, 0.12]} />
        </mesh>
        <mesh
          ref={tapeCrossRef}
          position={[0, H + T * 1.05, 0]}
          material={tapeCrossMat}
        >
          <boxGeometry args={[0.1, T * 0.3, D * 0.35]} />
        </mesh>

        {/* Front label — purple swoosh + orange arrow */}
        <mesh
          position={[0, H * 0.52, D / 2 + 0.001]}
          material={labelMat}
          renderOrder={2}
        >
          <planeGeometry args={[W * 0.55, H * 0.45]} />
        </mesh>
      </group>
    </group>
  );
}
