"use client";

import {
  useLayoutEffect,
  useMemo,
  useRef,
  type MutableRefObject,
} from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { BOX } from "@/components/hero/ShippingBox";
import { floatAmount, itemRiseT } from "@/components/hero/scrollMath";
import { HERO_RISE_SERVICES } from "@/data/heroServices";
import { useThemeOptional } from "@/components/ThemeProvider";
import type { Theme } from "@/components/ThemeProvider";

/* ------------------------------------------------------------------ *
 * Scene layout
 * The shipping box root sits at y = 0.15 with its body centred on the
 * origin, so the open rim is at BOX.height / 2 + 0.15.
 * ------------------------------------------------------------------ */
const BOX_RIM_Y = BOX.height / 2 + 0.15;

/** Highest point any risen element may reach (keeps clear of the header). */
const MAX_CONTENT_Y = 1.66;

/* —— Growth chart —— */
/**
 * Purple → amber ramp across the set. Stepped by hand rather than
 * interpolated: a straight lerp between these hues muddies the middle bars.
 */
const BAR_COLORS = [
  "#7C3AED",
  "#8B5CF6",
  "#A78BFA",
  "#F59E0B",
  "#FBBF24",
] as const;

const BAR_COUNT = BAR_COLORS.length;
const BAR_WIDTH = 0.17;
const BAR_GAP = 0.075;
const BAR_STEP = BAR_WIDTH + BAR_GAP;
const BAR_MIN_H = 0.18;
const BAR_H_STEP = 0.07;
/** Cluster centre, slightly left of the box centre. */
const BAR_CLUSTER_X = -0.1;
/** Base sits just inside the rim so bars read as rising out of the box. */
const BAR_BASE_Y = BOX_RIM_Y - 0.04;
/** Front half of the opening — clear of the open flaps. */
const BAR_Z = 0.24;

const barHeight = (i: number) => BAR_MIN_H + i * BAR_H_STEP;
const barX = (i: number) =>
  BAR_CLUSTER_X - ((BAR_COUNT - 1) * BAR_STEP) / 2 + i * BAR_STEP;

const TALLEST_BAR_TOP = BAR_BASE_Y + barHeight(BAR_COUNT - 1);

/* —— Arrow —— */
const ARROW_SHAFT_R = 0.05;
const ARROW_SHAFT_LEN = 0.26;
const ARROW_HEAD_R = 0.145;
const ARROW_HEAD_H = 0.22;
/** Local Y of the arrowhead apex at scale 1. */
const ARROW_TIP_LOCAL_Y = ARROW_SHAFT_LEN + ARROW_SHAFT_R * 2 + ARROW_HEAD_H;
/** Climb angle from vertical, leaning up-and-right. */
const ARROW_TILT = Math.PI * 0.25;
/** Vertical reach once tilted — used for the header clamp. */
const ARROW_RISE = ARROW_TIP_LOCAL_Y * Math.cos(ARROW_TILT);

/* —— Service chips (DOM overlay, fixed pixel size) —— */
const CHIP_CSS_WIDTH_PX = 152;
const CHIP_CSS_FONT_PX = 11;
const CHIP_Z = 0.8;
const CHIP_ARC_X = 1.14;
const CHIP_ARC_BULGE = 0.32;
const CHIP_ARC_Y_FROM = 0.18;
const CHIP_ARC_Y_TO = 1.34;
/** Keep chips inside the frustum with a margin (normalised device coords). */
const CHIP_NDC_X_LIMIT = 0.82;
const CHIP_NDC_Y_LIMIT = 0.88;

const FLOAT_Y = 0.016;
const FLOAT_X = 0.009;

const BAR_STAGGER = 0;
const ARROW_STAGGER = BAR_COUNT;
const CHIP_STAGGER = BAR_COUNT + 1;
const TOTAL_ITEMS = BAR_COUNT + 1 + HERO_RISE_SERVICES.length;

type RisingPayloadProps = {
  progressRef: MutableRefObject<number>;
};

function lerpVec3(
  out: THREE.Vector3,
  a: THREE.Vector3,
  b: THREE.Vector3,
  t: number,
) {
  out.x = a.x + (b.x - a.x) * t;
  out.y = a.y + (b.y - a.y) * t;
  out.z = a.z + (b.z - a.z) * t;
}

