// 13 · Your own MIDI (night, plate "midi"). How a MIDI file of your own is read, from the
// served code, with the app's own panel set into the plate, live (midi.mp4, 10 Dec 2026): a
// file made up for the film (tools/midi.mjs) was opened with the app's file button; from
// 0.8 s of the recording the panel says "Loaded my tune" with what it kept ("16 notes ·
// Melody from "Melody", moved 2 octaves up · press Auto"); Auto is pressed at 5.4 s and the
// first notes play (their sound is the app's own, group "midi", stopping before the cut).
// The inset keeps the panel's lines of text only (its staff and its note name, an em dash
// while idle, are left out). Keyed plate parts:
// the file on "MIDI", the track on "keeps", the top line on "melody", the octave rule on
// "moves", the before and after on "violin's".

import { clip, overlay, CALLOUT_CSS, KEYED_CSS, PL } from "./_kit.mjs";
import { CLIP, cueAt, heard } from "./_clips.mjs";

const C = CLIP.midi;
const CROP = { x: 362, y: 782.5, w: 186, h: 64 };
const M = { x: 1130, y: 614, w: 510 };

const parts = (ctx) => clip(ctx, C.file, CROP, M, { id: "s13-m", start: ctx.seg.start + C.delay, dur: ctx.seg.dur - C.delay, mediaStart: C.ms, poster: "midi-loaded-v@2x.png" });

export default {
  id: "13",
  css: KEYED_CSS("s13") + CALLOUT_CSS("s13") + `
#s13 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s13 .plate-svg .K { color: var(--ink); }
#s13 .plate-svg .K text { fill: var(--ink2); }
#s13 .plate-svg .K-track .serif-i, #s13 .plate-svg .K-shift .serif-i { fill: var(--link); }
#s13 .plate-svg .K-range { color: var(--link); }
#s13 .plate-svg .K-range text { fill: var(--ink2); }
#s13 .ilab { left: 1130px; top: 566px; }
`,
  html(ctx) {
    const m = parts(ctx);
    const notes = heard(ctx.segs).filter((n) => n.t >= ctx.seg.start && n.t < ctx.seg.start + ctx.seg.dur).map((n) => n.t);
    return `${ctx.fig(ctx.seg.fig, "YOUR OWN MIDI")}
<div class="pw" id="s13-pw">${ctx.plate("midi")}</div>
${m.frame}
<div class="mcap ilab" id="s13-ilab">THE APP'S PANEL · LIVE, 10 DEC 2026</div>
<div id="s13-data" data-notes="${JSON.stringify(notes)}" hidden></div>`;
  },
  extra(ctx) {
    return parts(ctx).video;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const svg = el.querySelector(".plate-svg");
    const W = (w, n = 0) => k.word(seg, w, n);
    k.fade(el.querySelector(".fig"), S + 0.2, 0.5);
    k.drawPlate(svg, S, 1.6, { acc: false, lbl: 0.2, lblSpan: 0.4 });
    tl.fromTo([$("s13-m"), $("s13-m-vw")], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.45);
    k.fade($("s13-ilab"), S + 0.6, 0.5);
    const notes = JSON.parse(el.querySelector("#s13-data").dataset.notes);
    notes.forEach((t, i) => k.counter(t, seg.counter[0], seg.counter[1] + i + 1, 0.3));
    const strokes = (g) => Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
    const key = (name, t, dur = 0.7) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(strokes(g), t, dur, 0.3, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: Math.min(0.05, 0.6 / tx.length) }, t + 0.15);
    };
    key("file", W("MIDI") - 0.2, 0.7);
    key("track", W("keeps") - 0.25, 0.6);
    key("notes", W("melody") + 0.2, 0.4);
    key("shift", W("moves") - 0.15, 0.6);
    key("range", W("violin's") - 0.2, 1.0);
  },
  sfx(ctx) {
    return [{ name: "rosin-midi", at: cueAt(ctx.segs, "midi"), vol: 0.26, track: 15 }];
  },
};
