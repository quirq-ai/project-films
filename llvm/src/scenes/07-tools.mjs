// 07 · One list for many languages. First why no chip knows these steps: one of the 33 goes to two
// real chips and is turned away at both. Then three languages, each through its own compiler, come
// out as the same kind of list (three real lines each, lab/out.txt step 13). The tools hang on one
// wall, built once and shared (tools.mjs), and the frame round the lists and the tools is LLVM.

import { box, inkCss, keyedCss } from "./_mount.mjs";
import { FIRST, LANGS, SAME } from "./_lab.mjs";
import { listCss, listHtml, rowsOf } from "./_list.mjs";
import { MOUNT, ROWS as RW, SHEET, WALL } from "../../assets/plates/src/tools-geo.mjs";

const M = { ...MOUNT, w: 1600 * MOUNT.s, h: 1000 * MOUNT.s };
const sx = (x) => +(M.x + x * M.s).toFixed(1), sy = (y) => +(M.y + y * M.s).toFixed(1);
const L = { x: 120, y: 234, w: 600, pitch: 17.6, font: 15, gut: 46 };
const STEPS = rowsOf(FIRST).map((r) => ({ ...r, block: "" }));
const ADD = STEPS.findIndex((r) => r.text.startsWith("%add = add"));
const GOES = [{ y: sy(262) }, { y: sy(652) }]; // the middles of the two chips
const TILE = { x: 884, w: 440, h: 62 };