/** Radial falloff used for the soft contact shadow under the cluster. */
function createSoftShadowTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  grad.addColorStop(0, "rgba(0,0,0,0.55)");
  grad.addColorStop(0.45, "rgba(0,0,0,0.28)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const SoftShadowPlane = ({
  width,
  depth,
  materialRef,
}: {
  width: number;
  depth: number;
  materialRef: MutableRefObject<THREE.MeshBasicMaterial | null>;
}) => {
  const texture = useMemo(() => createSoftShadowTexture(), []);
  useLayoutEffect(() => () => texture.dispose(), [texture]);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[width, depth]} />
      <meshBasicMaterial
        ref={materialRef}
        map={texture}
        transparent
        opacity={0}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
};

/**
 * Rounded, bevelled bar with a vertical colour ramp baked into vertex
 * colours so each bar reads solid but not flat.
 */
function GradientBar({
  width,
  height,
  depth,
  colorTop,
  envIntensity,
}: {
  width: number;
  height: number;
  depth: number;
  colorTop: string;
  envIntensity: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const geometry = mesh.geometry;
    geometry.computeBoundingBox();
    const bb = geometry.boundingBox;
    if (!bb) return;

    const top = new THREE.Color(colorTop);
    const bottom = top.clone();
    // Slightly deeper, cooler foot so the bar has weight
    bottom.offsetHSL(0.01, 0.04, -0.1);

    const position = geometry.attributes.position;
    const colors = new Float32Array(position.count * 3);
    const span = Math.max(1e-5, bb.max.y - bb.min.y);
    const mixed = new THREE.Color();

    for (let i = 0; i < position.count; i++) {
      const t = THREE.MathUtils.clamp(
        (position.getY(i) - bb.min.y) / span,
        0,
        1,
      );
      mixed.copy(bottom).lerp(top, t * t * (3 - 2 * t));
      colors[i * 3] = mixed.r;
      colors[i * 3 + 1] = mixed.g;
      colors[i * 3 + 2] = mixed.b;
    }

    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  }, [colorTop, width, height, depth]);

  return (
    <RoundedBox
      ref={meshRef}
      args={[width, height, depth]}
      radius={Math.min(0.042, width * 0.24, height * 0.24)}
      smoothness={4}
      bevelSegments={4}
      creaseAngle={0.5}
      castShadow
      receiveShadow
      position={[0, height / 2, 0]}
    >
      <meshPhysicalMaterial
        vertexColors
        roughness={0.35}
        metalness={0.05}
        clearcoat={0.45}
        clearcoatRoughness={0.3}
        envMapIntensity={envIntensity}
      />
    </RoundedBox>
  );
}

function GrowthBars({
  progressRef,
  start,
  envIntensity,
  shadowOpacity,
}: {
  progressRef: MutableRefObject<number>;
  start: THREE.Vector3;
  envIntensity: number;
  shadowOpacity: number;
}) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const shadowMat = useRef<THREE.MeshBasicMaterial | null>(null);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  const bars = useMemo(
    () =>
      BAR_COLORS.map((color, i) => ({
        height: barHeight(i),
        color,
        target: new THREE.Vector3(barX(i), BAR_BASE_Y, BAR_Z),
      })),
    [],
  );

  useFrame(({ clock }) => {
    const p = progressRef.current;
    const fl = floatAmount(p);
    const time = clock.elapsedTime;

    bars.forEach((bar, i) => {
      const g = refs.current[i];
      if (!g) return;
      const t = itemRiseT(p, BAR_STAGGER + i, TOTAL_ITEMS);
      lerpVec3(tmp, start, bar.target, t);
      if (fl > 0) {
        tmp.y += Math.sin(time * 0.45 + i * 0.65) * FLOAT_Y * 0.75 * fl;
      }
      const ceiling = MAX_CONTENT_Y - bar.height * Math.max(0.02, t);
      if (tmp.y > ceiling) tmp.y = ceiling;

      g.position.copy(tmp);
      g.scale.setScalar(Math.max(0.001, t));
      g.visible = t > 0.02;
    });

    // Ground shade fades in with the chart so nothing floats before the rise
    if (shadowMat.current) {
      const settled = itemRiseT(p, BAR_STAGGER, TOTAL_ITEMS);
      shadowMat.current.opacity = shadowOpacity * settled;
    }
  });

  return (
    <>
      <group position={[BAR_CLUSTER_X, BAR_BASE_Y + 0.004, BAR_Z]}>
        <SoftShadowPlane
          width={BAR_COUNT * BAR_STEP + 0.42}
          depth={0.58}
          materialRef={shadowMat}
        />
      </group>

      {bars.map((bar, i) => (
        <group
          key={bar.color + i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          visible={false}
        >
          <GradientBar
            width={BAR_WIDTH}
            height={bar.height}
            depth={BAR_WIDTH}
            colorTop={bar.color}
            envIntensity={envIntensity}
          />
        </group>
      ))}
    </>
  );
}

