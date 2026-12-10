// 07 · Close and reload. Three stills from the session (run.log): the page just before the
// browser was closed (a8-final), the same profile opened again in a new browser (b1-reopened),
// and that page reloaded (b2-reloaded). Under each, what IndexedDB read back at that moment:
// 51 elements, 50 strokes and 1 text (tools/session/idb-1, idb-2, idb-3). The narrator says
// "close the tab"; the session closed the whole browser, which is the harder case.

import { mount } from "./_kit.mjs";

const CROP = { x: 372, y: 186, w: 1000, h: 600 };
const XS = [120, 700, 1280], Y0 = 392, W0 = 520;
const SHOTS = [
  ["a8-final@2x.png", "1 · BEFORE CLOSING"],
  ["b1-reopened@2x.png", "2 · CLOSED, OPENED AGAIN"],
  ["b2-reloaded@2x.png", "3 · RELOADED"],
];

export default {
  id: "07",
  css: `
#s07 .trip { position: absolute; inset: 0; }
#s07 .mcap { position: absolute; font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s07 .read { position: absolute; display: flex; align-items: center; gap: 12px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--link); white-space: nowrap; }
#s07 .read svg { width: 22px; height: 22px; stroke: var(--link); stroke-width: 2.4; fill: none; stroke-linecap: round; stroke-linejoin: round; }
`,
  html(ctx) {
    const tick = `<svg viewBox="0 0 22 22"><path d="M4 11.5l5 5L18 6"/></svg>`;
    return `${ctx.fig(4, "CLOSE, OPEN, RELOAD · LIVE, 10 DEC 2026")}
${SHOTS.map(([f, label], i) => {
  const m = mount(ctx, f, CROP, { x: XS[i], y: Y0, w: W0 }, { id: `s07-m${i + 1}` });
  return `<div class="trip" id="s07-t${i + 1}">${m.html}
<div class="mcap" style="left:${XS[i]}px;top:${Y0 - 50}px">${label}</div></div>
<div class="read" id="s07-r${i + 1}" style="left:${XS[i]}px;top:${Y0 + m.h + 34}px">${tick}READ BACK: 50 STROKES, 1 TEXT</div>`;
}).join("\n")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    const at = [S + 0.05, k.word(seg, "tab") - 0.1, k.word(seg, "reload") - 0.1];
    at.forEach((t, i) => tl.fromTo($(`s07-t${i + 1}`), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, t));
    const same = k.word(seg, "just") - 0.1;
    [1, 2, 3].forEach((n, i) => k.rise($(`s07-r${n}`), same + i * 0.16, { y: 10, dur: 0.4 }));
    // a slow drift across the three
    [1, 2, 3].forEach((n) => tl.fromTo($(`s07-m${n}-cam`), { scale: 1.0, transformOrigin: "50% 50%" }, { scale: 1.04, duration: T, ease: "none" }, S));
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("tab") - 0.05, vol: 0.16 },
      { name: "page", at: ctx.word("reload") - 0.05, vol: 0.14 },
      { name: "tick", at: ctx.word("just") - 0.05, vol: 0.18 },
    ];
  },
};
