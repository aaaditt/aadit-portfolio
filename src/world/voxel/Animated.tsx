"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { daylight } from "../daylight";
import { mailbox } from "../overlayState";
import { useMotion } from "../motion";
import { asked } from "../pickStore";
import { stage } from "../stageStore";
import { b } from "./box";
import { flagTurn } from "./mailFlag";
import * as M from "./models";
import { HALF, plateau, riverZ } from "./terrain";
import { Voxels } from "./Voxels";

/** The lab's `</>` sculpture, bobbing slowly on its plinth. Placed where world.ts puts the lab. */
export function CodeSign() {
  const ref = useRef<THREE.Group>(null);
  const animate = useMotion();
  const boxes = useMemo(() => M.codeSign(), []);
  const lab = plateau("code");

  useFrame(({ clock }) => {
    if (ref.current && animate) ref.current.position.y = 0.08 + Math.sin((clock.elapsedTime * Math.PI * 2) / 4) * 0.12;
  });

  return (
    <group position={[lab.x + 1, lab.h, lab.z - 1]}>
      <group ref={ref} position={[0, 0.08, 0]}>
        <Voxels boxes={boxes} />
      </group>
    </group>
  );
}

/**
 * The mailbox's flag at the lookout camp. It lies flat until a note sent from the About page has
 * landed in the box as a paper plane, then swings up and stays up until the visitor leaves.
 */
export function MailFlag() {
  const ref = useRef<THREE.Group>(null);
  const animate = useMotion();
  const boxes = useMemo(() => M.mailFlag(), []);
  const camp = plateau("lookout");
  const [x, y, z] = M.MAIL_FLAG_AT;

  useFrame(() => {
    if (!ref.current) return;
    const up = mailbox.flagAt === 0 ? 0 : animate ? flagTurn((performance.now() - mailbox.flagAt) / 1000) : 1;
    // Flat is a quarter turn forward about the hinge, along the side of the box.
    ref.current.rotation.x = (1 - up) * (Math.PI / 2);
  });

  return (
    <group ref={ref} position={[camp.x + x, camp.h + y, camp.z + z]} rotation={[Math.PI / 2, 0, 0]}>
      <Voxels boxes={boxes} />
    </group>
  );
}

export const WATER_LEVEL = 0.72;
const WATER_DAY = new THREE.Color("#4fb3d9");
const WATER_NIGHT = new THREE.Color("#2f5c96");

