// 16 · At home, the shelf starts empty. The burning map of the last frame shrinks onto the screen of
// a laptop at home. Anyone can copy the file and the open code it points to. Then the shutter of
// Chrome's own shelf comes down, by invitation; the shelf on the wall at home has only empty places.

import { look, only } from "./_look.mjs";
import { map, marks } from "./_map.mjs";
import { H16, LAP, MINI, WALL } from "../../assets/plates/src/home-geo.mjs";

export default {
  id: "16",
  css: `${look("#s16")}
#s16 .plate-svg .light { fill: color-mix(in oklab, var(--ink) 7%, transparent); }
#s16 .plate-svg .K-rays { color: var(--muted); }
#s16 .plate-svg .K-holes { color: var(--muted); }
#s16 .K-holes .gone { stroke-dasharray: 2.4 3.2; }
#s16 .mini { position: absolute; left: ${map.x}px; top: ${map.y}px; width: ${map.w}px; height: ${map.h}px; transform-origin: 0 0; }
#s16 .mini img { position: absolute; left: 0; top: 0; width: ${map.w}px; height: ${map.h}px; display: block; }
#s16 .yb { left: ${LAP.x + 34 * LAP.s}px; width: ${232 * LAP.s}px; top: ${LAP.y + 34}px; text-align: center; font-size: 30px; line-height: 34px; color: var(--ink); }
#s16 .open { left: 1160px; top: 606px; font-size: 18px; letter-spacing: 1.8px; }
#s16 .ys { left: ${WALL.x - 6}px; top: 206px; font-size: 18px; letter-spacing: 1.8px; color: var(--link); }
#s16 .sg { left: ${H16.x - 8}px; top: ${H16.y - 98}px; width: ${H16.w + 16}px; text-align: center; font-size: 17px; letter-spacing: 1.5px; line-height: 46px; }
#s16 .shut { position: absolute; overflow: hidden; left: ${H16.x}px; top: ${H16.y}px; width: ${H16.w}px; height: ${H16.h}px; }
#s16 .shut svg { position: absolute; left: 0; top: 0; color: var(--ink); }
#s16 .inv { position: absolute; left: ${H16.x + 62}px; top: ${H16.y + 118}px; width: 276px; height: 92px; box-sizing: border-box; border: 2px solid var(--ink); background: var(--bg); text-align: center; font: var(--display-w) 50px/82px var(--display); color: var(--ink); white-space: nowrap; }
#s16 .qt { left: 1160px; width: 580px; text-align: center; top: 694px; font-size: 29px; }
#s16 .src { left: 1160px; width: 580px; text-align: center; top: 738px; font-size: 17px; letter-spacing: 1.5px; }
#s16 .own { left: 1160px; width: 580px; text-align: center; top: 800px; font: var(--display-w) 42px/1.1 var(--display); color: var(--link); }
`,
  html(ctx) {
    const part = (...keys) => only(ctx, "home", keys);
    const slats = Array.from({ length: 22 }, (_, i) => `<path class="surf" d="M0 ${i * 15 + 0.8}H${H16.w}V${i * 15 + 15.8}H0Z"/>`).join("");
    return `<div class="pl">${part("glow", "pane", "wall", "holes", "table", "rays", "lamp", "laptop")}</div>
<div class="mini" id="s16-map" data-x="${MINI.x - map.x}" data-y="${MINI.y - map.y}" data-s="${MINI.s.toFixed(5)}">${marks("base-night", "s16-base")}${marks("burnt", "s16-burnt")}</div>
<div class="nt yb" id="s16-yb">your first build</div>
<div class="pl" id="s16-theirs">${part("file", "wires", "repo")}</div>
<div class="pl">${part("fileCopy", "codeCopy")}</div>
<div class="sm open" id="s16-open">CHROMIUM'S FILE AND CODE: OPEN TO ALL</div>
<div class="pl" id="s16-in">${part("in")}</div>
<div class="shut" data-layout-allow-overflow><svg id="s16-sh" width="${H16.w}" height="${H16.h}" viewBox="0 0 ${H16.w} ${H16.h}" fill="none" stroke="currentColor" stroke-width="1.4">${slats}<path d="M${H16.w / 2 - 26} ${H16.h - 9}H${H16.w / 2 + 26}" stroke-width="4"/></svg></div>
<div class="pl">${part("front")}</div>
<div class="sm sg" id="s16-sg">CHROME'S SHELF</div>
<div class="inv" id="s16-inv">by invitation</div>
<div class="nt qt" id="s16-qt">"We do not guarantee when you will be invited."</div>
<div class="sm src" id="s16-src">CHROMIUM'S BUILD INSTRUCTIONS</div>
<div class="sm ys" id="s16-ys">YOUR SHELF</div>
<div class="nt own" id="s16-own">Anyone can run a shelf of their own.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), g = (key) => $(".K-" + key);
    const show = (key, at, dur) => tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: dur ?? 0.2, ease: "none" }, at);
    const draw = (key, at, dur, spread) => { show(key, at); k.draw(g(key), at, dur, spread); };
    const off = (els, at, dur) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: dur ?? 0.3, ease: "none", immediateRender: false }, at);
    // the map as the last frame left it goes home
    const m = $("#s16-map"), d = m.dataset;
    tl.fromTo(m, { x: 0, y: 0, scale: 1 }, { x: +d.x, y: +d.y, scale: +d.s, duration: 1.15, ease: "power3.inOut" }, S + 0.08);
    tl.fromTo($("#s16-base"), { opacity: 0.16 }, { opacity: 0.3, duration: 1, ease: "none" }, S + 0.2);
    draw("laptop", S + 0.3, 0.7, 0.4);
    draw("table", S + 0.35, 0.6, 0.3);
    draw("pane", S + 0.45, 0.6, 0.5);
    draw("lamp", S + 0.4, 0.5, 0.4);
    draw("wall", S + 0.6, 0.6, 0.3);
    show("rays", w("home") - 0.02, 0.1);
    k.draw(g("rays"), w("home") - 0.02, 0.35, 0.15);
    show("glow", w("home"), 0.4);
    k.rise($("#s16-yb"), w("first") - 0.1, { y: 8, dur: 0.4 });
    // what anyone can copy
    draw("file", S + 1.1, 0.7, 0.5);
    draw("wires", S + 1.7, 0.5, 0.2);
    tl.fromTo($$(".K-repo .r"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.07 }, S + 1.7);
    k.rise($("#s16-open"), S + 2.2, { y: 8, dur: 0.4 });
    const fly = (key, at, from) => {
      show(key, at, 0.08);
      tl.fromTo(g(key), { ...from, transformOrigin: "50% 50%" }, { x: 0, y: 0, scale: 1, duration: 0.85, ease: "power3.inOut" }, at);
    };
    fly("fileCopy", w("copy") - 0.15, { x: 448, y: -335, scale: 2.9 });
    fly("codeCopy", w("open") - 0.1, { x: 700, y: -340, scale: 1.2 });
    // Chrome's own shelf
    const b = w("But") - 0.15;
    off([$("#s16-theirs"), $("#s16-open")], b, 0.3);
    show("in", b + 0.3, 0.3);
    draw("front", b + 0.2, 0.6, 0.4);
    k.rise($("#s16-sg"), w("Chrome's") - 0.05, { y: 6, dur: 0.35 });
    const sh = $("#s16-sh");
    tl.fromTo(sh, { y: -336 }, { y: -336, duration: 0.01, ease: "none" }, S);
    tl.fromTo(sh, { y: -336 }, { y: 0, duration: 0.75, ease: "power2.inOut", immediateRender: false }, w("by") - 0.35);
    k.pop($("#s16-inv"), w("invitation") + 0.1, { from: 0.9, dur: 0.4 });
    k.rise($("#s16-qt"), w("invitation") + 0.35, { y: 8, dur: 0.45 });
    k.rise($("#s16-src"), w("invitation") + 0.55, { y: 8, dur: 0.45 });
    // yours has only places
    k.rise($("#s16-ys"), w("yours") - 0.1, { y: 6, dur: 0.35 });
    const h = $$(".K-holes .h"), t0 = w("yours") + 0.1, t1 = w("empty") + 0.1;
    show("holes", t0 - 0.1, 0.1);
    tl.fromTo(h, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: (t1 - t0) / h.length }, t0);
    k.rise($("#s16-own"), w("yours") + 0.25, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("copy"), vol: 0.18 }, { name: "page", at: ctx.word("open"), vol: 0.14 }, { name: "seal", at: ctx.word("by") + 0.35, vol: 0.22 }, { name: "tick", at: ctx.word("empty"), vol: 0.16 }];
  },
};
