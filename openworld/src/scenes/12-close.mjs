// 12 · Close. Dawn returns over the open's screenshot, a ghost this time. "Find all twelve":
// twelve beacon pins in a row; "five fireworks": five bursts over them, and the toast's own
// words quoted from scripts/main.gd:181-184 (a diagram and a quote, not the game's UI). The
// name draws its outline on "Open" and fills; the tagline lands on "island"; the repo's address
// arrives as the line ends (there is no live one), then the portfolio's credit (KayKit and
// Kenney, both CC0) and stillness while the music resolves. No maker credit: the README names
// none.

import { still } from "./_kit.mjs";

const M = { x: 330, y: 206, w: 1260 };

export default {
  id: "12",
  css: `
#s12 .ghost { position: absolute; inset: 0; filter: saturate(0.55); }
#s12 .ghost .mount { box-shadow: none; outline-color: transparent; }
#s12 .ghost .mount::before, #s12 .ghost .mount::after { display: none; }
#s12 .picto { position: absolute; left: 0; top: 0; overflow: visible; }
#s12 .picto .pin { stroke: var(--link); stroke-width: 2.4; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
#s12 .picto .burst { stroke: var(--link); stroke-width: 2.2; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
#s12 .quote { position: absolute; left: 0; right: 0; top: 452px; text-align: center; font: 400 22px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s12 .quote span { color: var(--muted); font-size: 15px; letter-spacing: 4px; margin-left: 18px; }
#s12 .wm { position: absolute; left: 0; right: 0; top: 186px; height: 300px; }
#s12 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s12 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 250px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s12 .tag { position: absolute; left: 0; right: 0; top: 510px; text-align: center; font: italic var(--serif-w) 46px/1.2 var(--serif); color: var(--ink2); }
#s12 .url { position: absolute; left: 50%; top: 628px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; padding: 13px 28px 13px 24px; border: 2px solid var(--link); border-radius: 999px; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); background: var(--surface); white-space: nowrap; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
#s12 .url svg { width: 24px; height: 24px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s12 .credit { position: absolute; left: 50%; top: 772px; transform: translateX(-50%); display: flex; align-items: baseline; gap: 16px; padding: 8px 24px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); white-space: nowrap; }
#s12 .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s12 .credit .name { font: italic var(--serif-w) 29px/1 var(--serif); color: var(--ink); }
`,
  html(ctx) {
    const m = still(ctx, { x: 0, y: 0, w: 1000, h: 563 }, M, { id: "s12-g" });
    // twelve pins in a row, five bursts over them
    const y0 = 380, dx = 60, x0 = 960 - (dx * 11) / 2;
    const pins = Array.from({ length: 12 }, (_, i) => {
      const x = x0 + i * dx;
      return `<path pathLength="100" class="pin" d="M${x} ${y0 - 11}V${y0 - 52}M${x - 9} ${y0}a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/>`;
    }).join("");
    const bursts = [1.5, 3.5, 5.5, 7.5, 9.5].map((p) => {
      const cx = x0 + p * dx, cy = 270;
      const rays = Array.from({ length: 10 }, (_, j) => {
        const a = (j / 10) * Math.PI * 2;
        return `M${(cx + 12 * Math.cos(a)).toFixed(1)} ${(cy + 12 * Math.sin(a)).toFixed(1)}L${(cx + 30 * Math.cos(a)).toFixed(1)} ${(cy + 30 * Math.sin(a)).toFixed(1)}`;
      }).join("");
      return `<path pathLength="100" class="burst" d="${rays}"/>`;
    }).join("");
    const git = `<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.4"/><circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="9" r="2.4"/><path d="M6 8.4v7.2M18 11.4c0 3.6-6 2.4-10.4 5"/></svg>`;
    return `<div class="ghost" id="s12-ghost">${m.html}</div>
<svg class="picto" id="s12-picto" viewBox="0 0 1920 1080" width="1920" height="1080"><g id="s12-pins">${pins}</g><g id="s12-bursts">${bursts}</g></svg>
<div class="quote" id="s12-quote" data-layout-allow-overlap>"All 12 beacons found!"<span data-layout-allow-overlap>main.gd · AND 5 FIREWORKS</span></div>
<div class="wm" id="s12-wm"><svg viewBox="0 0 1920 300"><text x="960" y="236" text-anchor="middle">Open World</text></svg></div>
<div class="tag" id="s12-tag">An island to explore, on foot or by truck.</div>
<div class="url" id="s12-url">${git}github.com/sharmasuraj0123/openworld</div>
<div class="credit" id="s12-credit"><span class="by">CREDIT</span><span class="name">Characters from the CC0 KayKit Adventurers pack; truck from Kenney's CC0 Starter Kit Racing.</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    // the open's screenshot returns as a ghost, drifting back
    tl.fromTo($("#s12-ghost"), { opacity: 0, scale: 1.1, transformOrigin: "50% 40%" }, { opacity: 0.075, scale: 1.04, duration: 2.2, ease: "power2.out" }, S);
    tl.fromTo($("#s12-ghost"), { scale: 1.04 }, { scale: 1, duration: Math.max(0.2, T - 2.2), ease: "none", immediateRender: false }, S + 2.2);
    const twelve = k.word(seg, "twelve");
    k.draw(Array.from(el.querySelectorAll("#s12-pins path")), twelve - 0.35, 0.5, 0.7, "power2.out");
    const five = k.word(seg, "five");
    k.draw(Array.from(el.querySelectorAll("#s12-bursts path")), five + 0.1, 0.45, 0.6, "expo.out");
    k.rise($("#s12-quote"), k.word(seg, "fireworks") - 0.1, { y: 10, dur: 0.6 });
    const open = k.word(seg, "Open");
    tl.fromTo([$("#s12-picto"), $("#s12-quote")], { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power1.in", immediateRender: false }, open - 0.6);
    const text = $("#s12-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut" }, open - 0.35);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.8, ease: "power1.inOut", immediateRender: false }, open + 0.6);
    tl.fromTo($("#s12-wm"), { scale: 1.04, y: 10 }, { scale: 1, y: 0, duration: 2.2, ease: "expo.out" }, open - 0.35);
    k.rise($("#s12-tag"), k.word(seg, "island") - 0.12, { y: 14, dur: 0.8 });
    const end = seg.voStart + seg.vo.duration;
    tl.fromTo($("#s12-url"), { opacity: 0, y: 16, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.7, ease: "power3.out" }, end - 0.1);
    tl.fromTo($("#s12-credit"), { opacity: 0, y: 12, xPercent: -50, x: 0 }, { opacity: 1, y: 0, xPercent: -50, x: 0, duration: 0.9, ease: "power2.out" }, end + 0.5);
  },
  sfx(ctx) {
    const end = ctx.seg.voStart + ctx.seg.vo.duration;
    return [
      { name: "tick", at: ctx.word("twelve") + 0.1, vol: 0.14 },
      { name: "pencil", at: ctx.word("Open") - 0.3, vol: 0.14 },
      { name: "seal", at: end + 0.55, vol: 0.22 },
    ];
  },
};
