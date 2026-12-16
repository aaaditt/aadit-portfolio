"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CREDENTIALS } from "@/content/about";
import type { SectionId } from "@/content/sections";
import { sfx } from "@/audio/engine";
import { wasDrag } from "../orbit";
import { intro } from "../introStore";
import { useMotion } from "../motion";
import { hover } from "../overlayState";
import { asked, trophies } from "../pickStore";
import { ROOM_AT, tent } from "../tentStore";
import { walker } from "../walker";
import { b, type Box } from "../voxel/box";
import { pixelText } from "../voxel/lettering";
import { K, medal } from "../voxel/models";
import { Voxels } from "../voxel/Voxels";
import { DEPTH, DISPLAY_SCALE, FRAME, OBJECT_SCALE, displaySpot, roomSize, slots, wallSpans } from "./trophyRule";

/** The gold slip inside each frame. */
const GOLD = "#c9a24a";
/** The textured face of a frame: the certificate itself. */
const face = new THREE.PlaneGeometry(FRAME.w - 0.36, FRAME.h - 0.36);
/** A frame's border, in its own units, centred on the middle of the picture: dark wood, a gold slip inside it, a cream mount. */
function frameBoxes(): Box[] {
  const { w, h } = FRAME;
  const t = 0.13;
  const g = 0.04;
  return [
    b(-w / 2, -h / 2, -0.06, w, t, 0.14, K.woodD),
    b(-w / 2, h / 2 - t, -0.06, w, t, 0.14, K.woodD),
    b(-w / 2, -h / 2, -0.06, t, h, 0.14, K.woodD),
    b(w / 2 - t, -h / 2, -0.06, t, h, 0.14, K.woodD),
    b(-w / 2 + t, -h / 2 + t, -0.05, w - 2 * t, g, 0.1, GOLD),
    b(-w / 2 + t, h / 2 - t - g, -0.05, w - 2 * t, g, 0.1, GOLD),
    b(-w / 2 + t, -h / 2 + t, -0.05, g, h - 2 * t, 0.1, GOLD),
    b(w / 2 - t - g, -h / 2 + t, -0.05, g, h - 2 * t, 0.1, GOLD),
    b(-w / 2 + t, -h / 2 + t, -0.06, w - 2 * t, h - 2 * t, 0.04, "#f6f1e4"),
  ];
}
/** The doorway fade: in, then out, in seconds. */
const FADE_IN = 0.35;
const FADE_OUT = 0.45;

/** The room's shell and its shelves, in the room's own units (see trophyRule). */
function shell(w: number, h: number): Box[] {
  const out: Box[] = [
    // floor, back wall, side walls, ceiling
    b(-w / 2, -0.2, 0, w, 0.2, DEPTH, "#6d4c35"),
    b(-w / 2, 0, -0.3, w, h, 0.3, "#c9a77a"),
    b(-w / 2 - 0.3, 0, 0, 0.3, h, DEPTH, "#b8946a"),
    b(w / 2, 0, 0, 0.3, h, DEPTH, "#b8946a"),
    b(-w / 2 - 0.3, h, -0.3, w + 0.6, 0.3, DEPTH + 0.3, "#8b6b4a"),
    // a runner rug from the doorway up to the shelves, so the room's depth reads
    b(-1.3, 0, 1, 2.6, 0.04, DEPTH - 4, K.coralD),
    b(-1, 0.01, 1.2, 2, 0.04, DEPTH - 4.4, K.orange),
    ...Array.from({ length: Math.ceil(w / 0.8) }, (_, i) => b(-w / 2 + i * 0.8, h - 0.5, -0.05, 0.8, 0.5, 0.06, i % 2 ? K.cream : K.orange)),
  ];
  return out;
}

/**
 * The room inside the camp's tent. Asked what he has earned, he walks to the tent, its flap opens,
 * the doorway goes dark, and the camera comes out inside: a room bigger than the tent, with a wall of
 * framed certificates, each showing the real one, and a wall of medals beside it. Picking one
 * brings it forward, large enough to read. Any other question, or leaving the page, takes him back out the same way.
 */
