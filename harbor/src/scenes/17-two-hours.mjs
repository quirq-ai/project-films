// 17 · New files are left alone. The ship of frame 04 again, with another push half way: three
// crates ashore, the list still on the hook. A clock hangs from the rail, and the last two hours
// on it are shaded; the new files were touched inside the shade, beacon's four just outside it.
import { DECK, MODEL, quay, stageCss } from "./_stage.mjs";
import { HOME, STOPS, lamp, lampCss, rail } from "./_lamp.mjs";
import { crateArt } from "../../assets/plates/src/stage-geo.mjs";

const W = 140, HOOK = 1181, UP = 104;
const crate = (x, name, dy = 0) => ({ name, x, dy, art: crateArt({ x, w: W, h: 156, cx: x + W / 2, top: DECK - 156, digest: "", short: "" }, { dy, blank: true }) });
const NEW = [crate(1300, "layer"), crate(1468, "layer"), crate(1636, "settings"), crate(HOOK - W / 2 - 9, "list", -UP)];

export default {
  id: "17",
  css: `${stageCss("#s17")}${lampCss("#s17")}
#s17 .plate-ship .L-lbl { display: none; }
#s17 .plate-ship .L-det, #s17 .plate-clock .L-det { color: var(--ink2); }
#s17 .ov { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; }
#s17 .crate { fill: none; stroke: currentColor; stroke-linecap: round; stroke-linejoin: round; }
#s17 .crate text { stroke: none; }
#s17 .ex { position: absolute; left: 1080px; top: 212px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink); white-space: nowrap; }
#s17 .so { position: absolute; left: 1080px; top: 246px; font: italic var(--serif-w) 33px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s17 .ck { position: absolute; left: 718px; white-space: nowrap; color: var(--ink); }
#s17 .ck.h { font: var(--display-w) 40px/1.02 var(--display); }
#s17 .ck.m { font: 500 18px/1.45 "JetBrains Mono", monospace; }
#s17 .ck.s { font: 400 15px/1.5 "JetBrains Mono", monospace; letter-spacing: .3px; color: var(--ink2); }
#s17 .K-wedge, #s17 .K-hand { color: var(--ink); }`,
  html(ctx) {
    const lb = (c, sub) => `<div class="lb" id="s17-nl${c.i}" style="left:${c.x - 26}px;width:${W + 52}px"><b>${c.name}</b><span>${sub}</span></div>`;
    return `${ctx.fig(14, MODEL)}
<div class="ttl">New files are left alone</div>
<div class="ex" id="s17-ex">EXAMPLE · ANOTHER PUSH, HALF WAY</div>
<div class="so" id="s17-so">no list yet, so no image</div>
<div class="st" id="s17-ship">${ctx.plate("ship")}</div>
${quay(ctx, "s17", { has: "4 files + 8 links of 71 bytes" })}
<svg class="ov" viewBox="0 0 1600 1000">${NEW.map((c, i) => `<g class="crate" id="s17-new${i}">${i === 3 ? `<path stroke-width="1.8" d="M${HOOK},492L${c.x + 20},${DECK - 156 - UP - 8}M${HOOK},492L${c.x + W},${DECK - 156 - UP - 8}"/>` : ""}${c.art.body}${c.art.seal}${c.art.tag}</g>`).join("")}</svg>
${NEW.map((c, i) => lb({ ...c, i }, i === 3 ? "still to come" : "just landed")).join("")}
${rail(ctx, "s17")}
<div class="st" id="s17-clock">${ctx.plate("clock")}</div>
<div class="ck h" id="s17-h0" style="top:508px">the last two hours:</div><div class="ck h" id="s17-h1" style="top:550px">left alone</div>
<div class="ck m" id="s17-m" style="top:416px">our four files: 2 h 1 min ago</div>
<div class="ck s" id="s17-s" style="top:444px">THE MODEL'S CLOCK WAS MOVED ON,<br>NOT WAITED FOR</div>
${lamp(ctx, "s17")}
<i id="s17-cue" hidden data-home="${HOME}" data-last="${STOPS[3]}"></i>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const d = $("#s17-cue").dataset;
    k.rise($(".ttl"), S + 0.05, { y: 16, dur: 0.5 });
    // the lantern goes back to where its round starts, and the clock shows
    tl.fromTo($("#s17-lamp"), { x: Number(d.last) }, { x: Number(d.home), duration: 1.3, ease: "power2.inOut" }, S);
    k.drawPlate($("#s17-ship"), S, 1.5, { mainSpread: 0.35, detSpread: 0.45 });
    k.drawPlate($("#s17-clock"), S + 0.5, 1.2, { mainSpread: 0.3 });
    k.fade($(".K-hand"), S + 1.2, 0.3);
    k.rise($("#s17-ex"), S + 0.35, { y: 8, dur: 0.4 });
    // the layers and the settings first, the list last
    [w("layers") - 0.15, w("layers") + 0.2, w("first") - 0.05].forEach((t, i) => {
      tl.fromTo($("#s17-new" + i), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, t);
      tl.fromTo($("#s17-new" + i), { y: -150 }, { y: 0, duration: 0.6, ease: "power2.in" }, t);
      k.fade($("#s17-nl" + i), t + 0.55, 0.3);
    });
    tl.fromTo($("#s17-new3"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("list") - 0.1);
    tl.fromTo($("#s17-new3"), { rotation: -5, svgOrigin: "1181 480" }, { rotation: 0, svgOrigin: "1181 480", duration: 1.5, ease: "elastic.out(1, 0.45)" }, w("list") - 0.1);
    k.fade($("#s17-nl3"), w("last") - 0.1, 0.3);
    k.rise($("#s17-so"), w("no") - 0.3, { y: 10, dur: 0.45 });
    // the clock's answer
    const a = w("That") - 0.05;
    k.fade($(".K-ours"), a, 0.3);
    k.rise($("#s17-m"), a, { y: 8, dur: 0.4 });
    k.fade($("#s17-s"), a + 0.2, 0.4);
    k.fade($(".K-new"), w("touched") - 0.1, 0.3);
    tl.fromTo($(".K-wedge"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, w("last", 1) - 0.15);
    k.draw($$(".K-wedge path"), w("last", 1) - 0.15, 0.7, 0);
    k.rise($("#s17-h0"), w("last", 1) - 0.1, { y: 10, dur: 0.4 });
    k.rise($("#s17-h1"), w("left") - 0.1, { y: 10, dur: 0.4 });
  },
  sfx(ctx) {
    return [...[ctx.word("layers") + 0.4, ctx.word("layers") + 0.75, ctx.word("first") + 0.5].map((at) => ({ name: "seal", at, vol: 0.16 })), { name: "tick", at: ctx.word("last", 1) - 0.1, vol: 0.2 }, { name: "tick", at: ctx.word("left"), vol: 0.2 }];
  },
};