function GrowthArrow({
  progressRef,
  start,
  envIntensity,
}: {
  progressRef: MutableRefObject<number>;
  start: THREE.Vector3;
  envIntensity: number;
}) {
  const group = useRef<THREE.Group>(null);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  const target = useMemo(
    () =>
      new THREE.Vector3(
        barX(BAR_COUNT - 1) + 0.16,
        TALLEST_BAR_TOP + 0.05,
        BAR_Z + 0.06,
      ),
    [],
  );

  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#F97316",
        emissive: "#EA580C",
        emissiveIntensity: 0.14,
        roughness: 0.3,
        metalness: 0.08,
        clearcoat: 0.6,
        clearcoatRoughness: 0.22,
      }),
    [],
  );

  useLayoutEffect(() => {
    material.envMapIntensity = envIntensity;
    material.needsUpdate = true;
  }, [material, envIntensity]);

  useLayoutEffect(() => () => material.dispose(), [material]);

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g) return;
    const p = progressRef.current;
    const t = itemRiseT(p, ARROW_STAGGER, TOTAL_ITEMS);
    const fl = floatAmount(p);
    const time = clock.elapsedTime;

    lerpVec3(tmp, start, target, t);
    if (fl > 0) {
      tmp.y += Math.sin(time * 0.5 + 0.4) * FLOAT_Y * fl;
      tmp.x += Math.sin(time * 0.34 + 1.2) * FLOAT_X * fl;
    }

    const s = Math.max(0.001, t);
    const ceiling = MAX_CONTENT_Y - ARROW_RISE * s;
    if (tmp.y > ceiling) tmp.y = ceiling;

    g.position.copy(tmp);
    g.scale.setScalar(s);
    g.visible = t > 0.02;
    g.rotation.z = -ARROW_TILT;
    g.rotation.y = 0.22 + Math.sin(time * 0.3) * 0.02 * fl;
  });

  return (
    <group ref={group} visible={false}>
      <mesh
        position={[0, ARROW_SHAFT_LEN / 2 + ARROW_SHAFT_R, 0]}
        material={material}
        castShadow
      >
        <capsuleGeometry args={[ARROW_SHAFT_R, ARROW_SHAFT_LEN, 6, 20]} />
      </mesh>
      <mesh
        position={[
          0,
          ARROW_SHAFT_LEN + ARROW_SHAFT_R * 2 + ARROW_HEAD_H / 2,
          0,
        ]}
        material={material}
        castShadow
      >
        <coneGeometry args={[ARROW_HEAD_R, ARROW_HEAD_H, 28]} />
      </mesh>
    </group>
  );
}

