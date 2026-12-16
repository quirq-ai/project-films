// 09 · We deleted the folders (FIG. 7). What you would picture: the server searches the folders on each
// visit. It never does: it has the table and the finished pages. So the folders are taken away, one
// after another, and after that all fourteen addresses of the site still open.

import { strip, stripCss, SKY, skyCss, bayCss, bayIn, lens, lensCss, withKit } from "./_parts.mjs";
import { MID } from "../../assets/plates/src/tree-geo.mjs";
import { BAY3, RACK3 } from "../../assets/plates/src/trip-geo.mjs";

const M = { x: 160, y: 100 };
const at = ([x, y]) => [x + M.x, y + M.y];
const B = { x: BAY3.x + M.x, y: BAY3.y + M.y, w: BAY3.w, h: BAY3.h };
const R = { x: RACK3.x + M.x, y: RACK3.y + M.y, w: RACK3.w, h: RACK3.h };
const LIST = ["/", ...SKY.map((c) => "/stars/" + c.slug), "/stars/tonight"];
const L = { x: [1326, 1582], y: 232, row: 40 };
const pos = (i) => [L.x[Math.floor(i / 7)], L.y + (i % 7) * L.row];
const T0 = at(MID.name);

export default {
  id: "09",
  css: `${stripCss("#s09")}${lensCss("#s09")}${skyCss("#s09")}${bayCss("#s09")}
#s09 .pw { position: absolute; left: ${M.x}px; top: ${M.y}px; width: 1600px; height: 1000px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: currentColor; }
#s09 .plate-svg .K-ghost { color: var(--ink2); }
#s09 .ttl { position: absolute; left: 122px; top: 212px; font: italic var(--serif-w) 36px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s09 .ttl.d { color: var(--link); }
#s09 .nt { position: absolute; left: ${R.x - 30}px; width: ${R.w + 100}px; top: ${R.y + R.h + 34}px; text-align: center; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s09 .ha { position: absolute; left: ${B.x + 14}px; width: ${B.w - 22}px; border: 4px solid var(--link); border-radius: 9px; }
#s09 .ad { position: absolute; height: 34px; display: flex; align-items: center; gap: 9px; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: -0.5px; color: var(--ink); white-space: nowrap; }
#s09 .ad svg { width: 22px; height: 22px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
#s09 .ad i { position: absolute; left: 24px; right: -8px; top: -1px; bottom: -1px; border: 2.6px solid var(--link); border-radius: 8px; }
#s09 .n { position: absolute; left: 1340px; top: 536px; width: 200px; font: var(--display-w) 170px/1 var(--display); color: var(--link); white-space: nowrap; }
#s09 .nl { position: absolute; left: 1488px; top: 606px; font: 500 22px/1.5 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); white-space: nowrap; }
#s09 .dev { position: absolute; left: 124px; top: 742px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); white-space: nowrap; }
#s09 .im path { stroke-width: 4; }
#s09 .im .da { stroke-dasharray: 10 9; stroke: var(--link); }
`,
  html(ctx) {
    const yb = B.y + 60;
    return `${ctx.fig(7, "LOCAL RUN · NEXT.JS 16.5.1 · THE FINISHED SITE")}
<div class="pw">${ctx.plate("tree")}</div><div class="pw">${ctx.plate("server")}</div>
<div class="ttl" id="s09-ttl">the star guide's folders</div><div class="ttl d" id="s09-del">deleted, all of them</div>
${bayIn("s09", B)}
<div class="ha" id="s09-ha" style="top:${B.y + 13}px;height:92px"></div><div class="ha" id="s09-hb" style="top:${B.y + 104}px;height:96px"></div>
<div class="nt" id="s09-nt">the server has these</div>
${LIST.map((a, i) => { const [x, y] = pos(i); return `<div class="ad" id="s09-a${i}" style="left:${x}px;top:${y}px"><svg viewBox="0 0 22 22"><path pathLength="100" style="stroke-dasharray:100 110" d="M2 12L8.5 18.5L20 4"/></svg><span>${a}</span>${a === "/stars/orion" || a === "/stars/leo" ? `<i id="s09-v-${a.slice(7)}"></i>` : ""}</div>`; }).join("")}
<svg class="callouts im" viewBox="0 0 1920 1080"><g id="s09-im"><path class="da" d="M${R.x - 6} ${yb}H914"/></g><g id="s09-xg"><path pathLength="100" id="s09-x1" d="M924 ${yb - 36}L996 ${yb + 36}" style="stroke-width:8"/><path pathLength="100" id="s09-x2" d="M996 ${yb - 36}L924 ${yb + 36}" style="stroke-width:8"/></g></svg>
${lens("s09-lens", ...T0.map(Math.round))}
<div class="n" id="s09-n">0</div><div class="nl" id="s09-nl">OF 14<br>STILL OPEN</div>
<div class="dev" id="s09-dev">WHILE YOU WRITE THE SITE, THE DEVELOPMENT SERVER DOES WATCH THEM.</div>
${strip("s09", { left: ["find", "make"], right: ["ask", "send", "show"], small: true })}`;
  },
  motion: withKit("s09", function (tl, S, T, k, seg, el, h) {
    const { $, $$, id, w } = h;
    const K = (key) => $$(`.K-${key} path, .K-${key} line, .K-${key} rect`), X = (key) => $$(`.K-${key} text`);
    const svgs = $$(".plate-svg");
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.drawPlate(svgs[0], S, T, { acc: false });
    k.drawPlate(svgs[1], S - 0.15, T, { mainSpread: 0.05, detSpread: 0.07, acc: false });
    k.rise(id("ttl"), S + 0.15, { y: 10, dur: 0.5 });
    ["app", "stars", "name", "tonight"].forEach((key, i) => k.draw(K(key), S + 0.02 + i * 0.1, 0.6, 0.25));
    ["list", "p-name", "p-tonight"].forEach((key, i) => { k.draw(K(key), S + 0.35 + i * 0.08, 0.45, 0.2); k.fade(X(key), S + 0.6 + i * 0.08, 0.2); });
    k.fade(X("tabs"), S + 0.5, 0.3);
    k.draw(K("ghost"), S, 0.02, 0);
    h.off($(".K-ghost"), S, 0.01, 0);
    $$(".ad").forEach((a, i) => tl.fromTo(a, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.4 + i * 0.05));
    ["orion", "leo"].forEach((v) => h.off(id("v-" + v), S, 0.01, 0));
    // what the server has instead: the table and the pages
    const need = w("need");
    h.on(id("bt"), S + 0.7, 0.3); h.on(id("bp"), S + 0.85, 0.3);
    h.on(id("ha"), need - 0.35, 0.15); h.on(id("hb"), need - 0.1, 0.15);
    k.rise(id("nt"), need - 0.3, { y: 10, dur: 0.4 });
    h.off([id("ha"), id("hb")], w("easy") - 0.2, 0.3);
    // easy to picture: at each visit, a search
    const pic = w("picture"), never = w("never"), g = id("lens");
    tl.fromTo(id("im"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, pic - 0.1);
    h.on(g, pic, 0.15);
    h.glide(g, [[pic, 400, 60], [pic + 0.55, 267, 0], [pic + 0.95, 0, 0], [pic + 1.1, 0, 0], [pic + 1.5, 267, -10], [pic + 1.9, 10, 10], [pic + 2.05, 10, 10], [pic + 2.5, 250, -20], [never, 120, -60]]);
    h.on(id("v-orion"), pic + 0.05, 0.12); h.off(id("v-orion"), pic + 1.1, 0.15);
    h.on(id("v-leo"), pic + 1.2, 0.12); h.off(id("v-leo"), pic + 2.3, 0.15);
    // but it never does
    k.draw([id("x1"), id("x2")], never - 0.05, 0.22, 0.2, "power3.out");
    h.off(g, never + 0.02, 0.2);
    k.pulseMeter(never, 1.6);
    h.off(id("im"), never + 0.15, 0.3);
    k.rise(id("dev"), w("does") + 0.1, { y: 8, dur: 0.4 });
    // deleted, from the inside out
    const d = w("deleted") - 0.12;
    const gone = (els, at) => tl.fromTo(els, { opacity: 1, y: 0 }, { opacity: 0, y: 26, duration: 0.3, ease: "power2.in", immediateRender: false }, at);
    const tabs = X("tabs");
    h.on($(".K-ghost"), d - 0.1, 0.2);
    gone([$(".K-tonight"), $(".K-p-tonight"), tabs[3]], d);
    gone([$(".K-name"), $(".K-p-name"), tabs[2]], d + 0.22);
    gone([$(".K-stars"), tabs[1]], d + 0.44);
    gone([$(".K-app"), $(".K-list"), tabs[0]], d + 0.66);
    h.off(id("ttl"), d + 0.5, 0.2);
    k.rise(id("del"), d + 0.7, { y: 8, dur: 0.35 });
    h.off(id("xg"), d + 0.5, 0.3);
    // and every page still opens
    const e = w("every") - 0.05, st = 0.1;
    k.rise([id("n"), id("nl")], e - 0.3, { y: 14, dur: 0.35 });
    $$(".ad svg path").forEach((t, i) => k.draw([t], e + i * st, 0.2, 0, "power2.out"));
    const o = { v: 0 }, n = id("n"); // in step with the ticks
    tl.fromTo(o, { v: 0 }, { v: 14, duration: 14 * st, ease: "none", onUpdate: () => (n.textContent = String(Math.round(o.v))) }, e);
    h.on(id("ha"), e, 0.15); h.on(id("hb"), e, 0.15);
  }),
  sfx(ctx) {
    const d = ctx.word("deleted") - 0.12;
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.16 }, { name: "tick", at: ctx.word("never"), vol: 0.26 }, { name: "whoosh", at: d, vol: 0.14 }, { name: "whoosh", at: d + 0.44, vol: 0.14 }, { name: "keys", at: ctx.word("every"), vol: 0.16 }, { name: "bell", at: ctx.word("opened"), vol: 0.18 }];
  },
};
