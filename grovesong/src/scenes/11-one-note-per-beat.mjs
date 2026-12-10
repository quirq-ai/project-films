// 11 · One note per beat (night). The beat plate engraves itself while the melody made in
// frame 10 keeps playing (the same recording's notes, tools/notes.mjs group "compose"): the
// song's five slots of 32, one turn of it on the audio clock at 96 a minute, the playhead
// with its 0.15 s window sweeping in step with the notes heard (their times come from the
// capture log through handover()), a ring on each note as it sounds, and the loop back to the
// first tree. Beats land on "beat", the timer and the window on "booking" and "ahead", the
// loop on "loops" (app.pretty.js:4175 to :4283).

import { KEYED_CSS } from "./_kit.mjs";
import { handover } from "./_clips.mjs";
import { timing } from "../film.mjs";

// the plate's ink runs x 100 to 1502 and y 103 to 851 in plate units: fit it to frame y 215
// to 876, centred
const SC = 0.884;
const BOX = { x: Math.round(960 - 801 * SC), y: Math.round(215 - 103 * SC), w: Math.round(1600 * SC), h: Math.round(1000 * SC) };

export default {
  id: "11",
  css: KEYED_CSS("s11") + `
#s11 .pw { position: absolute; left: ${BOX.x}px; top: ${BOX.y}px; width: ${BOX.w}px; height: ${BOX.h}px; }
`,
  html(ctx) {
    const { segs, total } = timing();
    const beats = handover(segs, total).beats.map((b) => b.at);
    return `${ctx.fig(ctx.seg.fig, "ONE NOTE PER BEAT")}
<div class="pw" id="s11-pw" data-beats="${JSON.stringify(beats)}">${ctx.plate("beat")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const pw = el.querySelector("#s11-pw");
    const W = (w) => k.word(seg, w);
    const beats = JSON.parse(pw.dataset.beats);
    tl.fromTo(pw, { scale: 1.025, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.drawPlate(svg, S, 3.8, { acc: false, lbl: 0.6, mainSpread: 0.34, detSpread: 0.4 });
    const strokes = (g) => Array.from(g.querySelectorAll("path,line,circle,polyline,rect,ellipse"));
    const key = (name, t, dur = 0.6) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(strokes(g), t, dur, 0.2, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, t + 0.2);
    };
    key("beat", W("beat") - 0.1);
    key("timer", W("booking") - 0.1, 0.8);
    key("now", W("booking") + 0.2, 0.5);
    key("loop", W("loops") - 0.1, 0.7);
    // the playhead: 400 plate units a second from the song's first note, back to the start
    // on each turn of the song (five beats); the window rides with it
    const now = svg.querySelector(".K-now");
    const turn = 5 * 0.625;
    for (let L = 0; L < 4; L++) {
      const a = beats[0] + L * turn, b = a + turn;
      if (b <= S || a >= S + T) continue;
      const t0 = Math.max(a, S), t1 = Math.min(b, S + T);
      tl.fromTo(now, { x: (t0 - a) * 400 }, { x: (t1 - a) * 400, duration: t1 - t0, ease: "none", immediateRender: L === 0 || t0 === S }, t0);
    }
    // a ring on each note as it sounds, fading to a trace
    const rings = [1, 2, 3, 4, 5].map((i) => svg.querySelector(".K-b" + i));
    let drawn = [false, false, false, false, false];
    beats.forEach((t, j) => {
      if (t < S + 1.5 || t > S + T) return; // from E4 on, once the note circles are drawn
      const i = j % 5, g = rings[i];
      if (!g) return;
      if (!drawn[i]) {
        k.draw(strokes(g), Math.max(S, t - 0.02), 0.2, 0, "power2.out");
        drawn[i] = true;
      }
      tl.fromTo(g, { opacity: 1 }, { opacity: 0.22, duration: 0.5, ease: "power1.in", immediateRender: false }, Math.max(S, t) + 0.12);
    });
  },
};
