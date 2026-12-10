// Where each recorded clip sits in its frame, shared by the scenes (build time) and by
// tools/notes.mjs, which renders the app's notes to match. `delay` is when the video starts
// after its frame starts; `ms` is the clip time it starts at (data-media-start). A note the
// app played at clip time t is heard at frame start + delay + (t - ms).
//
// The composer's melody (compose.mp4, frame 10) keeps playing under the beat plate (frame 11)
// and hands over to the close's recording of the same melody (close.mp4, frame 12) on a D4,
// the melody's first note, so the tune runs on across the cut: handover() picks that note
// and the close clip's start.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

export const CLIP = {
  hook: { file: "hook.mp4", frame: "01", delay: 0, ms: 0 },
  walk: { file: "walk.mp4", frame: "06", delay: 0, ms: 1.4 },
  trees: { file: "trees.mp4", frame: "09", delay: 2.732, ms: 0 },
  compose: { file: "compose.mp4", frame: "10", delay: 0, ms: 0.6 },
};

/** Notes the app played during a recording, in seconds of clip time (from the capture log). */
export function loggedNotes(logFile, recName) {
  const log = JSON.parse(fs.readFileSync(path.join(root, logFile), "utf8"));
  const rec = log.recordings.find((r) => r.name === recName);
  return (log.notes ?? [])
    .filter((n) => n.wall >= rec.t0 - 50 && n.wall <= rec.t0 + rec.ms + 50)
    .map((n) => ({ ...n, t: ((n.at == null ? n.wall + 5 : n.wall + (n.at - n.ctxNow) * 1000) - rec.t0) / 1000 }));
}

/**
 * The handover from the composer's melody to the close's. segs from timing(); total the
 * film's length. Returns the close clip's media start, the last composer note to keep (clip
 * time), the melody's beat times in the film, and the close file's fade (film seconds).
 */
export function handover(segs, total) {
  const seg = (id) => segs.find((s) => s.id === id);
  const c = CLIP.compose;
  const melody = loggedNotes("tools/out/session.json", "compose").filter((n) => n.at != null);
  const film = (t) => seg("10").start + c.delay + (t - c.ms);
  const s12 = seg("12").start;
  const h = melody.findIndex((n, k) => k % 5 === 0 && film(n.t) >= s12 - 0.3);
  if (h < 0) throw new Error("handover: no D4 of the composer's melody near the close");
  const close = loggedNotes("tools/out/close.json", "close").filter((n) => n.at != null);
  const closeMs = close[0].t - (film(melody[h].t) - s12);
  if (closeMs < 0) throw new Error("handover: the close clip would have to start before its recording");
  return {
    closeMs: +closeMs.toFixed(3),
    keepUntil: +(melody[h].t - 0.05).toFixed(3),
    beats: melody.slice(0, h).map((n, k) => ({ at: +film(n.t).toFixed(3), note: n.note, voice: n.voice, k })),
    handoverAt: +film(melody[h].t).toFixed(3),
    fade: [+(total - 2.8).toFixed(3), +(total - 0.15).toFixed(3)],
  };
}
