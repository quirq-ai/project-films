// 02 Why it has to be written down, and where that would usually happen. The house stands for
// your own machine from here to the end, in this one place. The model on its cloud is an open
// stand without a drawer. The easy place is a plain building with no name on it.

import { css, house, homeLabel, card, mini, head, REMARK } from "./_parts.mjs";
import { MODEL, BLD } from "../../assets/plates/src/yard-geo.mjs";
import { OUT } from "../../assets/plates/src/house-geo.mjs";

const slot = [BLD.x0 + 144, 770];
export default {
  id: "02",
  css: `
${css("#s02")}
#s02 .K-plot { display: none; }
#s02 .frieze { position: absolute; left: ${MODEL.x - 128}px; top: ${MODEL.floor - 203}px; width: 256px; text-align: center; font: 500 18px/27px "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink); }
#s02 .wire { fill: none; stroke: var(--ink2); stroke-width: 2; stroke-linecap: round; stroke-dasharray: 1 9; }
#s02 .ghost { fill: none; stroke: var(--link); stroke-width: 2; stroke-dasharray: 4 5; }
#s02 .new { position: absolute; left: 1486px; top: 424px; font: var(--display-w) 64px/1 var(--display); color: var(--link); white-space: nowrap; }
#s02 .peek { position: absolute; inset: 0; clip-path: polygon(0 0, 1920px 0, 1920px ${slot[1] + 1}px, 0 ${slot[1] + 1}px); }
#s02 .slotline { stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; }
`,
  html(ctx) {
    const { x, floor, table } = MODEL;
    return `${house(ctx, "s02", { on: "all", hide: ["night", "light", "hands3", "row0", "row1", "row2", "row3", "row4"] })}
${homeLabel("s02")}
<div class="sheet" id="s02-yard">${ctx.plate("yard")}</div>
<div class="frieze" id="s02-model">THE MODEL</div>
<svg class="ov" viewBox="0 0 1920 1080">
<g id="s02-wirec"><path class="wire" d="M${OUT[0] + 22},${OUT[1] - 6}C990,690 1010,470 1096,${table - 4}"/></g>
<path class="ghost" id="s02-ghost" d="M${x - 24},${table - 34}H${x + 14}L${x + 24},${table - 24}V${table - 2}H${x - 24}Z"/>
${mini({ id: "s02-go", me: true, x: OUT[0], y: OUT[1], w: 48, h: 32 })}
<path class="go one" pathLength="100" id="s02-arr" d="M1330,786H${BLD.x0 - 16}"/><path class="go one" pathLength="100" id="s02-arrh" d="${head(BLD.x0 - 14, 786, 0)}"/>
</svg>
<div class="say" id="s02-none" style="left:${x - 236}px;top:626px">keeps nothing between conversations</div>
<div class="fine" id="s02-fine" style="left:${x - 236}px;top:669px">The company that runs it<br>may keep its own records.</div>
<div class="peek"><svg class="ov" viewBox="0 0 1920 1080">${mini({ id: "s02-post", me: true, x: slot[0], y: slot[1] - 9, w: 46, h: 34 })}</svg></div>
${card({ id: "s02-card", me: true, x: 980, y: 734, w: 336, h: 92, lines: REMARK, size: 24 })}
<div class="say" id="s02-easy" style="left:1486px;top:498px">another company's server</div>
<div class="new" id="s02-new">Somebody new.</div>`;
  },
  motion(tl, S, T, k, seg) {
    const { $, $$ } = k, w = (x, n) => k.word(seg, x, n);
    const h = $("#s02-house"), y = $("#s02-yard"), shapes = "path,line,circle,ellipse,rect";
    // the house, cut open: walls first, then room by room
    k.drawPlate(h, S, 4.6, { acc: false, lbl: 0.6 });
    const rooms = [["door", 0.5], ["tray", 0.8], ["stairs", 0.7], ["press", 1.0], ["cab", 0.8], ["key", 1.3], ["desk", 1.1], ["win", 1.0], ["up", 0.9], ["room", 1.1], ["hands10", 1.5], ["trunk", 1.2], ["box", 1.3]];
    for (const [c, at] of rooms) {
      const g = $(".K-" + c, h);
      k.fade(g, S + at, 0.4);
      k.draw($$(shapes, g), S + at, 0.55, 0.5);
    }
    k.rise($("#s02-home"), S + 0.5, { y: 10, dur: 0.6 });
    // the model: an open stand on a cloud
    for (const [c, at, spread] of [["ground", 0.1, 0.4], ["cloud", 0.15, 0.4], ["model", 0.3, 0.8]]) {
      const g = $(".K-" + c, y);
      k.fade(g, S + at, 0.4);
      k.draw($$(shapes, g), S + at, 0.6, spread);
    }
    k.fade($("#s02-model"), S + 0.95, 0.4);
    // what you say goes to it, and nothing stays
    const tx = 1228, ty = 436, go = $("#s02-go"), n = w("nothing"), c = w("conversations");
    tl.fromTo($("#s02-wirec"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.7, ease: "power1.inOut" }, S + 1.0);
    k.fade(go, S + 1.1, 0.2);
    tl.fromTo(go, { x: 884, y: 722 }, { x: 1010, y: 560, duration: 0.36, ease: "power1.in" }, S + 1.2);
    tl.fromTo(go, { x: 1010, y: 560 }, { x: tx, y: ty, duration: 0.5, ease: "power2.out", immediateRender: false }, S + 1.56);
    k.rise($("#s02-none"), n - 0.1, { y: 12 });
    k.fade($("#s02-ghost"), c - 0.1, 0.4);
    tl.fromTo(go, { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, c - 0.1);
    tl.fromTo($("#s02-wirec"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none" }, c);
    k.rise($("#s02-fine"), c + 0.35, { y: 8 });
    // so it has to be written down
    k.rise($("#s02-card"), w("write") - 0.25, { y: 16 });
    // the easy place, and who that tells
    const b = $(".K-bld", y), e = w("easy") - 0.55;
    k.fade(b, e, 0.4);
    k.draw($$(shapes, b), e, 0.6, 1.0);
    k.rise($("#s02-easy"), w("another") - 0.1, { y: 12 });
    k.draw([$("#s02-arr")], w("another"), 0.6, 0);
    k.draw([$("#s02-arrh")], w("another") + 0.55, 0.2, 0);
    const s = w("server") + 0.1;
    tl.fromTo($("#s02-post"), { x: 1300, y: 750, opacity: 0 }, { x: 1300, y: 750, opacity: 1, duration: 0.15, ease: "none" }, s - 0.5);
    tl.fromTo($("#s02-post"), { x: 1300, y: 750 }, { x: 1644, y: 744, duration: 0.6, ease: "power2.inOut", immediateRender: false }, s - 0.4);
    tl.fromTo($("#s02-post"), { x: 1644, y: 744 }, { x: 1644, y: 763, duration: 0.3, ease: "power2.in", immediateRender: false }, s + 0.2);
    k.rise($("#s02-new"), w("somebody") - 0.1, { y: 22, dur: 0.6 });
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [{ name: "pencil", at: S + 0.15, vol: 0.2 }, { name: "page", at: S + 1.2, vol: 0.16 }, { name: "page", at: ctx.word("server") - 0.3, vol: 0.2 }, { name: "seal", at: ctx.word("server") + 0.5, vol: 0.2 }];
  },
};
