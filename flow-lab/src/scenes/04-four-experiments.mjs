// 04 · Four experiments. The app's real experiment picker at left (its four live states, one
// per experiment, so its own highlight moves with each word), and the four experiments in a
// 2 by 2 grid, waiting faintly and lighting up on their words, each the live app (10 Dec 2026): Around a cylinder in
// Vorticity (t* 26), Through an opening in Velocity (t* 15.03), Vortex pair in Vorticity
// (t* 4.00), Free exploration in Dye after one stir (t* 4.88). Each is captioned with the
// app's own Reynolds number readout, and the HUD follows: 360, 1,714, 237, 1,897.

import { still, CALLOUT_CSS, PAGE } from "./_kit.mjs";

const PCROP = { x: 46, y: 262, w: 257, h: 330 };
const PM = { x: 120, y: 300, w: 330 };
const DCROP = { x: 353, y: 366, w: 850, h: 434 };
const W = 540;
const SLOTS = [
  { x: 560, y: 236, file: "hook-full-t26@2x.png", cap: "AROUND A CYLINDER · RE 360" },
  { x: 1250, y: 236, file: "scene-open@2x.png", cap: "THROUGH AN OPENING · RE 1,714" },
  { x: 560, y: 592, file: "scene-pair@2x.png", cap: "VORTEX PAIR · RE 237" },
  { x: 1250, y: 592, file: "scene-free@2x.png", cap: "FREE EXPLORATION · RE 1,897" },
];
const PICKS = ["app-dye@2x.png", "scene-open@2x.png", "scene-pair@2x.png", "scene-free@2x.png"];

export default {
  id: "04",
  css: CALLOUT_CSS("s04") + `
#s04 .pk { opacity: 0; }
#s04 .pk.p0 { opacity: 1; }
`,
  html(ctx) {
    const p = still(ctx, PICKS[0], PAGE, PCROP, PM, { id: "s04-pick", layers: PICKS.slice(1).map((f, i) => [f, `pk p${i + 1}`]) });
    const mounts = SLOTS.map((sl, i) => {
      const m = still(ctx, sl.file, PAGE, DCROP, { x: sl.x, y: sl.y, w: W }, { id: `s04-m${i + 1}` });
      return `${m.html}\n<div class="mcap" id="s04-k${i + 1}" style="left:${sl.x + 30}px;top:${sl.y - 36}px">${sl.cap}</div>`;
    });
    return `${ctx.fig(ctx.seg.fig, "FOUR EXPERIMENTS · LIVE, 10 DEC 2026")}
${p.html}
<div class="mcap" id="s04-pcap" style="left:${PM.x + 30}px;top:${PM.y - 36}px">THE PICKER</div>
${mounts.join("\n")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    k.rise([$("s04-pick"), $("s04-pcap")], S + 0.05, { y: 18, dur: 0.7, stagger: 0.08 });
    const pks = el.querySelectorAll("#s04-pick .pk");
    const pk = (n) => pks[n - 1];
    const beats = [["cylinder", 0, 360], ["opening", 1, 1714], ["vortex", 2, 237], ["closed", 3, 1897]];
    // the four wait faintly in their grid from the start, then each lights on its word
    const ms = [1, 2, 3, 4].map((n) => $(`s04-m${n}`));
    tl.fromTo(ms, { opacity: 0, y: 26, scale: 0.97 }, { opacity: 0.26, y: 0, scale: 0.985, duration: 0.8, ease: "power2.out", stagger: 0.07 }, S + 0.3);
    beats.forEach(([w, i, re]) => {
      const t = k.word(seg, w) - 0.2;
      tl.fromTo(ms[i], { opacity: 0.26, scale: 0.985 }, { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out", immediateRender: false }, t);
      k.rise($(`s04-k${i + 1}`), t + 0.2, { y: 8, dur: 0.45 });
      if (i > 0) {
        tl.fromTo(pk(i), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", immediateRender: false }, t);
        k.counter(t + 0.15, "REYNOLDS NUMBER", re, 0.5);
      }
    });
  },
  sfx(ctx) {
    return ["opening", "vortex", "closed"].map((w) => ({ name: "tick", at: ctx.word(w) - 0.05, vol: 0.18 }));
  },
};
