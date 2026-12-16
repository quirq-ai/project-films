// 06 · One search, one table (FIG. 4). The folders are the same at every visit, so the search through
// them is done once: "find" is the first card to cross the line. Then the command build walks through
// the files and writes the table, with the rows of the lab's own build.

import { strip, stripCss, lens, lensCss, withKit } from "./_parts.mjs";
import { APP, STARS, NAME, TONIGHT, SHEETS, MID } from "../../assets/plates/src/tree-geo.mjs";

const M = { x: 160, y: 100 };
const at = ([x, y]) => [x + M.x, y + M.y];
const TB = { x: 960, y: 290, w: 850, head: 50, row: 94 };
const ROWS = [
  { key: "list", a: "/", re: "^/(?:/)?$", file: "app/page.js" },
  { key: "tonight", a: "/stars/tonight", re: "^/stars/tonight(?:/)?$", file: "app/stars/tonight/page.js" },
  { key: "name", a: "/stars/[name]", re: "^/stars/([^/]+?)(?:/)?$", file: "app/stars/[name]/page.js" },
];
// the same folders, small: one for each visit
const Z = 0.335, MINI = [0, 1, 2].map((i) => ({ x: 966 + i * 293, y: 366 }));
const fold = ({ x, y, w, h, tab = 150, th = 46 }) => `M${x} ${y}H${x + tab - 4}L${x + tab + 22} ${y + th}H${x + w}V${y + h}H${x}Z`;
const leaf = ({ x, y, w, h }) => `M${x} ${y}H${x + w * 0.72}L${x + w} ${y + w * 0.28}V${y + h}H${x}Z`;
const mini = (i) => `<svg class="mn" id="s06-m${i}" style="left:${MINI[i].x}px;top:${MINI[i].y}px" viewBox="${APP.x - 8} ${APP.y - 8} ${APP.w + 16} ${APP.h + 16}"><path class="fi" d="${fold(APP)}"/><path d="${[STARS, NAME, TONIGHT].map(fold).join("")}"/><path class="sh" d="${Object.values(SHEETS).map(leaf).join("")}"/></svg>`;
const miniAt = (i) => [MINI[i].x + (SHEETS.name.x + 54 - APP.x + 8) * Z, MINI[i].y + (SHEETS.name.y + 66 - APP.y + 8) * Z];

