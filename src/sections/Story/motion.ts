// What the scroll hands to the 3D model. The story's timeline (StoryMotion) tweens these values;
// the model (ModelView) reads them on each frame it draws. A plain object, not React state: the
// scroll changes it many times a second and React has nothing to re-render.

export const model = {
  /** The walls rise from the plan: 0 flat, 1 full height. */
  rise: 0,
  /** The camera leaves the top view: 0 straight down (lines up with the drawing), 1 the angled view. */
  tilt: 0,
  /** How much of the wiring is laid, 0–1. */
  wires: 0,
};

let draw: () => void = () => {};

/** The model registers how to draw a frame; null when it goes away. */
export function onModelChange(callback: (() => void) | null) {
  draw = callback ?? (() => {});
}

// The values of the frame drawn last
let drawn = { ...model };

/** The timeline moved: draw a frame (the canvas draws on demand only), but only if the model
 *  itself moved. The timeline updates on every frame of every chapter, and the model stands
 *  still in most of them (hidden, or held): redrawing it there cost a full WebGL frame each. */
export function modelChanged() {
  if (model.rise === drawn.rise && model.tilt === drawn.tilt && model.wires === drawn.wires) return;
  drawn = { ...model };
  draw();
}
