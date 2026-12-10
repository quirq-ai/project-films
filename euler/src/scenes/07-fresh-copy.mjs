// 07 · A fresh copy. The local run (FACTS.md, The screens): the code at 30e24dc copied to a
// scratch folder, nothing set up or built, HOME pointed at an empty folder, Euler started on
// port 41713 and Home captured. On "nothing built" the Running count is ringed and the HUD falls
// to the same 0; on "Home stays up" the run's own two lines arrive at left; on "says what each
// app needs" Innernet's card line is quoted at left with a leader, and each card's line is
// underlined in the capture.

import { mount, source, SOURCE_CSS } from "./_mount.mjs";

// 1x pixels in local-home.png (1440 x 1000; the 2x file is mounted).
const CROP = { x: 120, y: 96, w: 1200, h: 904 };
const M = { x: 826, y: 200, w: 892 };
const METRIC = { x: 1000, y: 151, w: 78, h: 72 };
const LINES = [[163, 458], [555, 841], [947, 1241]]; // each card's "Run npm run build ..." line
const LY = 652; // just under those lines

export default {
  id: "07",
  css: `
${SOURCE_CSS("#s07")}
#s07 .term { position: absolute; left: 120px; top: 300px; padding: 22px 26px; background: var(--surface); border: 1.5px solid var(--line); border-radius: 14px; box-shadow: 0 18px 40px -26px rgba(28,27,24,.4); font: 400 19px/1.7 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s07 .term .p { color: var(--muted); }
#s07 .needs { position: absolute; left: 120px; top: 540px; }
#s07 .needs .st { display: flex; align-items: center; gap: 12px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); margin-bottom: 18px; }
#s07 .needs .st i { width: 10px; height: 10px; border-radius: 50%; background: #b4564c; }
#s07 .needs .q { font: 400 23px/1.55 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s07 .ov { position: absolute; left: 0; top: 0; overflow: visible; }
#s07 .ov rect, #s07 .ov path { fill: none; stroke: var(--link); stroke-width: 3; stroke-linecap: round; stroke-dasharray: 100 110; }
#s07 .lead { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#s07 .lead path { fill: none; stroke: var(--link); stroke-width: 2; stroke-linecap: round; stroke-dasharray: 100 110; }
#s07 .lead circle { fill: var(--link); }
`,
  html(ctx) {
    const s = M.w / CROP.w;
    const lx = (x) => +((x - CROP.x) * s).toFixed(1), ly = (y) => +((y - CROP.y) * s).toFixed(1);
    const h = Math.round(CROP.h * s);
    const ring = `<rect id="s07-ring" pathLength="100" x="${lx(METRIC.x)}" y="${ly(METRIC.y)}" width="${(METRIC.w * s).toFixed(1)}" height="${(METRIC.h * s).toFixed(1)}" rx="12"/>`;
    const unders = LINES.map(([a, b], i) => `<path class="s07-u" pathLength="100" d="M${lx(a)} ${ly(LY)}L${lx(b)} ${ly(LY)}"/>`).join("");
    const ov = `<svg class="ov" width="${M.w}" height="${h}" viewBox="0 0 ${M.w} ${h}">${ring}${unders}</svg>`;
    const m = mount(ctx, "local-home@2x.png", CROP, M, { id: "s07-m", extra: ov });
    const ex = m.X(LINES[0][0]) - 10, ey = m.Y(LY - 6);
    return `${source("s07-src", "LOCAL RUN", "30e24dc · 10 DEC 2026")}
<div class="term" id="s07-term"><div id="s07-t1"><span class="p">$</span> node bin/euler.mjs --port 41713</div><div id="s07-t2">Euler is ready at http://127.0.0.1:41713</div></div>
<div class="needs" id="s07-needs"><div class="st"><i></i>NEEDS ATTENTION</div><div class="q">Run npm run build -- --app innernet,<br>then start this app.</div></div>
<svg class="lead" viewBox="0 0 1920 1080"><path id="s07-lead" pathLength="100" d="M640 ${ey}C${(640 + ex) / 2} ${ey} ${(640 + ex) / 2} ${ey} ${ex} ${ey}"/><circle id="s07-dot" cx="${ex}" cy="${ey}" r="4.5"/></svg>
${m.html}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s07-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s07-m-cam"), { scale: 1, transformOrigin: "4% 60%" }, { scale: 1.035, duration: T, ease: "none" }, S);
    tl.fromTo($("#s07-src"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.15);
    const no = k.word(seg, "nothing");
    k.counter(no - 0.1, "RUNNING", 0, 0.8);
    k.draw([$("#s07-ring")], no - 0.1, 0.5, 0, "power2.inOut");
    k.rise($("#s07-term"), k.word(seg, "home") - 0.25, { y: 14, dur: 0.6 });
    tl.fromTo($("#s07-t2"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, k.word(seg, "up") - 0.15);
    const sy = k.word(seg, "says");
    k.rise($("#s07-needs"), sy - 0.15, { y: 14, dur: 0.6 });
    k.draw([$("#s07-lead")], sy + 0.15, 0.5, 0, "power2.inOut");
    k.pop($("#s07-dot"), sy + 0.55, { from: 0, dur: 0.3 });
    k.draw(Array.from(el.querySelectorAll(".s07-u")), k.word(seg, "each") - 0.15, 0.45, 0.4, "power2.inOut");
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("nothing") - 0.05, vol: 0.12 },
      { name: "keys", at: ctx.word("home") - 0.2, vol: 0.1 },
    ];
  },
};
