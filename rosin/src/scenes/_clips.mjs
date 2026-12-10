// Where each recorded clip sits in its frame, shared by the scenes (build time) and by
// tools/sound.mjs, which renders the app's own notes to match. All recordings are of the live
// site at 1600x900 CSS pixels, recorded at 2x (3200x1800 files); crops and callout points are
// in CSS pixels (CAP). `delay` is when the video starts after its frame starts; `ms` is the
// clip time it starts at (data-media-start). Something the app did at clip time t shows at
// frame start + delay + (t - ms).
//
// The chart clip starts at 0.46 s, a hundredth of a second before the touch, so the now
// panel's idle state (its note name is then the app's placeholder, an em dash) never shows.
//
// Bow or pluck (frame 09) is one recording shown as two clips with a jump cut at 3.0 s: the
// bowed D5 from the start, then, from 3.726 s of the recording, the switch to Pluck and the
// two plucked notes, so the pluck lands on the word "Pluck". The idle second between them is
// what is cut.
//
// The MIDI clip starts at 0.8 s, once the panel says "Loaded my tune" (before that it still
// shows the B4 played earlier in the same session); until it starts, its mount shows that
// panel as a still from the same recording (midi-loaded-v@2x.png, at 1.2 s).
//
// SOUND lists the groups of the app's own audio calls (from the capture logs) that
// tools/sound.mjs renders: which clip each belongs to, the window of clip time it keeps, and
// where it fades out.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const CAP = { w: 1600, h: 900 };

export const CLIP = {
  hook: { file: "hook.mp4", frame: "01", delay: 0, ms: 0, log: "tools/out/session4.json", rec: "hook" },
  turn: { file: "turn.mp4", frame: "02", delay: 3.2, ms: 0, log: "tools/out/session2.json", rec: "turn" },
  chart: { file: "chart.mp4", frame: "05", delay: 0, ms: 0.46, log: "tools/out/session4.json", rec: "chart" },
  labels: { file: "labels.mp4", frame: "07", delay: 0, ms: 1.62, log: "tools/out/session4.json", rec: "labels" },
  bow: { file: "bowpluck.mp4", frame: "09", delay: 0, ms: 0, log: "tools/out/session3.json", rec: "bowpluck" },
  pluck: { file: "bowpluck.mp4", frame: "09", delay: 3.0, ms: 3.726, log: "tools/out/session3.json", rec: "bowpluck" },
  auto: { file: "auto.mp4", frame: "11", delay: 0, ms: 3.6, log: "tools/out/session.json", rec: "auto" },
  midi: { file: "midi.mp4", frame: "13", delay: 1.4, ms: 0.8, log: "tools/out/session3.json", rec: "midi" },
};

/** Film time of clip time t for a clip, given its frame's start. */
export const filmTime = (c, frameStart, t) => frameStart + c.delay + (t - c.ms);

/**
 * The sound groups. segs from timing(). Each keeps the calls whose sound falls in [from, to)
 * of its clip's time; the file starts at `from`, and fades out over [fadeFrom, to] (clip time).
 */
export function soundGroups(segs) {
  const seg = (id) => segs.find((s) => s.id === id);
  const clipEnd = (c, id) => c.ms + (seg(id).start + seg(id).dur - seg(c.frame).start - c.delay);
  // the auto clip's notes run on under the next plate (frame 12) and fade out at its end
  const autoTo = CLIP.auto.ms + (seg("12").start + seg("12").dur - seg("11").start - CLIP.auto.delay);
  // the MIDI tune's first three notes (D5, F sharp 5, A5); the fourth would start on the cut
  const midiTo = Math.min(7.5, clipEnd(CLIP.midi, "13"));
  return [
    { name: "hook", clip: "hook", from: 0.3, to: 9.0, about: "the B4 bowed on the A string, held 5.9 s" },
    { name: "chart", clip: "chart", from: 0.46, to: clipEnd(CLIP.chart, "05"), fade: 0.5, about: "the B4 held from the chart, to the end of frame 05" },
    { name: "labels", clip: "labels", from: CLIP.labels.ms, lead: 1.4, to: clipEnd(CLIP.labels, "07"), fade: 0.5, about: "the same B4, already held when frame 07 opens (pressed off screen, not counted), to its end" },
    { name: "bow", clip: "bow", from: 0.3, to: 3.5, about: "the D5 bowed, held 2.5 s" },
    { name: "pluck", clip: "pluck", from: 3.95, to: clipEnd(CLIP.pluck, "09"), fade: 0.35, about: "the D5 and the B4 plucked, to the end of frame 09" },
    { name: "auto", clip: "auto", from: 4.2, to: autoTo, fade: 1.6, about: "Spring I with the orchestra, from its first note to the end of frame 12" },
    { name: "midi", clip: "midi", from: 5.55, to: midiTo, fade: 0.3, about: "the first three notes of the made-up MIDI file, before the cut into the close" },
  ];
}

/** When a sound group's file starts in the film (its clip's frame start + delay + from - ms). */
export function cueAt(segs, name) {
  const g = soundGroups(segs).find((x) => x.name === name);
  const c = CLIP[g.clip];
  const f = segs.find((s) => s.id === c.frame);
  return f.start + c.delay + (g.from - c.ms);
}

/**
 * The violin notes heard in the film, in film time, from tools/out/sound.json (written by
 * tools/sound.mjs): what the HUD counts (NOTES PLAYED, the solo violin's notes that start on
 * screen; orchestra notes are not counted).
 */
export function heard(segs) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
  const snd = JSON.parse(fs.readFileSync(path.join(root, "tools/out/sound.json"), "utf8"));
  const out = [];
  for (const g of snd.groups) {
    const c = CLIP[g.clip];
    const f = segs.find((s) => s.id === c.frame);
    for (const n of g.soloNotes) out.push({ group: g.name, t: +(f.start + c.delay + (n.t - c.ms)).toFixed(3), midi: n.midi, string: n.string });
  }
  return out.sort((a, b) => a.t - b.t);
}
