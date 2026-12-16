// 11 · The word torii, fifteen times. The two records as they are, read from lab/data/shore.json: 33
// details against 4. The word lights up fifteen times and the count runs with it; a photograph is
// linked, shown as an empty frame. None of that adds up to a drawing. The map goes through the list
// for a label its table has, and one line is left: building.

import fs from "node:fs";
import { keyCss, rowBox } from "./_key.mjs";
import { kitCss, tag } from "./_kit.mjs";

const REC = JSON.parse(fs.readFileSync(new URL("../../lab/data/shore.json", import.meta.url), "utf8")).records;
const details = (id) => Object.entries(REC.find((r) => r.id === id).tags).sort(([a], [b]) => (a < b ? -1 : 1));
const famous = details(555763409), road = details(7816444271);
const L = { x: 110, y: 204, w: 660, h: 668, top: 50, p: 18.5 }, C = { x: 800, w: 370 };
const IMG = famous.findIndex(([k]) => k === "image"), BLD = famous.findIndex(([k]) => k === "building");
const mid = (i) => L.y + L.top + (i + 0.5) * L.p;
const F = { x: C.x, y: 596, w: C.w, h: 276 };

// a long line is cut with dots; the picture's address is cut in its middle, so that its last part shows
const cut = (k, v) => (k === "image" ? `image=${v.slice(0, 30)}...${v.slice(v.indexOf("Itsuku"), v.indexOf("Torii") + 5)}...` : `${k}=${v}`.length > 66 ? `${k}=${v}`.slice(0, 63) + "..." : `${k}=${v}`);
const lit = (s) => s.replace(/torii/gi, (m) => `<b data-layout-allow-overlap>${m}<i data-layout-allow-overlap>${m}</i></b>`);