function ServiceChips({
  progressRef,
  start,
  theme,
}: {
  progressRef: MutableRefObject<number>;
  start: THREE.Vector3;
  theme: Theme;
}) {
  const groupRefs = useRef<(THREE.Group | null)[]>([]);
  const chipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const world = useMemo(() => new THREE.Vector3(), []);
  const isDark = theme === "dark";

  /** Evenly spaced arc up the right side — one chip per row, never stacked. */
  const targets = useMemo(() => {
    const lastIndex = Math.max(1, HERO_RISE_SERVICES.length - 1);
    return HERO_RISE_SERVICES.map((_, i) => {
      const t = i / lastIndex;
      return new THREE.Vector3(
        CHIP_ARC_X + Math.sin(t * Math.PI) * CHIP_ARC_BULGE,
        CHIP_ARC_Y_FROM + t * (CHIP_ARC_Y_TO - CHIP_ARC_Y_FROM),
        CHIP_Z,
      );
    });
  }, []);

  useFrame(({ clock, camera }) => {
    const p = progressRef.current;
    const fl = floatAmount(p);
    const time = clock.elapsedTime;

    targets.forEach((target, i) => {
      const g = groupRefs.current[i];
      const chip = chipRefs.current[i];
      if (!g?.parent) return;

      const t = itemRiseT(p, CHIP_STAGGER + i, TOTAL_ITEMS);
      lerpVec3(tmp, start, target, t);
      if (fl > 0) {
        tmp.y += Math.sin(time * 0.4 + i * 1.05) * FLOAT_Y * fl;
        tmp.x += Math.cos(time * 0.28 + i * 0.8) * FLOAT_X * fl;
      }
      g.position.copy(tmp);
      g.visible = t > 0.02;

      // Pull back into frame if the arc would push a chip off the edge
      if (g.visible) {
        g.updateWorldMatrix(true, false);
        world.setFromMatrixPosition(g.matrixWorld).project(camera);
        let clamped = false;
        if (world.x > CHIP_NDC_X_LIMIT) {
          world.x = CHIP_NDC_X_LIMIT;
          clamped = true;
        }
        if (world.y > CHIP_NDC_Y_LIMIT) {
          world.y = CHIP_NDC_Y_LIMIT;
          clamped = true;
        }
        if (clamped) {
          world.unproject(camera);
          g.parent.worldToLocal(world);
          g.position.copy(world);
        }
      }

      if (chip) {
        chip.style.opacity = String(Math.min(1, t * 1.2));
        chip.style.transform = `scale(${0.88 + t * 0.12})`;
      }
    });
  });

  return (
    <>
      {targets.map((_, i) => (
        <group
          key={HERO_RISE_SERVICES[i]}
          ref={(el) => {
            groupRefs.current[i] = el;
          }}
          visible={false}
        >
          {/* transform={false} keeps every chip at a fixed pixel size */}
          <Html center transform={false} zIndexRange={[30, 10]}>
            <div
              ref={(el) => {
                chipRefs.current[i] = el;
              }}
              className="font-display pointer-events-none box-border flex select-none items-center justify-center rounded-xl px-3 text-center font-bold leading-tight tracking-tight"
              style={{
                width: CHIP_CSS_WIDTH_PX,
                minWidth: CHIP_CSS_WIDTH_PX,
                maxWidth: CHIP_CSS_WIDTH_PX,
                fontSize: CHIP_CSS_FONT_PX,
                lineHeight: 1.25,
                paddingTop: 9,
                paddingBottom: 9,
                opacity: 0,
                transform: "scale(0.88)",
                transformOrigin: "center center",
                color: isDark ? "#F6F4FF" : "#0B0B14",
                background: isDark
                  ? "linear-gradient(180deg, #221C33 0%, #171226 100%)"
                  : "linear-gradient(180deg, #FFFFFF 0%, #F7F5FF 100%)",
                boxShadow: isDark
                  ? "0 10px 26px rgba(0,0,0,0.5), 0 1px 0 rgba(246,244,255,0.06) inset"
                  : "0 10px 24px rgba(11,11,20,0.13), 0 1px 0 rgba(255,255,255,0.9) inset",
                border: isDark
                  ? "1px solid rgba(246,244,255,0.13)"
                  : "1px solid rgba(11,11,20,0.07)",
              }}
            >
              {HERO_RISE_SERVICES[i]}
            </div>
          </Html>
        </group>
      ))}
    </>
  );
}

export default function RisingPayload({ progressRef }: RisingPayloadProps) {
  const theme = useThemeOptional()?.theme ?? "light";
  const isDark = theme === "dark";
  const envIntensity = isDark ? 0.55 : 0.85;

  /** Everything emerges from inside the box mouth. */
  const start = useMemo(
    () => new THREE.Vector3(BAR_CLUSTER_X, BOX_RIM_Y - 0.55, 0.1),
    [],
  );

  return (
    <group>
      <GrowthBars
        progressRef={progressRef}
        start={start}
        envIntensity={envIntensity}
        shadowOpacity={isDark ? 0.5 : 0.34}
      />
      <GrowthArrow
        progressRef={progressRef}
        start={start}
        envIntensity={envIntensity}
      />
      <ServiceChips
        progressRef={progressRef}
        start={start}
        theme={theme}
      />
    </group>
  );
}
