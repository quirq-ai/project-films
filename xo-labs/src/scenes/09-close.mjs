// 09 · Close. The callback: the opening orbit returns as a drawing (a diagram, not a
// screen): the tilted ring, and on "Five globes" its five globes in their content order and
// sizes (js/content.js), named on "sections". The XO mark and the name draw on "XO"; the
// site's own words, "workspaces for AI agents" (its eyebrow and hero line), on
// "workspaces"; the live address on "Drag", with the site's own instruction. No maker
// credit: the site names none. Then stillness while the music resolves.

import { MARK, MARK_CSS } from "./_kit.mjs";

const SECTIONS = [
  ["Work", 0.62], ["Products", 0.5], ["Solutions", 0.46], ["Notes", 0.44], ["Videos", 0.52],
];
const C = { x: 960, y: 500, rx: 800, ry: 250 };
const ANG0 = 54; // degrees; five globes 72 degrees apart, none behind the words

export default {
  id: "09",
  css: MARK_CSS("#s09") + `
#s09 .orb { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#s09 .orb .ring { stroke: var(--con); stroke-width: 1.6; fill: none; stroke-dasharray: 100 110; }
#s09 .orb .gl circle { stroke: var(--ink2); stroke-width: 2.2; fill: var(--bg); stroke-dasharray: 100 110; }
#s09 .orb .gl path { stroke: var(--ink2); stroke-width: 1.1; fill: none; opacity: 0.6; }
#s09 .orb text { font: 400 15px "JetBrains Mono", monospace; letter-spacing: 3px; fill: var(--muted); }
#s09 .mk { position: absolute; left: 885px; top: 300px; width: 150px; height: 66px; }
#s09 .mk .xo-mark { width: 100%; height: 100%; }
#s09 .mk .xo-mark polyline { stroke-width: 19; }
#s09 .wm { position: absolute; left: 0; right: 0; top: 360px; height: 170px; }
#s09 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s09 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 160px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2400; paint-order: stroke; }
#s09 .tag { position: absolute; left: 0; right: 0; top: 556px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s09 .url { position: absolute; left: 50%; top: 642px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 24px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s09 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s09 .hint { position: absolute; left: 0; right: 0; top: 722px; text-align: center; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
`,
  html(ctx) {
    const P = (v) => v.toFixed(1);
    const ring = `<ellipse class="ring" pathLength="100" cx="${C.x}" cy="${C.y}" rx="${C.rx}" ry="${C.ry}"/>`;
    const globes = SECTIONS.map(([name, size], i) => {
      const a = ((ANG0 + i * 72) * Math.PI) / 180;
      const x = C.x + C.rx * Math.cos(a), y = C.y + C.ry * Math.sin(a);
      const r = size * 80 * (1 + 0.3 * Math.sin(a));
      // a few strokes on the side away from the light, as on the plates
      let d = "";
      for (let o = r * 0.4; o < r * 0.95; o += 7) {
        const half = Math.sqrt(r * r - o * o), ux = 0.646, uy = 0.763;
        const mx = x + ux * o, my = y + uy * o;
        d += `M${P(mx + uy * half)} ${P(my - ux * half)}L${P(mx - uy * half)} ${P(my + ux * half)}`;
      }
      return `<g class="gl" id="s09-g${i}"><circle pathLength="100" cx="${P(x)}" cy="${P(y)}" r="${P(r)}"/><path d="${d}"/><text id="s09-n${i}" x="${P(x)}" y="${P(y - r - 16)}" text-anchor="middle">${name.toUpperCase()}</text></g>`;
    }).join("");
    const globe = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/></svg>`;
    return `<svg class="orb" id="s09-orb" viewBox="0 0 1920 1080" width="1920" height="1080">${ring}${globes}</svg>
<div class="mk" id="s09-mk">${MARK()}</div>
<div class="wm" id="s09-wm"><svg viewBox="0 0 1920 170"><text x="960" y="146" text-anchor="middle">XO Labs</text></svg></div>
<div class="tag" id="s09-tag">Workspaces for AI agents.</div>
<div class="url" id="s09-url">${globe}exp-xo-orbit-xo-gs1yjdo.dev.apps.hello-xo.nl</div>
<div class="hint" id="s09-hint">DRAG TO EXPLORE · CLICK A GLOBE</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the ring, then the globes one by one on "Five globes", their names on "sections"
    k.draw([$("#s09-orb .ring")], S + 0.1, 1.8, 0, "power2.inOut");
    tl.fromTo($("#s09-orb"), { scale: 1.04, transformOrigin: "50% 46%" }, { scale: 1, duration: T, ease: "power1.out" }, S);
    const five = k.word(seg, "Five") - 0.1;
    for (let i = 0; i < 5; i++) {
      const g = $("#s09-g" + i);
      k.draw([g.querySelector("circle")], five + i * 0.12, 0.55, 0, "power2.out");
      tl.fromTo(g.querySelector("circle"), { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.4, ease: "none" }, five + 0.15 + i * 0.12);
      tl.fromTo(g.querySelector("path"), { opacity: 0 }, { opacity: 0.6, duration: 0.5, ease: "none" }, five + 0.3 + i * 0.12);
      tl.fromTo(g.querySelector("text"), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, k.word(seg, "sections") - 0.1 + i * 0.08);
    }
    k.counter(S + 0.3, "GLOBES", 0, 0.01);
    k.counter(five, "GLOBES", 5, 0.8);
    // the mark and the name on "XO"
    const xo = k.word(seg, "XO");
    k.draw(Array.from($("#s09-mk").querySelectorAll("polyline")), xo - 0.35, 0.7, 0.3, "power2.inOut");
    const text = $("#s09-wm text");
    tl.fromTo(text, { strokeDashoffset: 2400, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, xo - 0.25);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, xo + 0.7);
    tl.fromTo($("#s09-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, xo - 0.25);
    k.rise($("#s09-tag"), k.word(seg, "workspaces") - 0.12, { y: 14, dur: 0.8 });
    const d = k.word(seg, "Drag");
    tl.fromTo($("#s09-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, d - 0.2);
    k.fade($("#s09-hint"), d + 0.3, 0.6);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("XO") - 0.3, vol: 0.14 }, { name: "seal", at: ctx.word("Drag") - 0.15, vol: 0.2 }];
  },
};
