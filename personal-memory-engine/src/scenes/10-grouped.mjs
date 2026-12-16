// 10 Grouped, with a summary no AI writes. The heap of the last frame is still there; three
// cards come out of it, one at each name, and lie under the lamp upstairs as well. Then the line
// the project's rule makes of them, word for word, and a thread from each piece to its card.

import { css, house, homeLabel, card, mini, drawerFront } from "./_parts.mjs";
import { heap, heapCss, REST } from "./_heap.mjs";
import { drawer, TABLE } from "../../assets/plates/src/house-geo.mjs";

const [dx, dy, dw, dh] = drawer(0);
// [number in the notes, left edge, what the voice calls it, the text in three lines]
const THREE = [
  [0, 1004, "the morning walk", ["No calls before ten.", "I walk my daughter", "to school."]],
  [5, 1272, "the school play", ["Find a costume", "for the school play", "by the 12th."]],
  [2, 1540, "the early closing", ["School closes", "at noon", "on Friday."]],
];
const CW = 246, CY = 258, CH = 108;
// The line itself, from lab/out.txt, part 4, cut after each piece.
const SUM = ["Cluster summary (3 records, lang=en):", "Find a costume for the school play by the 12th.;", "School closes at noon on Friday.;", "No calls before ten. I walk my daughter to school."];

