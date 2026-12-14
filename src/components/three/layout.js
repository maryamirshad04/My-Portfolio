// World layout. The aisle runs along -Z, ending in an open nook with the feature wall.
export const WALL_Z = -5.2;
export const AISLE = { start: 13.5, end: 1.4, halfWidth: 1.55, shelfDepth: 0.62, height: 2.15 };
export const CEILING = 3.4;
export const NOOK = { halfWidth: 4.1 };

// Camera: walk path and the resting "explore" pose in front of the wall.
export const WALK = { fromZ: 13, toZ: -0.55, y: 1.55 };
export const REST = { pos: [0, 1.62, -0.55], target: [0.05, 1.62, WALL_Z] };

// Object anchor points (world space). FeatureWall places things here and the
// camera rig flies to `focus` poses derived from them.
export const SPOTS = {
  door: [-3.35, 0, WALL_Z + 0.02],
  cork: [-1.75, 1.72, WALL_Z + 0.04],
  mirror: [-0.42, 0, -4.35],
  posters: [[0.3, 1.86], [0.92, 1.86], [1.54, 1.86]],
  shelfTop: [2.85, 1.42, WALL_Z + 0.22],
  shelfLow: [2.85, 0.86, WALL_Z + 0.22],
  cctv: [3.55, 2.88, WALL_Z + 0.12],
  sign: [0.65, 2.92, -4.75],
};

// Camera focus poses: where to stand (pos) and what to look at (target).
// The camera is shifted right so the object sits in the left part of the
// screen, clear of the info panel on the right.
const focusAt = (x, y, z, dist, lookY = y) => {
  const shift = dist * 0.32;
  return { pos: [x + shift, y + 0.04, z + dist], target: [x + shift, lookY, z] };
};
export const FOCUS = {
  mirror: focusAt(-0.42, 1.93, -4.1, 1.55),
  cork: focusAt(-1.75, 1.72, WALL_Z, 2.3),
  posters: focusAt(0.92, 1.86, WALL_Z, 2.2),
  cctv: focusAt(3.45, 2.7, WALL_Z, 1.6, 2.75),
  shelfTop: focusAt(2.85, 1.55, WALL_Z, 1.75),
  shelfLow: focusAt(2.85, 1.05, WALL_Z, 1.75),
  sign: focusAt(0.65, 2.75, -4.75, 1.9, 2.9),
  door: { pos: [-3.35, 1.3, -3.4], target: [-3.35, 1.2, WALL_Z - 2] },
};

// which focus pose each interactive id uses
export const FOCUS_OF = {
  mirror: "mirror",
  polaroids: "cork",
  posters: "posters",
  project: "posters",
  cctv: "cctv",
  mug: "shelfTop",
  kitten: "shelfTop",
  controller: "shelfTop",
  plant: "shelfTop",
  laptop: "shelfLow",
  sketchbook: "shelfLow",
  caffeine: "shelfLow",
  sign: "sign",
  door: "door",
};
