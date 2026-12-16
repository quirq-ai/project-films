// Where the pieces of the browser stand when it is pulled apart (plate "apart", frames 01 and 17).
// A sheet i steps back from the window stands at (ox + wx * i, oy + wy * i).
export const V = { ox: 140, oy: 356, a: 0.36, b: 0.15, d: 0.8, wx: 150, wy: -22 };
/** SVG matrix of a sheet i steps back, for things drawn in the window's 640 x 490 units. */
export const turned = (i) => [V.a, V.b, 0, V.d, V.ox + V.wx * i, V.oy + V.wy * i];
export const PARTS = [
  { id: "pdfium", name: "PDFium", does: "draws PDF pages", i: 1.45 },
  { id: "skia", name: "Skia", does: "draws shapes", i: 2.45 },
  { id: "v8", name: "V8", does: "runs JavaScript", i: 3.45 },
  { id: "ffmpeg", name: "FFmpeg", does: "unpacks video", i: 4.45 },
  { id: "harfbuzz", name: "HarfBuzz", does: "shapes text", i: 5.45 },
  { id: "sqlite", name: "SQLite", does: "stores data", i: 6.45 },
  { id: "angle", name: "ANGLE", does: "draws in 3D", i: 7.45 },
  { id: "webrtc", name: "WebRTC", does: "makes calls", i: 8.45 },
];
/** The lower right corner of a sheet: its name stands under it. */
export const foot = (i) => [V.ox + V.wx * i + V.a * 640, V.oy + V.wy * i + V.b * 640 + V.d * 490];
/** The window, whole and facing us: frame 01 opens on it and 17 ends on it. */
export const FRONT = { x: 531, y: 204, s: 1.34 };