export function Trophies({ current }: { current: SectionId }) {
  const animate = useMotion();
  const objects = useRef<(THREE.Group | null)[]>([]);
  const spotlight = useRef<THREE.PointLight>(null);
  const lifts = useRef(CREDENTIALS.map(() => 0));
  /** Which way the doorway fade is going: in towards the room, out of it, or nowhere. */
  const going = useRef<"" | "in" | "out">("");
  const here = current === "about";
  const faces = useRef<(THREE.MeshBasicMaterial | null)[]>([]);

  const layout = useMemo(() => {
    const size = roomSize(CREDENTIALS);
    const placed = slots(CREDENTIALS);
    const boxes: Box[] = [...shell(size.w, size.h)];
    // A title board over each wall, and a felt panel behind the medals.
    const spans = wallSpans(CREDENTIALS);
    const board = (text: string, from: number, to: number, tint: string) => {
      const plate = pixelText(text, 0.07, K.cream);
      const width = Math.min(to - from, text.length * 0.3 + 0.6);
      const mid = (from + to) / 2;
      boxes.push(b(mid - width / 2, spans.titleY - 0.25, 0, width, 0.55, 0.08, tint));
      boxes.push(...plate.map(([x, py, z, bw, bh, bd, c]) => b(x + mid, py + spans.titleY - 0.12, z + 0.1, bw, bh, bd, c) as Box));
    };
    if (spans.certificates) board("CERTIFICATES", spans.certificates.from, spans.certificates.to, K.navy);
    if (spans.medals) {
      board("MEDALS", spans.medals.from, spans.medals.to, K.coralD);
      boxes.push(b(spans.medals.from - 0.2, size.h * 0.12, 0, spans.medals.to - spans.medals.from + 0.4, spans.titleY - 0.45 - size.h * 0.12, 0.04, "#2c3a5c"));
      // a rail for the ribbons to hang from
      boxes.push(b(spans.medals.from - 0.1, spans.titleY - 0.75, 0.05, spans.medals.to - spans.medals.from + 0.2, 0.12, 0.14, K.woodD));
    }
    const models = CREDENTIALS.map((c) => (placed[c.id].wall === "certificates" ? frameBoxes() : medal(c.medal ?? "gold")));
    return { size, placed, boxes, models, spot: displaySpot(size) };
  }, []);

  // The pictures load the first time the visitor comes to the camp, and go straight onto the frames.
  const loaded = useRef(false);
  useEffect(() => {
    if (!here || loaded.current) return;
    loaded.current = true;
    const loader = new THREE.TextureLoader();
    CREDENTIALS.forEach((c, i) => {
      if (!c.image) return;
      loader.load(c.image, (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = 8;
        const material = faces.current[i];
        if (!material) return;
        material.map = texture;
        material.needsUpdate = true;
      });
    });
  }, [here]);

  // Leaving the page while inside comes straight back out, with no fade.
  useEffect(() => {
    if (here) return;
    trophies.clear();
    going.current = "";
    tent.fade = 0;
    if (tent.inside) tent.inside = false;
  }, [here]);

  useFrame(({ clock }, delta) => {
    const step = Math.min(delta, 0.05);
    const want = here && asked.get() === "earned";

    // Going in: once he is at the tent, the doorway goes dark, and at full dark the room is there.
    if (want && !tent.inside && going.current === "" && !walker.moving && walker.x < -0.5 && Math.abs(walker.z - 23) < 1.2) going.current = "in";
    if (!want && tent.inside && going.current === "") going.current = "out";

    if (going.current) {
      if (!animate) tent.fade = 1;
      tent.fade = Math.min(1, tent.fade + step / (tent.inside === (going.current === "in") ? FADE_OUT : FADE_IN));
      if (tent.fade >= 1) {
        const enter = going.current === "in";
        tent.inside = enter;
        going.current = "";
        if (enter) {
          // He stands at the right-hand end of the shelves, facing the visitor.
          walker.enter(ROOM_AT[0] + layout.size.w / 2 - 1.4, ROOM_AT[1], ROOM_AT[2] + 2.6, -0.45);
          if (animate) sfx.step();
        } else {
          trophies.clear();
        }
        // Then the dark lifts.
        tent.fade = animate ? 0.999 : 0;
      }
    } else if (tent.fade > 0) {
      tent.fade = animate ? Math.max(0, tent.fade - step / FADE_OUT) : 0;
    }

    // The picked certificate flies off its shelf to the middle of the room, large, in its own light;
    // the rest step back a little.
    const picked = CREDENTIALS.findIndex((c) => c.id === trophies.get());
    const ease = animate ? 1 - Math.exp(-9 * step) : 1;
    CREDENTIALS.forEach((c, i) => {
      const group = objects.current[i];
      if (!group) return;
      lifts.current[i] += ((picked === i ? 1 : 0) - lifts.current[i]) * ease;
      const k = lifts.current[i];
      const at = layout.placed[c.id];
      const framed = at.wall === "certificates";
      const back = picked >= 0 && picked !== i ? 0.15 : 0;
      const spot = layout.spot;
      group.position.set(ROOM_AT[0] + at.x + (spot.x - at.x) * k, ROOM_AT[1] + at.y + (spot.y - at.y) * k, ROOM_AT[2] + 0.2 - back + (spot.z - 0.2) * k);
      // A certificate grows until it can be read; a medal grows a little and turns to catch the light.
      group.scale.setScalar(framed ? 1 + k * (DISPLAY_SCALE - 1) : OBJECT_SCALE * (1 + k * 0.9));
      // The others dim while one is picked.
      const dim = picked >= 0 && picked !== i ? 1 - 0.55 * lifts.current[picked] : 1;
      group.traverse((part) => {
        if (part instanceof THREE.InstancedMesh) (part.material as THREE.MeshStandardMaterial).color.setScalar(dim);
      });
      faces.current[i]?.color.setScalar(dim * 0.94);
      // Hanging medals sway a touch; a picked one turns slowly to show its face.
      const sway = animate && !framed ? Math.sin(clock.elapsedTime * 1.3 + i) * 0.04 : 0;
      group.rotation.set(0, framed ? 0 : animate ? Math.sin(clock.elapsedTime * 1.4) * 0.45 * k : 0, sway * (1 - k));
    });
    if (spotlight.current) {
      const shown = picked >= 0 ? lifts.current[picked] : 0;
      spotlight.current.intensity = 8 * shown;
      spotlight.current.position.set(ROOM_AT[0] + layout.spot.x, ROOM_AT[1] + layout.spot.y + 1.6, ROOM_AT[2] + layout.spot.z + 1.4);
    }
  });

  return (
    <group visible>
      <group position={ROOM_AT}>
        <Voxels boxes={layout.boxes} shadows={false} />
        {/* Warm light in the room: one over the shelves, one by the door. */}
        <pointLight position={[0, layout.size.h - 0.8, 3]} color="#ffd59a" intensity={9} distance={18} decay={1} />
        <pointLight position={[0, 2, 9]} color="#ffb25c" intensity={4} distance={14} decay={1} />
      </group>
      {/* A light of its own on a picked certificate. */}
      <pointLight ref={spotlight} color="#fff1d0" intensity={0} distance={5} decay={1} />
      {CREDENTIALS.map((c, i) => (
        <group key={c.id} ref={(el) => void (objects.current[i] = el)}>
          <Voxels boxes={layout.models[i]} shadows={false} />
          {layout.placed[c.id].wall === "certificates" && (
            <mesh geometry={face} position={[0, 0, 0.02]}>
              <meshBasicMaterial ref={(el) => void (faces.current[i] = el)} color="#ffffff" toneMapped={false} fog={false} />
            </mesh>
          )}
          {here && (
            <mesh
              onPointerOver={(event) => {
                event.stopPropagation();
                if (intro.get() !== "done" || !tent.inside) return;
                hover.text = c.title;
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                hover.text = "";
                document.body.style.cursor = "";
              }}
              onClick={(event) => {
                event.stopPropagation();
                // Letting go after turning the view is not a click.
                if (wasDrag() || intro.get() !== "done" || !tent.inside) return;
                hover.text = "";
                sfx.click();
                trophies.pick(c.id);
              }}
            >
              {layout.placed[c.id].wall === "certificates" ? <boxGeometry args={[FRAME.w, FRAME.h, 0.2]} /> : <boxGeometry args={[0.5, 0.75, 0.3]} />}
              {/* Drawn fully see-through: it is there to be pointed at, not seen. */}
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}
