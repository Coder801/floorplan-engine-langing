"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { BufferGeometry, EdgesGeometry, Float32BufferAttribute, type Group, type Mesh, Vector3 } from "three";
import { DOOR_GAPS, LIGHTS, ROUTES, SOCKET_ROUTES, SOCKETS, SWITCHES, WALLS_INNER, WALLS_OUTER, WINDOWS } from "../plan";
import { model, onModelChange } from "../motion";
import {
  type Box,
  boxUnion,
  CEILING,
  distance,
  fillSegments,
  parsePath,
  PANEL_H,
  PLAN_W,
  routeLine,
  runBox,
  SOCKET_H,
  SWITCH_H,
  toWorld,
  type Vec2,
  type Vec3,
  WALL_H,
  wallBoxes,
} from "./geometry";

/** Theme colours, read from the tokens by ModelView: WebGL cannot use var(--…). */
export type Palette = { wall: string; edge: string; floor: string; light: string; socket: string; panel: string };

/** Where the callouts hang: on a lighting and a socket line, at the ceiling, far enough apart
 *  that the two cards do not meet in the angled view. */
export const CALLOUT_POINTS: Record<"light" | "socket", Vec3> = {
  light: toWorld([366, 200], CEILING),
  socket: toWorld([72, 112], CEILING),
};

const WIRE = 2.4;

// Everything that is not a wire: walls, window sills and heads, door heads, as boxes
function buildBoxes(): Box[] {
  const walls = [
    ...WALLS_OUTER.flatMap((d) => wallBoxes(d, 8)),
    ...WALLS_INNER.flatMap((d) => wallBoxes(d, 4)),
  ];
  const windows = WINDOWS.flatMap(({ x, y, w, h }) => {
    const along = w > h;
    const a: Vec2 = along ? [x, y + h / 2] : [x + w / 2, y];
    const b: Vec2 = along ? [x + w, y + h / 2] : [x + w / 2, y + h];
    const thickness = along ? h : w;
    // No square caps here: the opening sits between the wall ends
    const trim = (box: Box): Box => ({
      ...box,
      size: [along ? box.size[0] - thickness : box.size[0], box.size[1], along ? box.size[2] : box.size[2] - thickness],
    });
    return [trim(runBox(a, b, thickness, 0, 60)), trim(runBox(a, b, thickness, 150, WALL_H))];
  });
  const doors = DOOR_GAPS.map(([x1, y1, x2, y2, t]) => {
    const box = runBox([x1, y1], [x2, y2], t, 140, WALL_H);
    const along = x1 !== x2;
    return { ...box, size: [along ? box.size[0] - t : t, box.size[1], along ? t : box.size[2] - t] } as Box;
  });
  return [...walls, ...windows, ...doors];
}

// A wire is a chain of thin boxes, one per straight segment
type Wire = { kind: "light" | "socket"; segments: { from: Vec3; to: Vec3; length: number }[] };

function buildWires(): Wire[] {
  const near = ([x, y]: Vec2, points: readonly (readonly number[])[]) =>
    points.some(([px = 0, py = 0]) => Math.hypot(px - x, py - y) < 16);
  const toSegments = (line: Vec3[]) =>
    line.slice(1).map((to, i) => ({ from: line[i]!, to, length: distance(line[i]!, to) }));
  const light = ROUTES.map((d) => {
    const end = parsePath(d).at(-1) ?? [0, 0];
    return { kind: "light" as const, segments: toSegments(routeLine(d, PANEL_H, near(end, SWITCHES) ? SWITCH_H : CEILING)) };
  });
  const socket = SOCKET_ROUTES.map((d, i) => ({
    kind: "socket" as const,
    // The second socket line branches off the first one at the ceiling
    segments: toSegments(routeLine(d, i === 0 ? PANEL_H : CEILING, SOCKET_H)),
  }));
  return [...light, ...socket];
}

// The walls, sills and heads as one body: where they meet there is no seam, and the edges
// are drawn only where the surface turns (not between two cells of one face)
function Walls({ palette }: { palette: Palette }) {
  const geometries = useMemo(() => {
    const body = new BufferGeometry();
    body.setAttribute("position", new Float32BufferAttribute(boxUnion(buildBoxes()), 3));
    body.computeVertexNormals();
    return { body, edges: new EdgesGeometry(body, 1) };
  }, []);
  useEffect(
    () => () => {
      geometries.body.dispose();
      geometries.edges.dispose();
    },
    [geometries],
  );
  return (
    <>
      <mesh geometry={geometries.body}>
        <meshLambertMaterial color={palette.wall} />
      </mesh>
      <lineSegments geometry={geometries.edges}>
        <lineBasicMaterial color={palette.edge} transparent opacity={0.7} />
      </lineSegments>
    </>
  );
}

