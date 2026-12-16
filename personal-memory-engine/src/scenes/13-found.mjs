// 13 Found without one shared word. The question is typed above the remark, and no word of the
// one is in the other. As numbers both have a place: the question goes to the middle of a dial,
// and the forty remarks stand round it, each as far away as the lab measured. Ours is nearest.

import { css, house, homeLabel, card, typed, mini, drawerFront } from "./_parts.mjs";
import { drawer, drawerMid, DESK } from "../../assets/plates/src/house-geo.mjs";
import { MAP, SPOT } from "../../assets/plates/src/map-geo.mjs";

const [dx, dy, dw, dh] = drawer(0), [mx, my] = drawerMid(0), [ox, oy] = SPOT[0];
// The four nearest, from lab/out.txt, part 5.
const NEXT = [
  ["0.918", "No calls before ten.<br>I walk my daughter ..."],
  ["0.893", "Call the plant shop about<br>the broken delivery."],
  ["0.879", "The test server is slow<br>after lunch."],
  ["0.878", "Ana prefers a phone call<br>to an email."],
];
export default {
  id: "13",
  css: `
${css("#s13")}
#s13 .when { position: absolute; left: 1000px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
#s13 .when.me { color: var(--link); }
#s13 .cd { z-index: 2; } /* the two slips start behind them, and never cross their words */
#s13 .row { position: absolute; left: 1520px; width: 290px; height: 56px; }
#s13 .row b { position: absolute; left: 0; top: 5px; font: 500 20px/1 "JetBrains Mono", monospace; color: var(--muted); }
#s13 .row i { position: absolute; left: 68px; top: 0; font: normal var(--serif-w) 21px/1.24 var(--serif); color: var(--ink2); white-space: nowrap; }
#s13 .row.me b { color: var(--link); } #s13 .row.me i { color: var(--ink); }
#s13 .near { fill: none; stroke: var(--link); stroke-width: 4.5; stroke-linecap: round; stroke-dasharray: 100 110; }
#s13 .ring { fill: none; stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; }
#s13 .ans { position: absolute; left: 1518px; top: 696px; font: italic var(--serif-w) 41px/1.1 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    return `${ctx.fig(8, "ONE QUESTION, FORTY REMARKS")}
${house(ctx, "s13", { on: ["cab", "row0", "row1", "row2", "row3", "row4", "desk"], hide: ["night", "light", "hands3"] })}
${homeLabel("s13")}
<svg class="ov" viewBox="0 0 1920 1080">${drawerFront({ id: "s13-d0", x: dx, y: dy, w: dw, h: dh })}
<ellipse class="ring" pathLength="100" id="s13-ring" cx="${mx}" cy="${my}" rx="27" ry="26"/>
${mini({ id: "s13-go", me: true, x: mx, y: my, w: 44, h: 30 })}</svg>
<div class="when" id="s13-w9" style="top:224px">9 JUNE</div>
<div class="when me" id="s13-w2" style="top:288px">2 JUNE</div>
<svg class="ov" viewBox="0 0 1920 1080"><path class="go one" pathLength="100" id="s13-week" d="M990,298C966,290 966,242 988,234"/><path class="go one" pathLength="100" id="s13-weekh" d="M977,233L989,233L983,244"/></svg>
${typed(card({ id: "s13-q", x: 1084, y: 204, w: 606, h: 54, lines: ["Can the client phone me at nine on Thursday?"], size: 27.4 }))}
${card({ id: "s13-r", me: true, x: 1084, y: 268, w: 606, h: 54, lines: ["No calls before ten. I walk my daughter to school."], size: 27.4 })}
<div class="say hot" id="s13-none" style="left:1706px;top:230px;font-size:26px">not one<br>word the<br>same</div>
<div class="sheet" id="s13-map">${ctx.plate("map")}</div>
<svg class="ov" viewBox="0 0 1920 1080"><path class="near" pathLength="100" id="s13-near" d="M${MAP.x + 13},${MAP.y - 9}L${(ox - 12).toFixed(1)},${(oy + 9).toFixed(1)}"/>
${mini({ id: "s13-a", x: MAP.x, y: MAP.y, w: 34, h: 24 })}
<g id="s13-ours">${mini({ id: "s13-o", me: true, x: 0, y: 0, w: 30, h: 21 })}</g></svg>
<div class="tag" id="s13-top" style="left:1520px;top:366px;font-size:17px;letter-spacing:1.6px">NEAREST, BY LIKENESS</div>
${NEXT.map(([s, t], i) => `<div class="row${i ? "" : " me"}" id="s13-n${i}" style="top:${402 + i * 62}px"><b>${s}</b><i>${t}</i></div>`).join("\n")}
<div class="tag" id="s13-says" style="left:1520px;top:664px;font-size:17px;letter-spacing:1.6px">THE AGENT (EXAMPLE)</div>
<div class="ans" id="s13-ans">Better after ten.</div>
<div class="fine" id="s13-fine" style="left:1520px;top:768px;font-size:17px;line-height:1.46">Asked in ten ways, ours came<br>first in eight. The model<br>ships with macOS; it is not<br>the project's own.</div>`;
  },
  motion(tl, S, T, k, seg) {
    const { $, $$ } = k, w = (x, n) => k.word(seg, x, n), shapes = "path,line,circle,ellipse,rect";
    const map = $("#s13-map"), g = (c) => $(".K-" + c, map);
    // the remark, and above it an empty card with a cursor in it
    k.rise([$("#s13-r"), $("#s13-w2")], S + 0.1, { y: 12, dur: 0.5 });
    k.rise([$("#s13-q"), $("#s13-w9")], S + 0.35, { y: 12, dur: 0.5 });
    k.draw([$("#s13-ring")], w("remark") - 0.1, 0.6, 0);
    tl.fromTo($("#s13-ring"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none" }, w("seven") + 0.4);
    k.draw([$("#s13-week")], w("seven") - 0.05, 0.5, 0);
    k.draw([$("#s13-weekh")], w("seven") + 0.4, 0.15, 0);
    // the dial waits, empty
    k.fade(g("dial"), S + 0.6, 0.4);
    k.draw($$(shapes, g("dial")), S + 0.6, 1.4, 0.8);
    // the question, typed as it is asked
    const line = $("#s13-q-l0"), cur = $("#s13-q-l0-c"), t0 = w("can") - 0.05, t1 = w("thursday") + 0.55;
    tl.fromTo(cur, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, S + 0.8);
    for (let i = 0; i < 4; i++) {
      tl.fromTo(cur, { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "none", immediateRender: false }, S + 1.4 + i);
      tl.fromTo(cur, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", immediateRender: false }, S + 1.9 + i);
    }
    k.typeOn(line, t0, t1 - t0);
    tl.fromTo(cur, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, t1 + 0.5);
    k.rise($("#s13-none"), w("not") - 0.05, { y: 10 });
    // as numbers: the question in the middle, and every remark as far away as it was measured
    const n = w("numbers") - 0.35, a = $("#s13-a"), o = $("#s13-ours"), oi = $("#s13-o");
    k.fade(a, n - 0.2, 0.12);
    tl.fromTo(a, { x: 1150, y: 231 }, { x: 1246, y: 602, duration: 0.6, ease: "power2.inOut" }, n - 0.15);
    tl.fromTo(a, { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, n + 0.42);
    k.fade(g("mid"), n + 0.4, 0.15);
    k.draw($$(shapes, g("mid")), n + 0.35, 0.3, 0);
    k.fade(o, n - 0.05, 0.12);
    tl.fromTo(oi, { x: 1200, y: 295 }, { x: 1312, y: 555, duration: 0.6, ease: "power2.inOut" }, n);
    for (let i = 0; i < 3; i++) {
      k.fade(g("pts" + i), n + 0.4 + i * 0.16, 0.25);
      k.draw($$(shapes, g("pts" + i)), n + 0.4 + i * 0.16, 0.35, 0.2);
    }
    // close
    const c = w("close") - 0.1;
    k.draw([$("#s13-near")], c, 0.4, 0);
    k.fade($("#s13-top"), c + 0.1, 0.3);
    for (let i = 0; i < 4; i++) k.rise($("#s13-n" + i), c + 0.2 + i * 0.16, { y: 8, dur: 0.4 });
    k.fade($("#s13-fine"), c + 1.0, 0.5);
    // it comes back: from its drawer to the desk
    const b = w("sentence") + 0.1, go = $("#s13-go");
    k.fade(go, b, 0.12);
    tl.fromTo(go, { x: 452, y: 665 }, { x: 640, y: 636, duration: 0.45, ease: "power1.in" }, b);
    tl.fromTo(go, { x: 640, y: 636 }, { x: 842, y: 752, duration: 0.45, ease: "power2.out", immediateRender: false }, b + 0.45);
    k.fade($("#s13-says"), w("agent") - 0.1, 0.3);
    k.rise($("#s13-ans"), w("better") - 0.1, { y: 12 });
  },
  sfx(ctx) {
    const S = ctx.seg.start, t = (x, o = 0) => ctx.word(x) + o;
    return [{ name: "pencil", at: S + 0.6, vol: 0.18 }, { name: "keys", at: t("can"), vol: 0.3 }, { name: "keys", at: t("can", 1.2), vol: 0.26 }, { name: "page", at: t("numbers", -0.4), vol: 0.2 }, { name: "tick", at: t("close", 0.25), vol: 0.34 }, { name: "page", at: t("sentence", 0.2), vol: 0.2 }];
  },
};
