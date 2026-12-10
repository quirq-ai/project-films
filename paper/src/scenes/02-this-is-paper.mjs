// 02 · This is Paper. The whole page, as the session left it after the plane (a1-plane), then
// after the flight path and LET IT FLI were drawn (a2-fli): one still dissolves into the next
// on "sketches", and the HUD counts on to 46 strokes (tools/session/paper-backup.json). On
// "Paper" a ring finds the app's name. On "saved on your device" the camera moves down to the
// sidebar's own words, "Just you and your ideas. Saved here, on this device." (index.html:49)
// and the footer's "Only on this device" (index.html:75); "no account" lands on the first
// line: there is no sign-in, login or account anywhere in index.html, app.js or storage.js.

import { mount } from "./_kit.mjs";

const CROP = { x: 0, y: 0, w: 1600, h: 1000 }, M = { x: 400, y: 200, w: 1088 };
const s = M.w / CROP.w; // 0.68
const c = (x) => +(x * s).toFixed(1); // page px to cam px (the cam is the mount, unscaled)

export default {
  id: "02",
  css: `
#s02 .cam { transform-origin: 0 0; }
#s02 .im1 { opacity: 0; }
#s02 .co { position: absolute; left: 0; top: 0; overflow: visible; }
#s02 .co .cp { stroke: var(--link); fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
#s02 .mcap { position: absolute; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const svg = `<svg class="co" width="${M.w}" height="680" viewBox="0 0 ${M.w} 680">
  <ellipse pathLength="100" class="cp" id="s02-c1" cx="${c(96)}" cy="${c(50)}" rx="${c(90)}" ry="${c(36)}" stroke-width="2.4"/>
  <path pathLength="100" class="cp" id="s02-c2" d="M${c(68)} ${c(985)}L${c(197)} ${c(985)}" stroke-width="1"/>
  <path pathLength="100" class="cp" id="s02-c3" d="M${c(322)} ${c(986.5)}L${c(406)} ${c(986.5)}" stroke-width="1"/>
  <path pathLength="100" class="cp" id="s02-c4" d="M${c(68)} ${c(966.5)}L${c(188)} ${c(966.5)}" stroke-width="1"/>
</svg>`;
    const m = mount(ctx, ["a1-plane@2x.png", "a2-fli@2x.png"], CROP, M, { id: "s02-m", extra: svg });
    return `${m.html}
<div class="mcap" id="s02-cap" style="left:${M.x}px;top:${M.y - 40}px">PAPER · LIVE, 10 DEC 2026 · 1600 × 1000</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s02-m"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, S + 0.02);
    tl.fromTo($("s02-cap"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, S + 0.4);
    const cam = $("s02-m-cam");
    // a slow settle, then down to the sidebar's own words on "saved"
    const zoom = k.word(seg, "saved") - 0.25;
    tl.fromTo(cam, { scale: 1.015, x: 0, y: 0 }, { scale: 1, x: 0, y: 0, duration: zoom - S, ease: "none" }, S);
    tl.fromTo(cam, { scale: 1, x: 0, y: 0 }, { scale: 3.33, x: 0, y: -1585, duration: 1.3, ease: "power3.inOut", immediateRender: false }, zoom);
    // the name, on "Paper"
    k.draw([$("s02-c1")], k.word(seg, "Paper") - 0.1, 0.6, 0, "power2.out");
    tl.fromTo($("s02-c1"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, zoom - 0.3);
    // later in the session: the flight path and LET IT FLI
    const later = k.word(seg, "sketches") - 0.05;
    tl.fromTo(el.querySelector(".im1"), { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power1.inOut" }, later);
    k.counter(later + 0.1, "STROKES", 46, 0.9);
    // the page's own words
    k.draw([$("s02-c2"), $("s02-c3")], zoom + 1.25, 0.5, 0.2, "power2.out");
    k.draw([$("s02-c4")], k.word(seg, "account") - 0.15, 0.45, 0, "power2.out");
  },
};
