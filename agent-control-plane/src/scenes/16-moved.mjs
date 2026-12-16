// 16 · Night. The names come back into the 54 boxes for a moment, and go through the door: the
// differences have moved to the translators. Then the door and the four translators in one scale, a
// sheet for every 50 lines (lab/out.txt, step 1). And when Claude Code starts to say something new,
// its translator learns it (adapters/claude_code/runtime/wire.py, 114 to 125).

import { withKit } from "./_motion.mjs";
import { AGENT, DOOR, STRIP, room } from "../../assets/plates/src/geo.mjs";
import { A } from "../../assets/plates/src/figures.mjs";
import { boxesHtml, leafHtml, mapCss, namesHtml, platesHtml, railHtml, roomNames, routesHtml, slipCss, slipHtml } from "./_map.mjs";
import { ON_TABLE, panelCss } from "./_panel.mjs";

const LINES = [6073, 7051, 5594, 2938], DOOR_LINES = 106, PER = 50; // the order is the agents' order
if (LINES.reduce((a, b) => a + b) !== 21656) throw new Error("the four translators are not 21,656 lines");
const P = 4.65, GAP = 4.4, SH = 58; // from one sheet to the next, a little more after every 1,000 lines, and how high
const at = (j) => j * P + Math.floor(j / 20) * GAP;
const sheets = (lines) => {
  const n = lines / PER, full = Math.floor(n), rest = (n - full) * SH;
  return Array.from({ length: full }, (_, j) => `M${(at(j) + 1.4).toFixed(2)} 1v${SH}`).join("") + `M${(at(full) + 1.4).toFixed(2)} ${(1 + SH - rest).toFixed(1)}v${rest.toFixed(1)}`;
};
const wide = (lines) => at(Math.ceil(lines / PER)) + 3;
const SY = (i) => room(i).top + 52;
const MOUTH = [AGENT.x + AGENT.s * A.mouth[0], room(0).floor - 314 * AGENT.s + AGENT.s * A.mouth[1]];
const F = room(4).top, T0 = ON_TABLE;
const CARD = { x: DOOR.x + 30, y: DOOR.y + 60, w: 42, h: SH + 20 };
const star = (x, y, r) => `M${x - r} ${y}H${x + r}M${x} ${y - r}V${y + r}M${x - r * 0.7} ${y - r * 0.7}L${x + r * 0.7} ${y + r * 0.7}M${x + r * 0.7} ${y - r * 0.7}L${x - r * 0.7} ${y + r * 0.7}`;

