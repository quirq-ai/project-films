// 05 · PDFium gets faster, and the file does not know. The line of the file stays where it is. Under
// it, why the new PDFium is quicker: a scanned letter is mostly white paper, so where all is white
// eight dots are taken at once (PDFium's change c74b4220, 2 December 2026, and its author's times).

import { look, only } from "./_look.mjs";
import { BAR, DOT, LANE, PX, ROWS, STRIP, steps } from "../../assets/plates/src/scan-geo.mjs";

const OLD = "5a24338b9bbe8c466b1f705a9dd5a67432b3a447";
const boxes = (lane, list) => list.map(([x, n]) => `<rect class="${n > 1 ? "eight" : "one"}" x="${PX + x * DOT + 0.8}" y="${LANE[lane] + (ROWS - 1) * DOT + 0.8}" width="${n * DOT - 1.6}" height="${DOT - 1.6}"/>`).join("");

export default {
  id: "05",
  css: `${look("#s05")}
#s05 svg .faint { color: var(--muted); }
#s05 svg .lite { stroke: var(--surface); }
#s05 .plate-svg .K-barB, #s05 .plate-svg .K-code { color: var(--link); }
#s05 .ln { position: absolute; left: ${STRIP.x + 24}px; top: ${STRIP.y}px; font: 600 21px/${STRIP.h}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--link); white-space: pre; }
#s05 .ln i { display: inline-block; width: 52px; font: 400 17px/1 "JetBrains Mono", monospace; }
#s05 .tag { position: absolute; font: 600 30px/1 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
#s05 .steps { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#s05 .steps rect { fill: color-mix(in oklab, var(--link) 18%, transparent); stroke: var(--link); stroke-width: 1.6; }
#s05 .steps path { fill: none; stroke: var(--link); stroke-width: 4.4; stroke-linecap: round; stroke-dasharray: 100 110; }
#s05 .cnt { text-align: right; width: 300px; left: 1456px; color: var(--link); }
#s05 .v { position: absolute; font: var(--display-w) 62px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s05 .v.bl { color: var(--link); }
#s05 .small { font-size: 17px; letter-spacing: 1.8px; }
`,
  html(ctx) {
    const a = steps(false), b = steps(true), p = (d) => `<path pathLength="100" d="${d}"/>`;
    return `<div class="pl">${ctx.plate("scan")}</div>
<div class="ln" id="s05-ln"><i>347</i>'pdfium_revision': '${OLD}',</div>
<div class="sm small" id="s05-d1" style="left:${STRIP.x + 4}px;top:258px">CHROME'S FILE, WRITTEN 2 DEC 2026, 09:11 UTC</div>
<div class="sm small bl" id="s05-old" style="left:${STRIP.x + STRIP.w - 190}px;top:258px">12 HOURS OLDER</div>
<div class="tag" id="s05-new" style="left:1302px;top:208px">c74b422056ff</div>
<div class="sm small" id="s05-d2" style="left:1234px;top:258px">PDFIUM ITSELF, 2 DEC 2026, 21:31 UTC</div>
<svg class="steps" viewBox="0 0 1920 1080"><g id="s05-a">${boxes(0, a)}</g><g id="s05-b">${boxes(1, b)}</g><g id="s05-ne">${p("M1098 214H1152")}${p("M1098 232H1152")}${p("M1142 198L1108 248")}</g></svg>
<div class="sm" id="s05-la" style="left:${PX - 6}px;top:${LANE[0] - 38}px">BEFORE: ONE DOT AT A TIME</div><div class="sm cnt" id="s05-ca" style="top:${LANE[0] - 38}px">${a.length} STEPS</div>
<div class="sm" id="s05-lb" style="left:${PX - 6}px;top:${LANE[1] - 38}px">NOW: WHERE ALL IS WHITE, EIGHT AT ONCE</div><div class="sm cnt" id="s05-cb" style="top:${LANE[1] - 38}px">${b.length} STEPS</div>
<div class="nt" id="s05-why" style="left:${PX - 6}px;top:610px;font-size:26px">A scanned letter is mostly white paper. (A made-up row of dots, read by PDFium's rule.)</div>
<div class="v" id="s05-va" style="left:${BAR.x + 1.52 * BAR.s + 22}px;top:${BAR.y[0] - 8}px">1.52 s</div>
<div class="v bl" id="s05-vb" style="left:${BAR.x + 0.73 * BAR.s + 22}px;top:${BAR.y[1] - 8}px">0.73 s</div>
<div class="sm small" id="s05-by" style="left:${PX - 4}px;top:806px">ONE BIG SCAN, TIMED BY THE CHANGE'S AUTHOR. OTHER SCANS GAIN LESS.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), g = (key) => $(".K-" + key);
    const show = (key, at, dur) => tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: dur ?? 0.2, ease: "none" }, at);
    // the line of the file, as it was; under it a letter and its dots
    show("strip", S, 0.12);
    k.fade($("#s05-ln"), S + 0.02, 0.15);
    k.rise($("#s05-d1"), w("written") - 0.1, { y: 8, dur: 0.4 });
    show("letter", S + 0.1);
    k.draw(g("letter"), S + 0.1, 0.5, 0.9);
    show("loupe", S + 0.4);
    tl.fromTo(g("loupe"), { x: -110, y: 130 }, { x: 0, y: 0, duration: 0.9, ease: "power3.out" }, S + 0.4);
    show("laneA", S + 0.75, 0.3);
    show("laneB", S + 0.95, 0.3);
    tl.fromTo(g("cone"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 1.1);
    // PDFium moves on
    show("code", w("second") - 0.1);
    k.draw(g("code"), w("second") - 0.1, 0.4, 0.3);
    k.rise($("#s05-new"), w("second"), { y: 10, dur: 0.4 });
    k.rise($("#s05-d2"), w("December") - 0.1, { y: 8, dur: 0.4 });
    // one dot at a time, or eight where all is white: the same pace for both
    const go = w("PDFium") - 0.1, step = 0.052;
    k.rise($("#s05-la"), w("second") + 0.3, { y: 8, dur: 0.4 });
    k.rise($("#s05-lb"), w("second") + 0.6, { y: 8, dur: 0.4 });
    const A = $$("#s05-a rect"), B = $$("#s05-b rect");
    tl.fromTo(A, { opacity: 0 }, { opacity: 1, duration: 0.03, ease: "none", stagger: step }, go);
    tl.fromTo(B, { opacity: 0 }, { opacity: 1, duration: 0.03, ease: "none", stagger: step }, go);
    k.rise($("#s05-cb"), go + B.length * step + 0.05, { y: 6, dur: 0.3 });
    k.rise($("#s05-ca"), go + A.length * step + 0.05, { y: 6, dur: 0.3 });
    k.rise($("#s05-why"), w("open") - 0.1, { y: 8, dur: 0.5 });
    // and the times, at their true speed
    const t = w("twice") - 0.15;
    [["barA", 1.52, "#s05-va"], ["barB", 0.73, "#s05-vb"]].forEach(([key, d, v]) => {
      tl.fromTo(g(key), { clipPath: "inset(-4px 100% -4px 0px)" }, { clipPath: "inset(-4px 0% -4px 0px)", duration: d, ease: "none" }, t);
      k.rise($(v), t + d - 0.05, { y: 8, dur: 0.3 });
    });
    k.rise($("#s05-by"), t + 0.5, { y: 8, dur: 0.5 });
    // the file still names the older copy
    k.draw($$("#s05-ne path"), w("still") - 0.05, 0.3, 0.3);
    k.rise($("#s05-old"), w("still") - 0.05, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("PDFium") + 1.5, vol: 0.14 }, { name: "tick", at: ctx.word("twice") + 0.6, vol: 0.16 }, { name: "tick", at: ctx.word("twice") + 1.4, vol: 0.16 }];
  },
};