function Points({ palette }: { palette: Palette }) {
  return (
    <>
      {SOCKETS.map(([x, y]) => (
        <mesh key={`s${x}-${y}`} position={toWorld([x, y], SOCKET_H)}>
          <boxGeometry args={[8, 10, 8]} />
          <meshBasicMaterial color={palette.socket} />
        </mesh>
      ))}
      {SWITCHES.map(([x, y]) => (
        <mesh key={`w${x}-${y}`} position={toWorld([x, y], SWITCH_H)}>
          <boxGeometry args={[7, 10, 7]} />
          <meshBasicMaterial color={palette.light} />
        </mesh>
      ))}
      {LIGHTS.map(([x, y]) => (
        <mesh key={`l${x}-${y}`} position={toWorld([x, y], CEILING)}>
          <cylinderGeometry args={[8, 8, 3, 24]} />
          <meshBasicMaterial color={palette.light} />
        </mesh>
      ))}
      {/* The panel on the hall wall, facing the hall */}
      <mesh position={toWorld([348, 276], PANEL_H)}>
        <boxGeometry args={[8, 40, 30]} />
        <meshLambertMaterial color={palette.panel} />
      </mesh>
    </>
  );
}

const AXIS = new Vector3();

function Wires({ palette, wires }: { palette: Palette; wires: Wire[] }) {
  const refs = useRef<(Mesh | null)[][]>([]);
  useFrame(() => {
    wires.forEach((wire, w) => {
      const fill = fillSegments(
        wire.segments.map((s) => s.length),
        model.wires,
      );
      wire.segments.forEach(({ from, to, length }, s) => {
        const mesh = refs.current[w]?.[s];
        if (!mesh) return;
        const share = fill[s] ?? 0;
        mesh.visible = share > 0;
        AXIS.set(to[0] - from[0], to[1] - from[1], to[2] - from[2]).normalize();
        const drawn = length * share;
        mesh.position.set(from[0] + AXIS.x * drawn / 2, from[1] + AXIS.y * drawn / 2, from[2] + AXIS.z * drawn / 2);
        // A unit box stretched along its segment; the ends overlap by the wire's width
        mesh.scale.set(
          Math.abs(AXIS.x) * drawn + WIRE,
          Math.abs(AXIS.y) * drawn + WIRE,
          Math.abs(AXIS.z) * drawn + WIRE,
        );
      });
    });
  });
  return (
    <>
      {wires.map((wire, w) =>
        wire.segments.map((_, s) => (
          <mesh
            key={`${w}-${s}`}
            ref={(mesh) => {
              (refs.current[w] ??= [])[s] = mesh;
            }}
            visible={false}
          >
            <boxGeometry args={[1, 1, 1]} />
            <meshBasicMaterial color={wire.kind === "light" ? palette.light : palette.socket} />
          </mesh>
        )),
      )}
    </>
  );
}

const PROJECTED = new Vector3();

// The camera and the rise follow the timeline (motion.ts). Orthographic: at tilt 0 it looks
// straight down and frames the plan's viewBox exactly as the SVG layers do, so the model lines
// up with the drawing under it.
function Rig({ stage }: { stage: HTMLElement | null }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    onModelChange(() => invalidate());
    return () => onModelChange(null);
  }, [invalidate]);

  useFrame(({ camera, size }) => {
    const { tilt, rise } = model;
    const polar = 1e-4 + tilt * 0.98;
    const azimuth = -tilt * 0.6;
    const radius = 2000;
    camera.position.set(
      radius * Math.sin(polar) * Math.sin(azimuth),
      radius * Math.cos(polar),
      radius * Math.sin(polar) * Math.cos(azimuth),
    );
    camera.up.set(0, 1, 0);
    camera.lookAt(0, tilt * 40, 0);
    camera.zoom = (size.width / PLAN_W) * (1 - tilt * 0.26);
    camera.updateProjectionMatrix();

    // The callouts are HTML over the canvas: place them where their points are on screen
    if (!stage) return;
    for (const [kind, point] of Object.entries(CALLOUT_POINTS)) {
      const anchor = stage.querySelector<HTMLElement>(`[data-anchor="${kind}"]`);
      if (!anchor) continue;
      PROJECTED.set(point[0], point[1] * Math.max(rise, 1e-3), point[2]).project(camera);
      const x = ((PROJECTED.x + 1) / 2) * size.width;
      const y = ((1 - PROJECTED.y) / 2) * size.height;
      anchor.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    }
  });

  return null;
}

function Building({ palette }: { palette: Palette }) {
  const wires = useMemo(() => buildWires(), []);
  const group = useRef<Group>(null);
  useFrame(() => {
    if (group.current) group.current.scale.y = Math.max(model.rise, 1e-3);
  });
  return (
    <group ref={group}>
      <Walls palette={palette} />
      <Points palette={palette} />
      <Wires palette={palette} wires={wires} />
    </group>
  );
}

/** The 3D flat on a transparent canvas; draws a frame only when the timeline moves it. */
export default function Scene({ palette, stage }: { palette: Palette; stage: HTMLElement | null }) {
  return (
    <Canvas
      orthographic
      frameloop="demand"
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 2000, 0], near: 1, far: 5000, zoom: 1 }}
      aria-hidden="true"
    >
      <ambientLight intensity={1.6} />
      <directionalLight position={[-400, 900, 600]} intensity={1.8} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[568, 368]} />
        <meshLambertMaterial color={palette.floor} />
      </mesh>
      <Rig stage={stage} />
      <Building palette={palette} />
    </Canvas>
  );
}