export default {
  id: "06",
  css: `${stripCss("#s06")}${lensCss("#s06")}
#s06 .pw { position: absolute; left: ${M.x}px; top: ${M.y}px; width: 1600px; height: 1000px; }
#s06 .plate-svg .K { color: var(--ink); }
#s06 .plate-svg .K text { fill: currentColor; }
#s06 .plate-svg .K-ghost { display: none; }
#s06 .ttl { position: absolute; left: 122px; top: 212px; font: italic var(--serif-w) 36px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s06 .lit { position: absolute; border: 4px solid var(--link); border-radius: 6px; background: color-mix(in oklab, var(--link) 14%, transparent); }
#s06 .fly { position: absolute; width: 44px; height: 54px; border: 2.6px solid var(--link); border-radius: 4px; background: color-mix(in oklab, var(--link) 16%, var(--surface)); }
#s06 .mn { position: absolute; width: ${Math.round((APP.w + 16) * Z)}px; height: ${Math.round((APP.h + 16) * Z)}px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 6; stroke-linejoin: round; }
#s06 .mn .fi { fill: var(--surface); }
#s06 .mn .sh { stroke: var(--ink2); stroke-width: 5; fill: var(--bg); }
#s06 .vn { position: absolute; width: 265px; text-align: center; top: 534px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); }
#s06 .eq { position: absolute; width: 30px; top: 414px; text-align: center; font: 600 44px/1 "JetBrains Mono", monospace; color: var(--link); }
#s06 .cmd { position: absolute; left: ${TB.x}px; top: 204px; width: ${TB.w}px; height: 62px; border: 2.4px solid var(--ink); border-radius: 12px; background: var(--ink); color: var(--bg); display: flex; align-items: center; justify-content: space-between; padding: 0 28px; }
#s06 .cmd .c1 { font: 500 31px/1 "JetBrains Mono", monospace; white-space: nowrap; }
#s06 .cmd .c1 span { display: inline-block; white-space: pre; }
#s06 .cmd .c2 { font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: color-mix(in oklab, var(--bg) 76%, var(--ink)); white-space: nowrap; }
#s06 .tb { position: absolute; left: ${TB.x}px; top: ${TB.y}px; width: ${TB.w}px; height: ${TB.head + 3 * TB.row + 64}px; border: 2.4px solid var(--ink); border-radius: 12px; background: var(--surface); overflow: hidden; box-shadow: 0 30px 60px -38px rgba(28,27,24,.45); }
#s06 .tb .h { position: absolute; left: 0; right: 0; top: 0; height: ${TB.head}px; border-bottom: 2px solid var(--ink); background: var(--bg); font: 600 18px/${TB.head - 2}px "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); }
#s06 .tb .h span { position: absolute; top: 0; white-space: nowrap; }
#s06 .tb .col { position: absolute; top: ${TB.head}px; height: ${3 * TB.row}px; background: color-mix(in oklab, var(--link) 12%, transparent); }
#s06 .tr { position: absolute; left: 0; right: 0; height: ${TB.row}px; border-bottom: 1.5px solid var(--line); }
#s06 .tr b { position: absolute; left: 26px; top: 16px; font: 600 31px/1 "JetBrains Mono", monospace; letter-spacing: -0.4px; color: var(--ink); white-space: nowrap; }
#s06 .tr em { position: absolute; left: 27px; top: 58px; font: 400 18px/1 "JetBrains Mono", monospace; color: var(--muted); white-space: nowrap; }
#s06 .tr u { position: absolute; left: 330px; top: 24px; width: 70px; height: 46px; text-decoration: none; }
#s06 .tr u svg { width: 70px; height: 46px; fill: none; stroke: var(--link); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
#s06 .tr span { position: absolute; left: 430px; top: 34px; font: 500 25px/1 "JetBrains Mono", monospace; letter-spacing: -0.4px; color: var(--ink); white-space: nowrap; }
#s06 .tf { position: absolute; left: 27px; right: 27px; bottom: 0; height: 62px; display: flex; align-items: center; justify-content: space-between; font: 400 17px/1 "JetBrains Mono", monospace; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const lit = (k, s) => `<div class="lit" id="s06-l-${k}" style="left:${s.x + M.x - 4}px;top:${s.y + M.y - 4}px;width:${s.w + 8}px;height:${s.h + 8}px"></div>`;
    const typed = Array.from("next build").map((c) => `<span class="ty">${c === " " ? "&nbsp;" : c}</span>`).join("");
    return `${ctx.fig(4, "LOCAL RUN · NEXT.JS 16.5.1 · THE BUILD")}
<div class="pw">${ctx.plate("tree")}</div>
<div class="ttl" id="s06-ttl">the star guide's folders</div>
${lit("list", SHEETS.list)}${lit("name", SHEETS.name)}${lit("tonight", SHEETS.tonight)}
<div id="s06-mw">${[0, 1, 2].map(mini).join("")}
${["one visit", "the next", "and the next"].map((t, i) => `<div class="vn" id="s06-v${i}" style="left:${MINI[i].x}px">${t}</div>`).join("")}
${[0, 1].map((i) => `<div class="eq" id="s06-e${i}" style="left:${MINI[i].x + 264}px">=</div>`).join("")}</div>
${[0, 1, 2].map((i) => lens(`s06-z${i}`, ...miniAt(i).map(Math.round), 96)).join("")}
<div class="cmd" id="s06-cmd"><div class="c1">$ ${typed}</div><div class="c2">BEFORE THE SITE OPENS</div></div>
<div class="tb" id="s06-tb"><div class="col" id="s06-ca" style="left:0;width:330px"></div><div class="col" id="s06-cb" style="left:404px;width:446px"></div>
<div class="h"><span style="left:27px">ADDRESS</span><span style="left:430px">PAGE</span></div>
${ROWS.map((r, i) => `<div class="tr" id="s06-r${i}" style="top:${TB.head + i * TB.row}px"><b>${r.a}</b><em>${r.re}</em><u><svg viewBox="0 0 70 46"><path d="M4 23H62M50 12L62 23L50 34"/></svg></u><span>${r.file}</span></div>`).join("")}
<div class="tf" id="s06-tf"><span>and its own two: /_not-found, /_global-error</span><span>routes-manifest.json</span></div></div>
${ROWS.map((r, i) => `<div class="fly" id="s06-f${i}" style="left:${TB.x + 430 - 60}px;top:${TB.y + TB.head + i * TB.row + 20}px"></div>`).join("")}
${lens("s06-lens", ...at(MID.list))}
${strip("s06", { left: ["find"], right: ["ask", "make", "send", "show"], moved: ["find"] })}`;
  },
  motion: withKit("s06", function (tl, S, T, k, seg, el, h) {
    const { $, $$, id, w } = h, L = "STEPS AFTER THE CLICK";
    const K = (key) => $$(`.K-${key} path, .K-${key} line, .K-${key} rect`), X = (key) => $$(`.K-${key} text`);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.counter(S, L, 5, 0.2);
    k.drawPlate($(".plate-svg"), S, T, { acc: false });
    // the folders, and the same folders at every visit
    k.rise(id("ttl"), S + 0.15, { y: 10, dur: 0.5 });
    ["app", "stars", "name", "tonight"].forEach((key, i) => k.draw(K(key), S + 0.05 + i * 0.14, 0.7, 0.3));
    ["list", "p-name", "p-tonight"].forEach((key, i) => { k.draw(K(key), S + 0.5 + i * 0.12, 0.5, 0.2); k.fade(X(key), S + 0.8 + i * 0.12, 0.25); });
    k.fade(X("tabs"), S + 0.65, 0.35);
    [0, 1, 2].forEach((i) => { k.rise(id("m" + i), S + 0.35 + i * 0.28, { y: 18, dur: 0.5 }); k.rise(id("v" + i), S + 0.6 + i * 0.28, { y: 8, dur: 0.4 }); });
    k.pop([id("e0"), id("e1")], w("change") - 0.1, { from: 0.4, stagger: 0.16 });
    // the finding: three searches that end at the same file, so one is enough, and it needs no visitor
    const f = w("finding"), once = w("once");
    [0, 1, 2].forEach((i) => {
      h.on(id("z" + i), f - 0.75 + i * 0.1, 0.12);
      tl.fromTo(id("z" + i), { x: -74, y: -62 }, { x: 0, y: 0, duration: 0.6, ease: "power2.inOut" }, f - 0.75 + i * 0.1);
    });
    h.cross("find", f);
    k.counter(f, L, 4, 0.4);
    [0, 1, 2].forEach((i) => {
      tl.fromTo(id("z" + i), { x: 0, scale: 1 }, { x: (1 - i) * 293, scale: i === 1 ? 1.3 : 1, duration: 0.5, ease: "power3.inOut", immediateRender: false }, once - 0.25);
      if (i !== 1) h.off(id("z" + i), once + 0.2, 0.06);
    });
    h.dim([id("m0"), id("m2")], once - 0.1, 1, 0.2, 0.35);
    h.off([id("v0"), id("v1"), id("v2"), id("e0"), id("e1")], once - 0.1, 0.3);
    // before the site opens: the command
    const open = w("opens");
    h.off(id("z1"), open - 0.35, 0.3);
    tl.fromTo(id("mw"), { opacity: 1, y: 0 }, { opacity: 0, y: 24, duration: 0.4, ease: "power2.in", immediateRender: false }, open - 0.35);
    k.rise(id("cmd"), w("site") + 0.1, { y: 14, dur: 0.5 });
    const ty = $$(".ty"), t0 = w("called") - 0.1;
    ty.forEach((c, i) => tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.02, ease: "none" }, t0 + i * 0.055));
    tl.fromTo(id("tb"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, w("opens") + 0.1);
    // it goes through them all
    const go = w("goes"), g = id("lens");
    h.on(g, go - 0.35, 0.12);
    h.glide(g, [[go - 0.35, -150, -70], [go - 0.05, 0, 0], [go + 0.12, 0, 0], [go + 0.4, 214, 54], [go + 0.52, 214, 54], [go + 0.8, 481, 54]]);
    h.on(id("l-list"), go, 0.1);
    h.on(id("l-name"), go + 0.4, 0.1);
    h.on(id("l-tonight"), go + 0.8, 0.1);
    h.off(g, go + 1.0, 0.2);
    // and writes the table, row by row
    const wr = w("writes");
    const rows = $$(".tr");
    rows.forEach((r, i) => {
      const t = wr + i * 0.34, fly = id("f" + i);
      const fx = fly.offsetLeft + 22, fy = fly.offsetTop + 27;
      const src = [id("l-list"), id("l-tonight"), id("l-name")][i];
      const dx = src.offsetLeft + src.offsetWidth / 2 - fx, dy = src.offsetTop + src.offsetHeight / 2 - fy;
      h.on(fly, t - 0.04, 0.05);
      tl.fromTo(fly, { x: dx, y: dy, scale: 1.8 }, { x: 0, y: 0, scale: 0.8, duration: 0.5, ease: "power3.inOut" }, t);
      h.off(fly, t + 0.46, 0.12);
      h.off(src, t + 0.1, 0.3);
      const row = [r.querySelector("b"), r.querySelector("em"), r.querySelector("u"), r.querySelector("span")];
      tl.fromTo(row, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.26, ease: "power2.out", stagger: 0.06 }, t + 0.34);
    });
    k.fade(id("tf"), wr + 1.2, 0.3);
    // this address, that page
    h.on(id("ca"), w("this") - 0.05, 0.2);
    h.off(id("ca"), w("that") - 0.1, 0.3);
    h.on(id("cb"), w("that") - 0.05, 0.2);
  }),
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.16 }, { name: "tick", at: ctx.word("finding") + 0.9, vol: 0.24 }, { name: "keys", at: ctx.word("called") - 0.05, vol: 0.2 }, { name: "tick", at: ctx.word("goes"), vol: 0.14 }, { name: "page", at: ctx.word("writes"), vol: 0.2 }];
  },
};