export default {
  id: "07",
  css: `${keyedCss("#s07")}${listCss("#s07", L)}${inkCss("#s07 .ov")}
#s07 .pw { position: absolute; ${box(M)}; }
#s07 .plate-tools [class*="K-u"], #s07 .plate-tools .K-da, #s07 .plate-tools .K-db { color: var(--ink2); }
#s07 .plate-tools .K-bus, #s07 .plate-tools .K-frame { color: var(--link); }
#s07 .plate-tools .K-frame text { fill: var(--link); }
#s07 .plate-tools .K .serif-i { fill: var(--ink2); }
#s07 .tl { position: absolute; left: ${TILE.x}px; width: ${TILE.w}px; height: ${TILE.h}px; margin-top: ${-TILE.h / 2}px; box-sizing: border-box; border: 2.4px solid var(--ink); border-radius: 8px; background: var(--surface); display: grid; place-items: center; font: 500 26px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; transform-origin: 0 50%; }
#s07 .band { position: absolute; left: ${L.x + 2}px; top: ${(L.y + ADD * L.pitch).toFixed(1)}px; width: ${L.w - 4}px; height: ${L.pitch}px; background: color-mix(in oklab, var(--link) 18%, transparent); }
#s07 .ln { position: absolute; left: 120px; width: 440px; height: ${(RW[0].h * M.s).toFixed(1)}px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 10px; background: var(--surface); padding: 20px 24px; }
#s07 .ln b { display: block; font: var(--display-w) 52px/1 var(--display); color: var(--ink); }
#s07 .ln code { position: absolute; left: 24px; bottom: 20px; font: 400 22px/29px "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; color: var(--ink); }
#s07 .sh { position: absolute; left: ${sx(SHEET.x)}px; width: ${(SHEET.w * M.s).toFixed(1)}px; height: ${(RW[0].h * M.s).toFixed(1)}px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 10px; background: var(--surface); padding: 18px 0; }
#s07 .sh div { height: 40px; font: 400 18.5px/40px "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; color: var(--ink); padding-left: 46px; position: relative; }
#s07 .sh i { position: absolute; left: 0; width: 33px; text-align: right; font: 400 15px/40px "JetBrains Mono", monospace; color: var(--muted); }
#s07 .sh em { font-style: normal; position: relative; display: inline-block; height: 32px; line-height: 32px; }
#s07 .sh em::before { content: ""; position: absolute; inset: 0 -5px; border-radius: 5px; background: color-mix(in oklab, var(--link) 18%, transparent); transform: scaleX(var(--on, 0)); transform-origin: 0 50%; }
#s07 .sh em span { position: relative; }
#s07 .cn { position: absolute; left: 550px; width: 112px; text-align: center; font: 500 19px/1 "JetBrains Mono", monospace; color: var(--ink2); }
#s07 .on { position: absolute; left: ${sx(WALL.x)}px; width: ${(WALL.w * M.s).toFixed(1)}px; top: 290px; text-align: center; font: italic var(--serif-w) 37px/1 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const p = `pathLength="100"`, mid = (i) => sy(RW[i].y + RW[i].h / 2);
    const tile = (i) => `<div class="tl" id="s07-tl${i}" style="top:${GOES[i].y}px" data-y="${(L.y + (ADD + 0.5) * L.pitch - GOES[i].y).toFixed(1)}">${ctx.esc(STEPS[ADD].text)}</div>`;
    const card = (l, i) => `<div class="ln" id="s07-ln${i}" style="top:${sy(RW[i].y)}px"><b>${l.name}</b><code>${l.code.map(ctx.esc).join("\n")}</code></div>`;
    const sheet = (l, i) => `<div class="sh" id="s07-sh${i}" style="top:${sy(RW[i].y)}px">${l.rows.map((r, j) => `<div id="s07-l${i}${j}"><i>${r.n}</i>${r.text.endsWith(SAME) ? `${ctx.esc(r.text.slice(0, -SAME.length))}<em class="sm"><span>${ctx.esc(SAME)}</span></em>` : ctx.esc(r.text)}</div>`).join("")}</div>`;
    return `${ctx.fig(5, "LOCAL RUN · APPLE CLANG 17, SWIFTC 6.1.2, RUSTC 1.98.1 · ARM64 · OPTIMIZED")}
<div class="pw" id="s07-pw">${ctx.plate("tools")}</div>
<div id="s07-l33">${listHtml(ctx, "s07", STEPS, L)}<div class="band" id="s07-band" data-layout-ignore></div></div>
${tile(0)}${tile(1)}
<svg class="ov" viewBox="0 0 1920 1080">
<g id="s07-xs">${GOES.map(({ y }, i) => `<path ${p} class="a" id="s07-x${i}" d="M1346 ${y - 25}L1396 ${y + 25}M1396 ${y - 25}L1346 ${y + 25}"/>`).join("")}</g>
${LANGS.map((_, i) => `<path ${p} id="s07-ar${i}" d="M572 ${mid(i)}H674M661 ${mid(i) - 7}L674 ${mid(i)}L661 ${mid(i) + 7}"/>`).join("")}
</svg>
${LANGS.map(card).join("")}${LANGS.map((l, i) => `<div class="cn" id="s07-cn${i}" style="top:${mid(i) - 34}px">${l.tool}</div>`).join("")}
${LANGS.map(sheet).join("")}
<div class="on" id="s07-on">built once, for every list</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-tools");
    const shapes = (key) => Array.from(svg.querySelectorAll(".K-" + key + " path,.K-" + key + " rect,.K-" + key + " circle,.K-" + key + " ellipse"));
    const texts = (key) => Array.from(svg.querySelectorAll(".K-" + key + " text"));
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo(svg.querySelector(".L-con"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    // one of the 33 steps, at two real chips
    tl.fromTo($("#s07-l33"), { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, S);
    ["a", "b"].forEach((c, i) => {
      k.draw(shapes("c" + c), S + 0.1 + i * 0.12, 0.7, 0.5);
      k.draw(shapes("d" + c), S + 0.35 + i * 0.12, 0.6, 0.5);
      tl.fromTo(texts("c" + c), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.6 + i * 0.12);
    });
    tl.fromTo($("#s07-band"), { scaleX: 0, transformOrigin: "0 50%" }, { scaleX: 1, duration: 0.35, ease: "power2.out" }, w("No") - 0.1);
    [w("chip") - 0.15, w("knows") + 0.1].forEach((t, i) => {
      const tile = $("#s07-tl" + i);
      tl.fromTo(tile, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, t);
      tl.fromTo(tile, { x: 166 - 884 - 18 * 0.58, y: +tile.dataset.y, scale: 0.58 }, { x: 0, y: 0, scale: 1, duration: 0.6, ease: "power3.inOut" }, t);
      k.draw([$("#s07-x" + i)], t + 0.58, 0.28, 0, "power2.out");
      tl.fromTo(tile, { x: 0 }, { x: -12, duration: 0.2, ease: "power2.out", immediateRender: false }, t + 0.6);
    });
    const out = w("purpose") + 0.4;
    const first = [$("#s07-l33"), $("#s07-tl0"), $("#s07-tl1"), $("#s07-xs"), ...["ca", "cb", "da", "db"].map((g) => svg.querySelector(".K-" + g))];
    tl.fromTo(first, { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, out);
    // three languages, three compilers, one kind of list: C's row is known by now, the other two wait
    const come = [w("Languages") - 0.2, w("Swift") - 0.15, w("Rust") - 0.15], fill = [w("Languages") + 0.25, w("become") - 0.1, w("become") + 0.08];
    come.forEach((t, i) => {
      k.rise($("#s07-ln" + i), t, { y: 18, dur: 0.5 });
      tl.fromTo($("#s07-sh" + i), { opacity: 0, x: -22 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, t + 0.18);
      k.draw([$("#s07-ar" + i)], fill[i], 0.35, 0);
      tl.fromTo($("#s07-cn" + i), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, fill[i] + 0.1);
      [0, 1, 2].forEach((j) => tl.fromTo($("#s07-l" + i + j), { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.25, ease: "power2.out" }, fill[i] + 0.25 + j * 0.1));
    });
    tl.fromTo(svg.querySelector(".L-con"), { opacity: 0 }, { opacity: 0.42, duration: 0.6, ease: "none", immediateRender: false }, w("Languages") - 0.1);
    tl.fromTo($$(".sm"), { "--on": 0 }, { "--on": 1, duration: 0.45, ease: "power2.out", stagger: 0.07 }, w("kind"));
    tl.fromTo($$(".sm span"), { color: "var(--ink)" }, { color: "var(--link)", duration: 0.3, ease: "none", stagger: 0.07 }, w("kind"));
    // one wall of tools
    for (let i = 0; i < 6; i++) {
      const a = w("tools") - 0.1 + i * 0.2;
      k.draw(shapes("t" + i), a, 0.55, 0.3);
      k.draw(shapes("u" + i), a + 0.2, 0.45, 0.3);
      tl.fromTo(texts("t" + i), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.08 }, a + 0.3);
    }
    k.draw(shapes("bus"), w("only") - 0.1, 0.45, 0.3);
    k.rise($("#s07-on"), w("built") - 0.1, { y: 10, dur: 0.5 });
    // and the name of it all
    tl.fromTo([$("#s07-sh0"), $("#s07-sh1"), $("#s07-sh2")], { y: 0 }, { y: -7, duration: 0.2, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, w("list", 1) - 0.05);
    for (let i = 0; i < 6; i++) tl.fromTo([svg.querySelector(".K-t" + i), svg.querySelector(".K-u" + i)], { y: 0 }, { y: -7, duration: 0.2, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, w("tools", 1) - 0.05);
    k.draw(shapes("frame"), w("are", 1) - 0.2, 0.95, 0, "power2.inOut");
    tl.fromTo(texts("frame"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, w("LLVM") - 0.1);
    tl.fromTo([0, 1, 2].flatMap((i) => [$("#s07-ln" + i), $("#s07-cn" + i)]), { opacity: 1 }, { opacity: 0.55, duration: 0.5, ease: "none", immediateRender: false }, w("called"));
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("knows"), vol: 0.22 },
      { name: "tick", at: ctx.word("steps") + 0.1, vol: 0.22 },
      { name: "keys", at: ctx.word("become"), vol: 0.2 },
      { name: "pencil", at: ctx.word("tools"), vol: 0.2 },
      { name: "bell", at: ctx.word("LLVM"), vol: 0.22 },
    ];
  },
};
