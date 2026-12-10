// The illustrative flat of the story, at 1 px = 15 mm, not real data. One geometry for every
// layer of the stage — the design sheet, the reading, the 3D model and the drawing — so the
// layers line up when one turns into the next.

export const WALLS_OUTER = [
  "M40 40H120", "M260 40H420", "M540 40H600V400H430", "M380 400H40V300", "M40 160V40",
];
export const WALLS_INNER = ["M340 40V300", "M340 350V400", "M340 240H380", "M430 240H600", "M480 240V300", "M480 340V400"];
export const WINDOWS = [
  { x: 120, y: 36, w: 140, h: 8 },
  { x: 420, y: 36, w: 120, h: 8 },
  { x: 36, y: 160, w: 8, h: 140 },
];
export const DOORS = [
  "M340 300H290M290 300A50 50 0 0 0 340 350", // living
  "M380 240V190M380 190A50 50 0 0 1 430 240", // kitchen
  "M480 300H520M520 300A40 40 0 0 1 480 340", // bath
  "M430 400V350M430 350A50 50 0 0 0 380 400", // entrance
];
/** [x, y, rotation]: the socket symbol faces into the room. */
export const SOCKETS: [number, number, number][] = [
  [52, 340, 0], [200, 388, -90], [52, 100, 0], [300, 52, 90], [588, 110, 180], [588, 190, 180], [500, 228, -90], [588, 330, 180],
];
export const LIGHTS: [number, number][] = [[190, 200], [470, 140], [410, 320], [540, 320]];
export const SWITCHES: [number, number][] = [[328, 362], [442, 252], [468, 352]];
export const ROUTES = ["M372 270V200H199", "M361 262V140H461", "M374 290H410V311", "M419 320H531", "M361 290V362H332"];
/** Socket lines: from the panel along the ceiling, down to the living room sockets. */
export const SOCKET_ROUTES = ["M350 284H300V60", "M300 112H60V100"];
/** The door gaps in the walls, for the lintels of the 3D model: [x1, y1, x2, y2] on the wall's
 *  axis and the wall's thickness, as in WALLS_* (outer 8, inner 4). */
export const DOOR_GAPS: [number, number, number, number, number][] = [
  [340, 300, 340, 350, 4], // living
  [380, 240, 430, 240, 4], // kitchen
  [480, 300, 480, 340, 4], // bath
  [380, 400, 430, 400, 8], // entrance
];