export function Water() {
  const ref = useRef<THREE.Mesh>(null);
  const animate = useMotion();

  useFrame(({ clock }) => {
    if (!ref.current) return;
    if (animate) ref.current.position.y = WATER_LEVEL + Math.sin(clock.elapsedTime * 0.9) * 0.05;
    (ref.current.material as THREE.MeshStandardMaterial).color.lerpColors(WATER_DAY, WATER_NIGHT, daylight.night);
  });

  return (
    <mesh ref={ref} position={[0, WATER_LEVEL, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      {/* Far wider than the land, so the lake runs out to the horizon. */}
      <planeGeometry args={[HALF * 12, HALF * 12]} />
      <meshStandardMaterial color="#4fb3d9" roughness={0.35} transparent opacity={0.84} />
    </mesh>
  );
}

function Drifter({ start, span, speed, bob, children }: { start: [number, number, number]; span: number; speed: number; bob: number; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const animate = useMotion();

  useFrame(({ clock }) => {
    if (!ref.current || !animate) return;
    const t = clock.elapsedTime;
    ref.current.position.x = start[0] + Math.sin(t * speed + start[2]) * span;
    ref.current.position.y = start[1] + Math.sin(t * 0.6 + start[0]) * bob;
  });

  return (
    <group ref={ref} position={start}>
      {children}
    </group>
  );
}

const CLOUDS: [number, number, number][] = [
  [-26, 27, -30],
  [18, 31, -40],
  [34, 24, -6],
  [-36, 22, 6],
  [4, 34, -14],
  [-12, 26, 26],
];

export function Clouds() {
  const models = useMemo(() => CLOUDS.map((_, i) => M.cloud(i)), []);
  const ref = useRef<THREE.Group>(null);

  // Seen from high above in the opening map view, clouds are just white slabs in the way.
  // And one the camera is about to pass through, now that the view can be turned, would fill the screen.
  useFrame(({ camera }) => {
    if (!ref.current) return;
    // Nor while a show is staged: they would cross the one thing being looked at.
    ref.current.visible = camera.position.y < 60 && stage.level < 0.3;
    for (const cloud of ref.current.children) cloud.visible = cloud.position.distanceTo(camera.position) > 16;
  });

  return (
    <group ref={ref}>
      {CLOUDS.map((at, i) => (
        <Drifter key={i} start={at} span={7} speed={0.05 + (i % 3) * 0.02} bob={0.4}>
          <Voxels boxes={models[i]} shadows={false} />
        </Drifter>
      ))}
    </group>
  );
}

export function HotAirBalloon() {
  const model = useMemo(() => M.balloon(), []);
  return (
    <Drifter start={[24, 22, -20]} span={6} speed={0.07} bob={1.2}>
      <Voxels boxes={model} />
    </Drifter>
  );
}

export function WindmillSails() {
  const ref = useRef<THREE.Group>(null);
  const animate = useMotion();
  const model = useMemo(() => M.windmillSails(), []);
  const mill = plateau("windmill");

  useFrame((_, delta) => {
    if (ref.current && animate) ref.current.rotation.z -= delta * 0.5;
  });

  return (
    <group ref={ref} position={[mill.x, mill.h + 7, mill.z + 1.9]} rotation={[0, 0, 0.4]}>
      <Voxels boxes={model} />
    </group>
  );
}

export function Boat() {
  const ref = useRef<THREE.Group>(null);
  const animate = useMotion();
  const model = useMemo(() => M.boat(), []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = animate ? clock.elapsedTime : 0;
    // Sail between x = -30 and x = -5, turning round at each end.
    const lap = (t * 0.035) % 1;
    const u = 1 - Math.abs(lap * 2 - 1);
    const x = -30 + u * 25;
    const heading = lap < 0.5 ? 1 : -1;
    ref.current.position.set(x, WATER_LEVEL - 0.15 + Math.sin(t * 1.3) * 0.07, riverZ(x));
    ref.current.rotation.set(0, Math.atan2(-(riverZ(x + heading) - riverZ(x)), heading) + (heading < 0 ? Math.PI : 0), Math.sin(t * 1.1) * 0.05);
  });

  return (
    <group ref={ref} position={[-30, WATER_LEVEL - 0.15, riverZ(-30)]}>
      <Voxels boxes={model} />
    </group>
  );
}

/** How many cubes of flame, and how many sparks, burn at once. */
/** The fire's tongues: where each stands on the coals, how tall it reaches, and how many cubes stack up it. */
const TONGUES: { x: number; z: number; tall: number }[] = [
  { x: 0, z: 0, tall: 1.5 },
  { x: 0.17, z: 0.05, tall: 1.05 },
  { x: -0.15, z: 0.09, tall: 1.0 },
  { x: 0.04, z: -0.17, tall: 1.1 },
  { x: -0.08, z: -0.12, tall: 0.85 },
  { x: 0.1, z: 0.17, tall: 0.75 },
];
const STACK = 6;
const FLAME_COUNT = TONGUES.length * STACK;
const SPARK_COUNT = 14;
/** A flame cube's colour as it rises and cools: white-hot at the coals, through gold and orange, to red. */
const FLAME_RAMP = ["#fff4c2", "#ffd056", "#ff9a2e", "#f0561d", "#b8321a"].map((c) => new THREE.Color(c));
const rampAt = (out: THREE.Color, p: number) => {
  const x = Math.min(0.999, Math.max(0, p)) * (FLAME_RAMP.length - 1);
  const i = Math.floor(x);
  return out.copy(FLAME_RAMP[i]).lerp(FLAME_RAMP[i + 1], x - i);
};
/** A repeatable number in [0, 1) for a particle, so the fire looks the same on every visit. */
const seed = (i: number, k: number) => {
  const n = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return n - Math.floor(n);
};
/** Logs leaning in to a point over the coals, like a small teepee: [angle round the fire, lean]. */
const LOGS: [number, number][] = [0, 1, 2, 3, 4].map((i) => [(i / 5) * Math.PI * 2 + 0.3, 0.62 + seed(i, 9) * 0.12]);
const logGeometry = new THREE.BoxGeometry(0.16, 1.05, 0.16);
const logMaterial = new THREE.MeshStandardMaterial({ color: "#6b4426", roughness: 0.95 });
const charMaterial = new THREE.MeshStandardMaterial({ color: "#2b1a12", roughness: 1 });
const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);

/**
 * The campfire at the lookout camp: a teepee of logs over glowing coals, with cubes of flame that
 * are born at the coals, rise, wander, shrink and cool from white-gold to red, and sparks that
 * drift higher. The light flickers with it. It flares up when he sits down beside it to talk.
 */
export function Campfire() {
  const flames = useRef<THREE.InstancedMesh>(null);
  const sparks = useRef<THREE.InstancedMesh>(null);
  const coals = useRef<THREE.MeshBasicMaterial>(null);
  const glow = useRef<THREE.PointLight>(null);
  const animate = useMotion();
  const lookout = plateau("lookout");
  /** How far the fire has caught: it flares up when he sits down beside it to talk. */
  const caught = useRef(0);
  const placed = useMemo(() => new THREE.Object3D(), []);
  const colour = useMemo(() => new THREE.Color(), []);
  const flameMaterial = useMemo(() => new THREE.MeshBasicMaterial({ toneMapped: false }), []);
  const sparkMaterial = useMemo(() => new THREE.MeshBasicMaterial({ color: "#ffd27a", toneMapped: false }), []);

  useFrame(({ clock }, delta) => {
    caught.current += ((asked.get() === "who" ? 1 : 0) - caught.current) * (animate ? 1 - Math.exp(-4 * Math.min(delta, 0.05)) : 1);
    const flare = 1 + caught.current * 0.25;
    // A still fire for reduced motion: every particle frozen part-way up.
    const t = animate ? clock.elapsedTime : 1.7;

    const fire = flames.current;
    if (fire) {
      TONGUES.forEach((tongue, n) => {
        // Each tongue licks up and down on its own: two waves and a quick flutter.
        const lick = 0.72 + 0.2 * Math.sin(t * (4.1 + n * 0.7) + n * 2.3) + 0.1 * Math.sin(t * (9.3 + n) + n);
        const reach = tongue.tall * lick * flare;
        for (let j = 0; j < STACK; j++) {
          const i = n * STACK + j;
          const up = j / (STACK - 1);
          // The cubes shrink to a point and lean with the draught the higher they are.
          const size = (0.29 - up * 0.21) * (n === 0 ? 1.15 : 1) * Math.sqrt(flare);
          const sway = Math.sin(t * 5.2 + n * 1.7 - j * 0.6) * 0.06 * up;
          placed.position.set(tongue.x * (1 - up * 0.6) + sway, 0.14 + up * reach, tongue.z * (1 - up * 0.6) + sway * 0.5);
          placed.rotation.set(0, n + j * 0.4 + (animate ? t * 0.8 : 0), 0);
          placed.scale.setScalar(size);
          placed.updateMatrix();
          fire.setMatrixAt(i, placed.matrix);
          // Hot white-yellow at the heart, orange, then red at the tips; the outer tongues a shade darker.
          fire.setColorAt(i, rampAt(colour, Math.min(1, up * 0.95 + (n === 0 ? 0 : 0.12))));
        }
      });
      fire.instanceMatrix.needsUpdate = true;
      if (fire.instanceColor) fire.instanceColor.needsUpdate = true;
    }

    const embers = sparks.current;
    if (embers) {
      for (let i = 0; i < SPARK_COUNT; i++) {
        const p = (t * (0.35 + seed(i, 6) * 0.3) + seed(i, 7)) % 1;
        const angle = seed(i, 8) * Math.PI * 2 + p * 2;
        const out = 0.1 + p * 0.5;
        placed.position.set(Math.cos(angle) * out * 0.6, 0.7 + p * 2.4, Math.sin(angle) * out * 0.6);
        placed.rotation.set(p * 4, p * 3, 0);
        // Sparks wink out as they rise.
        placed.scale.setScalar(0.07 * (1 - p) * (p > 0.05 ? 1 : 0));
        placed.updateMatrix();
        embers.setMatrixAt(i, placed.matrix);
      }
      embers.instanceMatrix.needsUpdate = true;
    }

    // The light breathes with the flames: two slow waves and a quick one, never regular.
    const flicker = animate ? 1 + Math.sin(t * 7.3) * 0.08 + Math.sin(t * 13.7) * 0.05 + Math.sin(t * 2.1) * 0.06 : 1;
    if (glow.current) glow.current.intensity = (6 + daylight.night * 9) * flare * flicker;
    if (coals.current) coals.current.color.set("#ff6a1f").multiplyScalar(0.8 + (flicker - 1) * 2 + caught.current * 0.3);
  });

  return (
    <group position={[lookout.x - 0.02, lookout.h + 0.3, lookout.z + 1.5]} scale={1.35}>
      {/* The bed of coals, glowing, and a few charred ends. */}
      <mesh geometry={cubeGeometry} position={[0, 0.05, 0]} scale={[0.75, 0.1, 0.75]}>
        <meshBasicMaterial ref={coals} color="#ff6a1f" toneMapped={false} />
      </mesh>
      <mesh geometry={cubeGeometry} material={charMaterial} position={[0.18, 0.12, -0.1]} scale={[0.2, 0.12, 0.2]} />
      <mesh geometry={cubeGeometry} material={charMaterial} position={[-0.2, 0.12, 0.14]} scale={[0.18, 0.1, 0.22]} />
      {/* The logs, leaning in. */}
      {LOGS.map(([angle, lean], i) => (
        <group key={i} rotation={[0, -angle, 0]}>
          <mesh geometry={logGeometry} material={logMaterial} position={[0.34, 0.42, 0]} rotation={[0, 0, lean]} castShadow />
        </group>
      ))}
      <instancedMesh ref={flames} args={[cubeGeometry, flameMaterial, FLAME_COUNT]} frustumCulled={false} />
      <instancedMesh ref={sparks} args={[cubeGeometry, sparkMaterial, SPARK_COUNT]} frustumCulled={false} />
      <pointLight ref={glow} color="#ffa040" intensity={6} distance={10} position={[0, 0.9, 0]} />
    </group>
  );
}