export default {
  id: "11",
  css: `${keyCss("#s11")}${kitCss("#s11")}
#s11 .rec { position: absolute; background: var(--surface); border: 2px solid var(--ink); box-sizing: border-box; overflow: hidden; }
#s11 .rec h4 { position: absolute; left: 20px; right: 20px; top: 16px; margin: 0; display: flex; justify-content: space-between; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--ink); white-space: nowrap; }
#s11 .l { position: absolute; left: 20px; font: 400 15.5px/${L.p}px "JetBrains Mono", Menlo, "Hiragino Sans", monospace; color: var(--ink2); white-space: pre; }
#s11 .l b { position: relative; font-weight: 400; }
#s11 .l i { position: absolute; left: 0; top: 1.7px; padding-right: 1px; line-height: 17px; font-style: normal; font-weight: 500; background: var(--link); color: var(--bg); }
#s11 .cmp { position: absolute; left: ${L.x + 8}px; top: ${L.y + L.top}px; width: ${L.w - 16}px; height: ${L.p}px; box-shadow: 0 0 0 2px var(--ink); }
#s11 .bar1 { position: absolute; left: ${L.x + 8}px; width: ${L.w - 16}px; height: ${L.p + 3}px; top: ${(mid(BLD) - L.p / 2 - 1.5).toFixed(1)}px; background: color-mix(in oklab, var(--link) 24%, transparent); box-shadow: inset 0 0 0 2px var(--link); }
#s11 #s11-c h4 { letter-spacing: .4px; }
#s11 .num { position: absolute; left: ${C.x + 2}px; top: 382px; font: var(--display-w) 158px/1 var(--display); color: var(--link); white-space: nowrap; }
#s11 .fr { stroke: var(--ink); stroke-width: 2.4; } #s11 .fi { stroke: var(--ink2); stroke-width: 1.3; } #s11 .ln { stroke: var(--ink2); stroke-width: 1.8; }
#s11 .ph { position: absolute; left: ${F.x}px; top: ${F.y + F.h / 2 - 9}px; width: ${F.w}px; text-align: center; }
#s11 .cred { right: ${1920 - C.x - C.w}px; top: 170px; font-size: 15px; letter-spacing: .4px; }
`,
  html(ctx) {
    const [x, y, w, h] = rowBox("building");
    const t = tag({ id: "s11-t", x: 560, y: mid(BLD) - 22, text: "building", side: "r", size: 22, h: 44, cls: "acc" });
    const rect = (a, cls) => `<path class="${cls} dr" pathLength="100" d="M${F.x + a},${F.y + a}H${F.x + F.w - a}V${F.y + F.h - a}H${F.x + a}Z"/>`;
    return `${ctx.fig(4, "THE RECORDS OF THE TWO GATES")}
<div class="sp cred" id="s11-cr">© OpenStreetMap contributors</div>
<div class="rec" id="s11-a" style="left:${L.x}px;top:${L.y}px;width:${L.w}px;height:${L.h}px"><h4><span>THE FAMOUS GATE, 16 DEC 2026</span><span>33 DETAILS</span></h4>${famous.map(([k, v], i) => `<div class="l" style="top:${(L.top - 2 + i * L.p).toFixed(1)}px">${lit(cut(k, v))}</div>`).join("")}</div>
<div class="rec" id="s11-c" style="left:${C.x}px;top:${L.y}px;width:${C.w}px;height:140px"><h4><span>THE GATE ON THE ROAD</span><span>4 DETAILS</span></h4>${road.map(([k, v], i) => `<div class="l" style="top:${46 + i * 21}px">${k}=${v}</div>`).join("")}</div>
<div class="num" id="s11-n">15</div><div class="sp" id="s11-nt" data-layout-allow-overlap style="left:${C.x}px;top:552px;font-size:17px">TIMES THE WORD TORII</div>
<div class="sp ph" id="s11-ph">A PHOTOGRAPH</div>
<div class="cmp" id="s11-cmp"></div><div class="bar1" id="s11-bar"></div>
<div class="key" id="s11-key">${ctx.plate("key")}</div>
<div class="row" id="s11-r" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div>
<div class="kfoot" id="s11-f"><span>THE LONGEST RECORD</span><span>OF 11,410 TORII</span></div>
<svg class="over" viewBox="0 0 1920 1080">
<path class="ln dr" pathLength="100" id="s11-l" d="M${L.x + L.w + 2},${mid(IMG).toFixed(1)}H785V${F.y + F.h / 2}H${F.x - 2}"/><circle id="s11-ld" cx="${L.x + L.w}" cy="${mid(IMG).toFixed(1)}" r="4.5" fill="var(--ink2)"/>
<g id="s11-fr">${rect(0, "fr")}${rect(13, "fi")}</g>
${t.svg}
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const to = (e, a, b, at, dur, ease = "none") => tl.fromTo(e, a, { ...b, duration: dur, ease, immediateRender: false }, at);
    $(".plate-key .K-wait").style.display = "none";
    // the two records
    k.fade([$(".fig"), $("#s11-cr"), $("#s11-a")], S, 0.25);
    tl.fromTo($("#s11-key"), { opacity: 0 }, { opacity: 0.5, duration: 0.25, ease: "none" }, S);
    const lines = $$("#s11-a .l");
    tl.fromTo(lines, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.024 }, S + 0.1);
    k.rise($("#s11-c"), S + 0.35, { y: 12, dur: 0.4 });
    k.fade($("#s11-f"), S + 0.8, 0.35);
    to($("#s11-f"), { opacity: 1 }, { opacity: 0 }, w("photograph") - 0.1, 0.3);
    // the word, once, and then fourteen times more, with the count
    const marks = $$("#s11-a .l i"), n = marks.length, at = w("gate") - 0.1, dur = w("times") + 0.1 - at;
    marks.forEach((m, j) => tl.fromTo(m, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, j ? at + dur * (1 - Math.cbrt(1 - j / (n - 1))) : w("torii") - 0.05));
    k.fade([$("#s11-n"), $("#s11-nt")], w("torii") - 0.05, 0.2);
    k.countUp($("#s11-n"), at, dur, 1, n);
    // a photograph is linked: an empty frame
    k.fade($("#s11-ld"), w("links") - 0.1, 0.15);
    k.draw([$("#s11-l")], w("links"), 0.6, 0, "power1.inOut");
    k.draw($$("#s11-fr path"), w("photograph") - 0.2, 0.6, 0.2);
    k.fade($("#s11-ph"), w("photograph") + 0.1, 0.3);
    // none of it adds up
    to(marks, { opacity: 1 }, { opacity: 0 }, w("doesn't") + 0.05, 0.3);
    const side = [$("#s11-n"), $("#s11-nt"), $("#s11-ph"), $("#s11-fr"), $("#s11-l"), $("#s11-ld")];
    to(side, { opacity: 1 }, { opacity: 0.2 }, w("add"), 0.45);
    to($("#s11-c"), { opacity: 1 }, { opacity: 0.35 }, w("add"), 0.45);
    // it goes through the list for a label that its table has
    const t0 = w("looks") - 0.12, run = w("and") - 0.1 - t0, H = 18.5, B = lines.findIndex((l) => l.textContent.startsWith("building="));
    to($("#s11-key"), { opacity: 0.5 }, { opacity: 1 }, t0 - 0.3, 0.4);
    tl.fromTo($("#s11-cmp"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, t0 - 0.1);
    to($("#s11-cmp"), { y: 0 }, { y: H * (lines.length - 1) }, t0, run);
    to($("#s11-cmp"), { opacity: 1 }, { opacity: 0 }, t0 + run, 0.15);
    lines.forEach((l, i) => { if (i !== B) to(l, { opacity: 1 }, { opacity: 0.28 }, t0 + (run * i) / (lines.length - 1), 0.2); });
    // and the one it finds
    k.fade($("#s11-bar"), w("one") - 0.1, 0.15);
    const tg = $("#s11-t");
    tl.fromTo(tg, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, w("one") - 0.02);
    to(tg, { x: 0, y: 0 }, { x: 1232 - 728, y: 593 - 319 }, w("finds") - 0.12, 0.72, "power3.inOut");
    k.fade($("#s11-r"), w("building") - 0.04, 0.12);
  },
  sfx(ctx) {
    const w = (x, n) => ctx.word(x, n);
    return [{ name: "page", at: ctx.seg.start + 0.1, vol: 0.14 }, { name: "tick", at: w("torii"), vol: 0.2 }, { name: "keys", at: w("gate"), vol: 0.16 }, { name: "tick", at: w("photograph"), vol: 0.18 }, { name: "whoosh", at: w("looks"), vol: 0.08 }, { name: "seal", at: w("building"), vol: 0.26 }];
  },
};
