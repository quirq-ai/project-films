// 15 · A new compiler changes every name. The same map, at night. The compiler has an entry in the
// file too. When only that entry changed, on 11 December 2026, 73,418 of 82,000 files had to be
// compiled: they light up in the order that build finished them (24 pictures, one after another).

import { look } from "./_look.mjs";
import { map, mapCss, mapHtml, marks } from "./_map.mjs";
import { ENTRY } from "../../assets/plates/src/compile-geo.mjs";

const OLD = "clang-llvmorg-24-init-22876-g87a9299d-3", NEW = "clang-llvmorg-24-init-25692-g7a561a61-1";
const row = (n) => ENTRY.y + 7 + ENTRY.row * n;
const line = (v) => `'object_name': 'Linux_x64/<b>${v}</b>.tar.xz',`;

export default {
  id: "15",
  css: `${look("#s15")}${mapCss("#s15")}
#s15 .ln { position: absolute; left: ${ENTRY.x + 52}px; height: ${ENTRY.row}px; font: 400 18px/${ENTRY.row}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--link); white-space: pre; }
#s15 .ln b { font-weight: 700; }
#s15 .dead { color: var(--muted); }
#s15 .sign { position: absolute; left: ${ENTRY.x + 24}px; font: 700 24px/${ENTRY.row}px "JetBrains Mono", monospace; }
#s15 .cut { position: absolute; left: ${ENTRY.x + 52 + 26 * 10.8}px; top: ${row(0) + ENTRY.row / 2 - 1}px; width: ${39 * 10.8}px; height: 2.6px; background: var(--ink); }
#s15 .n { left: 1030px; top: 198px; font-size: 106px; color: var(--link); }
#s15 .cp { font-size: 17px; letter-spacing: 0.6px; line-height: 23px; }
#s15 .lab { font-size: 17px; letter-spacing: 1.5px; }
#s15 .all .plot { stroke: var(--link); stroke-width: 1.8; }
#s15 .mine, #s15 .tint { display: none; }
#s15 .map .pn.blue { color: var(--ink2); font-weight: 500; }
`,
  html(ctx) {
    const burn = map.slices.map((_, i) => `<img class="marks slice" src="assets/map/burn-${String(i).padStart(2, "0")}.png" alt="">`).join("");
    const all = map.plots.map((p) => `<rect class="plot" x="${p.x - 3}" y="${p.y - (p.head ? 0 : 3)}" width="${p.w + 6}" height="${p.h + (p.head ? 3 : 6)}"/>`).join("");
    return `${mapHtml("s15-map", marks("base-night", "s15-marks") + burn, `<g class="all">${all}</g>`)}
<div class="pl">${ctx.plate("entry")}</div>
<div class="ln" id="s15-old" style="top:${row(0)}px">${line(OLD)}</div><div class="ln dead" id="s15-dead" style="top:${row(0)}px" data-layout-allow-overlap>${line(OLD)}</div>
<div class="cut" id="s15-cut"></div><div class="sign" id="s15-minus" style="top:${row(0)}px;color:var(--muted)">-</div>
<div class="ln" id="s15-new" style="top:${row(1)}px">${line(NEW)}</div><div class="sign bl" id="s15-plus" style="top:${row(1)}px">+</div>
<div class="sm lab" id="s15-who" style="left:${ENTRY.x + 4}px;top:301px">THE COMPILER, IN THE SAME FILE</div>
<div class="sm lab" id="s15-day" style="left:${ENTRY.x + 4}px;top:301px;color:var(--ink)">TRIED ON 11 DEC 2026, TAKEN OUT AGAIN THE SAME DAY</div>
<div class="num n" id="s15-n" data-layout-allow-overlap data-slices="${map.slices.join(",")}">73,418</div>
<div class="sm lab" id="s15-of" style="left:1306px;top:211px">OF 82,000 FILES, COMPILED</div>
<div class="nt" id="s15-work" style="left:1306px;top:240px;font-size:23px;line-height:28px">58 hours of work, done in ten minutes by<br>other machines, up to 640 files at a time.</div>
<div class="sm cp" id="s15-fast" data-layout-allow-overlap style="left:1034px;top:309px">in the order they were finished, shown about 115 times faster</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), g = (key) => $(".K-" + key);
    const off = (els, at, dur) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: dur ?? 0.25, ease: "none", immediateRender: false }, at);
    // the map at night, quiet: every piece is still good
    tl.fromTo($("#s15-map"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S);
    tl.fromTo($("#s15-marks"), { opacity: 0 }, { opacity: 0.24, duration: 0.9, ease: "power1.out" }, S + 0.1);
    // the compiler has its entry in the same file
    tl.fromTo(g("strip"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, S + 0.1);
    k.draw(g("strip"), S + 0.1, 0.7, 0);
    tl.fromTo($("#s15-old"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.8, ease: "power2.inOut" }, w("file") - 0.1);
    k.rise($("#s15-who"), w("compiler") - 0.1, { y: 8, dur: 0.4 });
    // and it is part of every name: every plot answers
    const all = $$(".all .plot"), e = w("part") - 0.2;
    tl.fromTo(all, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out", stagger: 0.011 }, e);
    tl.fromTo($(".all"), { opacity: 1 }, { opacity: 0.3, duration: 0.9, ease: "sine.inOut" }, e + 1.5);
    // eight days later, one entry out, one in
    const c = w("entry") - 0.1, d = 0.5;
    tl.fromTo($("#s15-cut"), { scaleX: 0 }, { scaleX: 1, duration: d, ease: "power2.inOut", transformOrigin: "0% 50%" }, c);
    tl.fromTo($("#s15-dead"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: d, ease: "power2.inOut" }, c);
    off($("#s15-old"), c + d, 0.1);
    k.fade($("#s15-minus"), c, 0.2);
    k.fade($("#s15-plus"), c + d - 0.1, 0.2);
    tl.fromTo($("#s15-new"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.8, ease: "power2.inOut" }, c + d - 0.1);
    off($("#s15-who"), w("days") - 0.1, 0.2);
    k.rise($("#s15-day"), w("days") + 0.15, { y: 8, dur: 0.4 });
    // new compiler, new names: the map burns
    const b0 = w("new") - 0.05, b1 = w("compiled") + 0.25, sl = $$(".slice"), step = (b1 - b0) / sl.length;
    sl.forEach((s, i) => tl.fromTo(s, { opacity: 0 }, { opacity: 1, duration: step * 1.6, ease: "none" }, b0 + i * step));
    tl.fromTo($("#s15-marks"), { opacity: 0.24 }, { opacity: 0.16, duration: b1 - b0, ease: "none", immediateRender: false }, b0);
    const n = $("#s15-n"), parts = n.dataset.slices.split(",").map(Number), o = { v: 0 };
    const sum = (v) => {
      const i = Math.min(parts.length, Math.floor(v + 1e-6));
      let s = 0;
      for (let j = 0; j < i; j++) s += parts[j];
      return Math.round(s + (i < parts.length ? parts[i] * (1 - Math.pow(1 - (v - i), 3)) : 0)); // eased as the corner's counter is
    };
    n.textContent = "0";
    k.fade(n, b0 - 0.1, 0.25);
    tl.fromTo(o, { v: 0 }, { v: parts.length, duration: b1 - b0, ease: "none", onUpdate: () => (n.textContent = sum(o.v).toLocaleString("en-US")) }, b0);
    let sofar = 0;
    k.counter(c, "COMPILED", 0, 0.8); // a new build starts with nothing compiled
    parts.forEach((v, i) => k.counter(b0 + i * step, "COMPILED", (sofar += v), step));
    k.rise($("#s15-of"), b0 + 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s15-work"), b0 + 0.45, { y: 8, dur: 0.4 });
    k.rise($("#s15-fast"), b0 + 0.8, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("entry") - 0.1, vol: 0.2 }, { name: "seal", at: ctx.word("new"), vol: 0.22 }, { name: "tick", at: ctx.word("compiled") + 0.3, vol: 0.2 }];
  },
};