export default {
  id: "10",
  css: `
${css("#s10")}
${heapCss("#s10")}
#s10 .K-light .solid { fill: color-mix(in oklab, var(--ink) 15%, var(--bg)); stroke: none; }
#s10 .nm { position: absolute; width: ${CW}px; text-align: center; font: italic var(--serif-w) 28px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s10 .sum { position: absolute; left: 1004px; top: 470px; width: 782px; height: 204px; }
#s10 .sum svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
#s10 .sum .b { fill: var(--surface); stroke: var(--ink); stroke-width: 2.4; stroke-linejoin: round; } #s10 .sum .f { fill: color-mix(in oklab, var(--ink) 14%, var(--surface)); stroke: var(--ink); stroke-width: 2; stroke-linejoin: round; } #s10 .sum .r { fill: none; stroke: var(--ink); stroke-width: 1.3; opacity: 0.5; }
#s10 .sum .hd { position: absolute; left: 24px; top: 12px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
#s10 .sum .no { left: 262px; color: var(--ink); }
#s10 .sum p { position: absolute; left: 24px; margin: 0; font: 500 22px/35px "JetBrains Mono", monospace; letter-spacing: 0; color: var(--ink); white-space: nowrap; }
#s10 .sum p.me { color: var(--link); }
#s10 .wait { fill: none; stroke: var(--ink2); stroke-width: 2; stroke-dasharray: 8 7; }
#s10 .tie { fill: var(--bg); stroke: var(--ink); stroke-width: 2.2; } #s10 .tie.me { stroke: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(6, "THREE THAT BELONG TOGETHER")}
${house(ctx, "s10", { on: ["cab", "row0", "row1", "row2", "row3", "row4", "up", "night"], hide: ["hands10"] })}
${homeLabel("s10")}
<svg class="ov" viewBox="0 0 1920 1080">${drawerFront({ id: "s10-d0", x: dx, y: dy, w: dw, h: dh })}
${THREE.map(([i], n) => mini({ id: "s10-m" + n, me: i === 0, x: 545 + n * 50, y: TABLE.y - 15, w: 42, h: 28 })).join("")}</svg>
<svg class="ov" id="s10-heap" viewBox="0 0 1920 1080">${heap("s10")}</svg>
<svg class="ov" viewBox="0 0 1920 1080"><path class="go one" pathLength="100" id="s10-loop" d="M1008,204H1782Q1802,204 1802,224V364Q1802,384 1782,384H1008Q988,384 988,364V224Q988,204 1008,204Z"/></svg>
${THREE.map(([i, x, name, lines], n) => `<div class="nm" id="s10-nm${n}" style="left:${x}px;top:214px">${name}</div>${card({ id: "s10-c" + n, me: i === 0, x, y: CY, w: CW, h: CH, lines, size: 23, attr: `data-from="${[REST[i][0] - x - CW / 2, REST[i][1] - CY - CH / 2, REST[i][2]].map((v) => v.toFixed(1)).join(" ")}"` })}`).join("\n")}
<svg class="ov" viewBox="0 0 1920 1080"><path class="wait" id="s10-wait" d="M1005,471H1752L1785,504V673H1005Z"/></svg>
<div class="sum" id="s10-sum"><svg viewBox="0 0 782 204"><path class="b" d="M1,1H748L781,34V203H1Z"/><path class="f" d="M748,1V34H781Z"/><path class="r" d="M24,39H736"/></svg>
<span class="hd">MADE IN THE NIGHT,</span><span class="hd no" id="s10-no">NO AI ASKED</span>
${SUM.map((l, i) => `<p id="s10-p${i}" class="${i === 3 ? "me" : ""}" style="top:${48 + i * 36}px">${l}</p>`).join("")}</div>
<svg class="ov" viewBox="0 0 1920 1080">
<path class="go one" pathLength="100" id="s10-t1" d="M1672,571C1742,524 1440,452 1395,374"/><path class="go one" pathLength="100" id="s10-t2" d="M1474,607C1800,612 1790,500 1663,374"/><path class="hot" pathLength="100" id="s10-t0" d="M1020,643C956,610 966,450 1127,374"/>
<circle class="tie" id="s10-k1" cx="1395" cy="370" r="6"/><circle class="tie" id="s10-k2" cx="1663" cy="370" r="6"/><circle class="tie me" id="s10-k0" cx="1127" cy="370" r="6"/></svg>
<div class="tag" id="s10-ex" style="left:1004px;top:700px">THE GROUP IS AN EXAMPLE, THE LINE A LOCAL RUN</div>
<div class="fine" id="s10-fine" style="left:1004px;top:752px">In the project's own test this made finding no better:<br>the right memory was in the first ten, before and after.</div>`;
  },
  motion(tl, S, T, k, seg) {
    const { $ } = k, w = (x, n) => k.word(seg, x, n);
    const three = [0, 5, 2], at = [w("morning"), w("play") - 0.25, w("early")];
    // the others step back, so that the three show through
    const g = w("groups") - 0.45;
    for (let i = 0; i < 40; i++) if (!three.includes(i)) {
      tl.fromTo($("#s10-h" + i), { opacity: 1 }, { opacity: 0.2, duration: 0.8, ease: "none" }, g + (i % 7) * 0.05);
      tl.fromTo($("#s10-h" + i), { opacity: 0.2 }, { opacity: 0, duration: 0.7, ease: "none", immediateRender: false }, at[2] + 0.5 + (i % 7) * 0.05);
    }
    // the lamp has been on since the last frame; a card goes up to it with each name
    const drawers = [[452, 665.5], [612, 665.5], [516, 665.5]];
    three.forEach((i, n) => {
      const t = at[n] - 0.3, h = $("#s10-h" + i), c = $("#s10-c" + n), [x, y, rotation] = c.dataset.from.split(" ").map(Number);
      tl.fromTo(h, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none" }, t + 0.1);
      tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t);
      tl.fromTo(c, { x, y, rotation, scale: 0.95 }, { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.6, ease: "power2.inOut" }, t);
      k.rise($("#s10-nm" + n), t + 0.4, { y: 8, dur: 0.4 });
      const mi = $("#s10-m" + n), [x0, y0] = drawers[n];
      tl.fromTo(mi, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, t);
      tl.fromTo(mi, { x: x0, y: y0 }, { x: 545 + n * 50, y: 533, duration: 0.6, ease: "power2.inOut" }, t);
    });
    k.rise($("#s10-ex"), at[0] + 0.5, { y: 8 });
    k.fade($("#s10-wait"), at[2] + 0.5, 0.4);
    // the group, and its summary
    k.draw([$("#s10-loop")], w("group") - 0.1, 0.8, 0);
    const s = w("summary") - 0.1;
    k.rise($("#s10-sum"), s, { y: 18, dur: 0.5 });
    k.typeOn($("#s10-p0"), s + 0.25, 0.7);
    k.fade($("#s10-fine"), s, 0.5);
    k.fade($("#s10-no"), w("ai") - 0.05, 0.3);
    const f = w("first") - 0.35;
    for (let i = 1; i < 4; i++) k.typeOn($("#s10-p" + i), f + (i - 1) * 0.42, 0.4);
    // and the threads back
    const l = w("links") - 0.1;
    ["1", "2", "0"].forEach((n, i) => { k.draw([$("#s10-t" + n)], l + i * 0.14, 0.6, 0); k.pop($("#s10-k" + n), l + i * 0.14 + 0.5, { from: 0.2, dur: 0.3 }); });
  },
  sfx(ctx) {
    const t = (x, o) => ctx.word(x) + o;
    return [{ name: "page", at: t("morning", -0.3), vol: 0.2 }, { name: "page", at: t("play", -0.5), vol: 0.2 }, { name: "page", at: t("early", -0.3), vol: 0.2 }, { name: "pencil", at: t("group", -0.1), vol: 0.2 }, { name: "keys", at: t("summary", 0.15), vol: 0.2 }, { name: "keys", at: t("first", -0.35), vol: 0.22 }, { name: "pencil", at: t("links", -0.1), vol: 0.2 }];
  },
};
