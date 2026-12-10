// 07 · Starts nothing. The waiting page from the LOCAL RUN, captured with the sample app
// stopped: "Waiting for acme", the bar's dot red. Its own sentence is underlined where the
// narrator says it ("galileo starts nothing" on "starts", "every 2 seconds" on "every"); the
// source pill and its red dot are ringed on "answers". Under the mount, an engraved ruler of
// the page's own rule (src/server.mjs:299, a meta refresh of 2): a mark sweeps along it in
// real time and each 2 second tick lights as it passes.

import { mount, ring } from "./_mount.mjs";

const CROP = { x: 0, y: 0, w: 1180, h: 176 };
const M = { x: 180, y: 300, w: 1560 };
const R = { x0: 300, x1: 1620, y: 712, secs: 8 };
const rx = (t) => Math.round(R.x0 + (t / R.secs) * (R.x1 - R.x0));

export default {
  id: "07",
  css: `
#s07 .rul { position: absolute; inset: 0; overflow: visible; }
#s07 .rul .base, #s07 .rul .tk { stroke: var(--ink2); stroke-width: 1.6; fill: none; }
#s07 .rul .mn { stroke: var(--con); stroke-width: 1.2; }
#s07 .rul .hit { fill: var(--link); stroke: none; }
#s07 .rul .ring { stroke: var(--link); stroke-width: 2; fill: none; }
#s07 .rul .head { fill: var(--ink); stroke: none; }
#s07 .rul text { font: 400 17px "JetBrains Mono", monospace; letter-spacing: 2px; fill: var(--muted); stroke: none; }
#s07 .rul .cap { font: 400 19px "JetBrains Mono", monospace; letter-spacing: 0; fill: var(--ink2); }
#s07 .ul { position: absolute; height: 3px; background: var(--link); transform-origin: 0 50%; }
`,
  html(ctx) {
    const m = mount(ctx, "c2-wait@2x.png", CROP, M, { id: "s07-m" });
    const rp = ring(m, "s07-rp", [104, 9, 193, 39], 5, 10);
    const ul = (id, x0, x1) => `<div class="ul" id="${id}" style="left:${m.X(x0)}px;top:${m.Y(150) + 3}px;width:${m.X(x1) - m.X(x0)}px"></div>`;
    const minor = Array.from({ length: R.secs * 4 + 1 }, (_, i) => i / 4).filter((t) => t % 2 !== 0);
    const ticks = [0, 2, 4, 6, 8];
    return `${ctx.fig(5, "THE WAITING PAGE · LOCAL RUN, SAMPLE APP STOPPED")}
${m.html}
${ul("s07-u1", 609, 752)}${ul("s07-u2", 1028, 1141)}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${rp.svg}</svg>
<svg class="rul" id="s07-rul" viewBox="0 0 1920 1080" width="1920" height="1080">
  <text class="cap" x="${R.x0}" y="${R.y - 58}">&lt;meta http-equiv="refresh" content="2"&gt;</text>
  <path class="base" pathLength="100" d="M${R.x0} ${R.y}L${R.x1} ${R.y}"/>
  ${minor.map((t) => `<path class="mn" d="M${rx(t)} ${R.y}L${rx(t)} ${R.y + 8}"/>`).join("")}
  ${ticks.map((t, i) => `<path class="tk" d="M${rx(t)} ${R.y - 16}L${rx(t)} ${R.y + 16}"/><circle class="ring" id="s07-r${i}" cx="${rx(t)}" cy="${R.y}" r="13"/><circle class="hit" id="s07-h${i}" cx="${rx(t)}" cy="${R.y}" r="6"/><text x="${rx(t)}" y="${R.y + 46}" text-anchor="middle">${t} s</text>`).join("")}
  <path class="head" id="s07-head" d="M${R.x0 - 9} ${R.y - 30}L${R.x0 + 9} ${R.y - 30}L${R.x0} ${R.y - 18}Z"/>
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s07-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.03);
    tl.fromTo($("#s07-rul"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, S + 0.25);
    // the page's sentence, said aloud
    k.strike($("#s07-u1"), k.word(seg, "starts") - 0.1, 0.55, 0);
    k.draw([$("#s07-rp")], k.word(seg, "answers") - 0.1, 0.5, 0, "power2.inOut");
    k.strike($("#s07-u2"), k.word(seg, "every") - 0.05, 0.5, 0);
    // the rule, in real time: a try every 2 seconds (motion is serialized: R is repeated here)
    const R = { x0: 300, x1: 1620, secs: 8 };
    const t0 = S + 0.35;
    const end = S + T - 0.3; // everything settles before the cut
    const secs = Math.min(R.secs, end - t0);
    tl.fromTo($("#s07-head"), { x: 0 }, { x: (R.x1 - R.x0) * (secs / R.secs), duration: secs, ease: "none" }, t0);
    for (let i = 0; i < 5; i++) {
      const at = t0 + i * 2;
      if (at + 0.3 > end) {
        tl.set([$(`#s07-h${i}`), $(`#s07-r${i}`)], { opacity: 0 }, S);
        continue;
      }
      tl.fromTo($(`#s07-h${i}`), { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)" }, at);
      tl.fromTo($(`#s07-r${i}`), { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 0.9, scale: 1, duration: 0.05, ease: "none" }, at);
      tl.fromTo($(`#s07-r${i}`), { opacity: 0.9, scale: 1 }, { opacity: 0, scale: 2.2, duration: Math.min(0.7, end - at - 0.05), ease: "power2.out", immediateRender: false }, at + 0.05);
    }
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    const out = [{ name: "tick", at: ctx.word("answers") - 0.1, vol: 0.18 }];
    for (let i = 1; i < 5; i++) if (0.35 + i * 2 + 0.3 <= ctx.seg.dur - 0.3) out.push({ name: "tick", at: S + 0.35 + i * 2, vol: 0.1 });
    return out;
  },
};