export default {
  id: "16",
  css: `${mapCss("#s16")}${slipCss("#s16")}${panelCss("#s16")}
#s16 .shelf { position: absolute; left: ${STRIP.x}px; height: ${SH + 2}px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.5; }
#s16 .cnt { position: absolute; left: ${STRIP.x}px; font: var(--display-w) 30px/1 var(--display); color: var(--link); white-space: nowrap; }
#s16 .new { position: absolute; left: ${STRIP.x + at(122)}px; top: ${SY(0)}px; width: 4px; height: ${SH + 1}px; background: var(--link); transform-origin: 50% 100%; }
#s16 .atdoor { position: absolute; left: ${CARD.x}px; top: ${CARD.y}px; width: ${CARD.w}px; height: ${CARD.h}px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 4px; background: var(--surface); }
#s16 .atdoor svg { position: absolute; left: 12px; top: 8px; width: 16px; height: ${SH + 2}px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.5; }
#s16 .lead path { stroke: var(--ink); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
#s16 .said path { stroke: var(--link); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
#s16 .said circle { fill: var(--bg); }
#s16 .said .go { stroke-dasharray: 100 110; }
#s16 .kick { position: absolute; left: 26px; font: 600 17px/1 "JetBrains Mono", monospace; letter-spacing: 3.2px; color: var(--ink2); white-space: nowrap; }
#s16 .big { position: absolute; left: 22px; font: var(--display-w) 112px/1 var(--display); color: var(--link); white-space: nowrap; }
#s16 .un { position: absolute; font: var(--display-w) 44px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s16 .sc { position: absolute; left: 26px; font: 500 16.5px/1 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--muted); white-space: nowrap; }
#s16 .r2 { position: absolute; left: 0; right: 0; border-top: 1.5px solid var(--line); }
#s16 .k { position: absolute; left: 26px; font: 500 21px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s16 .sm { position: absolute; left: ${STRIP.x}px; font: 500 17.5px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--ink2); white-space: nowrap; }
#s16 .sm b { font-weight: 700; letter-spacing: 3px; color: var(--link); }`,
  html(ctx) {
    const n = (x) => x.toLocaleString("en-US");
    return `${ctx.fig(ctx.seg.fig, "DRAWN TO ONE SCALE")}
<div class="map core">${ctx.plate("core")}</div>${boxesHtml("s16-boxes")}${railHtml("THE CORE", "s16-rail")}
<div class="map rooms" id="s16-rooms">${ctx.plate("rooms")}</div>
${routesHtml("s16")}
<div class="map front">${ctx.plate("front")}</div>
${platesHtml("s16", 5)}${roomNames("s16", 4)}
${LINES.map((l, i) => `<div class="cnt" id="s16-cnt${i}" style="top:${room(i).top + 11}px">${n(l)} lines</div><svg class="shelf" id="s16-sh${i}" style="top:${SY(i)}px;width:${wide(l).toFixed(1)}px" viewBox="0 0 ${wide(l).toFixed(1)} ${SH + 2}"><path d="${sheets(l)}"/></svg>`).join("")}
<div class="new" id="s16-new"></div>
${leafHtml("s16-leaf")}
${namesHtml("s16-names")}
<div class="atdoor" id="s16-atdoor"><svg viewBox="0 0 16 ${SH + 2}"><path d="${sheets(DOOR_LINES)}"/></svg></div>
<svg class="over lead"><path id="s16-lead" d="M${T0.x + T0.w} ${T0.y + 96}H607V${CARD.y + CARD.h / 2}H${CARD.x}" pathLength="100"/></svg>
<svg class="over said"><g id="s16-star"><circle cx="${MOUTH[0]}" cy="${MOUTH[1]}" r="12"/><path d="${star(MOUTH[0], MOUTH[1], 8.5)}"/></g><path class="go" id="s16-go" d="M${AGENT.x + 4} ${SY(0) + 30}H${STRIP.x + at(122) + 16}M${STRIP.x + at(122) + 27} ${SY(0) + 20}l-11 10l11 10" pathLength="100"/></svg>
<div class="pn" id="s16-pn" style="left:${T0.x}px;top:${T0.y}px;width:${T0.w}px;height:${T0.h}px">
<div class="kick" id="s16-k0" style="top:24px">THE ONE DOOR</div><div class="big" id="s16-n0" style="top:46px" data-layout-allow-overlap>${DOOR_LINES}</div><div class="un" id="s16-u0" style="left:172px;top:102px">lines</div>
<div class="r2" id="s16-r0" style="top:170px"></div>
<div class="kick" id="s16-k1" style="top:192px">THE FOUR TRANSLATORS</div><div class="big" id="s16-n1" style="top:214px" data-layout-allow-overlap>21,656</div><div class="un" id="s16-u1" style="left:282px;top:270px">lines</div>
<div class="sc" id="s16-sc" style="top:338px">ONE SCALE: ONE SHEET IS 50 LINES</div>
<div class="r2" id="s16-r1" style="top:370px"></div>
<div class="kick" id="s16-k2" style="top:388px">NEW MESSAGES FROM CLAUDE CODE</div>
<div class="k" id="s16-l0" style="top:419px">thinking_tokens</div><div class="k" id="s16-l1" style="top:445px">vcs_state_changed</div><div class="k" id="s16-l2" style="top:471px">permission_check_status</div>
</div>
<div class="sm" id="s16-sm0" style="top:${F + 18}px"><b>NOT YET RELEASED</b></div>
<div class="sm" id="s16-sm1" style="top:${F + 49}px">OPENCODE, THE NEXT AGENT: 33 FILES OF ITS OWN.</div>
<div class="sm" id="s16-sm2" style="top:${F + 78}px">OF 1,375 LINES ADDED TO THE CORE, NONE HAS ITS NAME.</div>
${slipHtml("s16", ["calculator"])}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const four = [0, 1, 2, 3], K = (n) => $$("#s16-rooms .K-" + n);
    tl.fromTo(K("fill4"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    // the names, where they would have been
    const g = $$("#s16-names g");
    g.forEach((x, b) => tl.fromTo(x, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, S + 0.1 + ((b % 9) * 6 + Math.floor(b / 9)) * 0.02));
    // they have moved: through the door
    const m = w("moved") - 0.45;
    H.door($("#s16-leaf"), m - 0.2, w("door") - 0.1);
    g.forEach((x, b) => {
      const box = G.BOXES[b], t = m + ((8 - (b % 9)) * 6 + Math.floor(b / 9)) * 0.011;
      tl.fromTo(x, { x: 0, y: 0, scale: 1 }, { x: 712 - box[0] - 20, y: 742 - box[1] + (b % 6) * 11, scale: 0.45, duration: 0.42, ease: "power2.in", immediateRender: false }, t);
      tl.fromTo(x, { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, t + 0.36);
    });
    four.forEach((i) => {
      H.route($("#s16-way" + i), m + 0.5 + i * 0.1, 0.35);
      tl.fromTo($("#s16-way" + i), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, w("door") + 0.2);
    });
    // the door, about a hundred lines
    const d = w("door");
    tl.fromTo($("#s16-pn"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, d - 0.3);
    tl.fromTo($("#s16-rail"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none" }, d - 0.25);
    k.fade([$("#s16-n0"), $("#s16-u0")], d + 0.1, 0.25);
    k.countUp($("#s16-n0"), d + 0.1, w("hundred") - d + 0.15, 0, 106);
    k.draw([$("#s16-lead")], w("about"), 0.4, 0);
    k.pop($("#s16-atdoor"), w("hundred"), { from: 0.5, dur: 0.4 });
    // the four translators behind it
    const f = w("four"), R = 2.3, V = G.WIDE[1] / R;
    k.fade($("#s16-k1"), f - 0.15, 0.35);
    k.fade([$("#s16-n1"), $("#s16-u1")], f + 0.1, 0.25);
    k.countUp($("#s16-n1"), f + 0.1, R + 0.1, 0, 21656);
    four.forEach((i) => {
      H.wipe($("#s16-sh" + i), f + 0.2, G.WIDE[i] / V);
      k.rise($("#s16-cnt" + i), f + 0.2 + G.WIDE[i] / V - 0.3, { y: 8, dur: 0.4 });
    });
    k.fade($("#s16-sc"), w("behind") + 0.1, 0.35);
    // what came next, in small print
    k.fade([$("#s16-sm0"), $("#s16-sm1"), $("#s16-sm2")], w("twenty") + 0.2, 0.4);
    // and when an agent starts to talk differently, its translator has to learn it
    tl.fromTo($("#s16-k2"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("agent") - 0.1);
    k.rise([$("#s16-l0"), $("#s16-l1"), $("#s16-l2")], w("starts") - 0.05, { y: 10, dur: 0.35, stagger: 0.28 });
    k.pop($("#s16-star"), w("differently"), { from: 0.3, dur: 0.4 });
    k.draw([$("#s16-go")], w("translator") - 0.1, 0.7, 0);
    tl.fromTo($("#s16-new"), { scaleY: 0 }, { scaleY: 1, duration: 0.4, ease: "back.out(2)" }, w("learn") - 0.05);
  }, { WIDE: LINES.map((l) => +wide(l).toFixed(1)) }),
  sfx(ctx) {
    return [
      { name: "whoosh", at: ctx.word("moved") - 0.3, vol: 0.18 }, { name: "lock", at: ctx.word("door") + 0.2, vol: 0.22 },
      { name: "tick", at: ctx.word("hundred"), vol: 0.22 }, { name: "pencil", at: ctx.word("four") + 0.2, vol: 0.22 },
      { name: "page", at: ctx.word("agent") - 0.1, vol: 0.14 }, { name: "seal", at: ctx.word("learn"), vol: 0.22 },
    ];
  },
};
