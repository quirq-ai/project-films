// 02 · One small question, written on a slip. The slip then goes to its place at the left, where it
// waits for the rest of the film. Two of the agents are programs: the app starts them (their eyes
// light up) and writes to them. The other two are awake from the start, behind a web address.

import { withKit } from "./_motion.mjs";
import { mapCss, slipCss, slipHtml } from "./_map.mjs";
import { agentsCss, agentX, eyesHtml, mouthAt, namesOnAgents } from "./_agents.mjs";

const CMD = [["claude -p", "--input-format stream-json ..."], ["codex app-server", "--listen stdio://"]];
const ADDR = ["127.0.0.1:8642", "127.0.0.1:18789"];
const PAIR = [[128, 936], [984, 1792]], Y = 628;

export default {
  id: "02",
  css: `${agentsCss("#s02")}${slipCss("#s02")}
#s02 .run { position: absolute; width: 388px; height: 76px; margin-left: -194px; top: ${Y}px; box-sizing: border-box; background: var(--surface); border: 1.8px solid var(--ink); border-radius: 6px; padding: 9px 16px; font: 500 18px/28px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s02 .run .ps { color: var(--link); }
#s02 .web { text-align: center; padding: 0; line-height: 72px; font-size: 27px; font-weight: 600; }
#s02 .plug { stroke: var(--ink); stroke-width: 2.4; stroke-dasharray: 100 110; }
#s02 .br path { stroke: var(--ink); stroke-width: 2; stroke-dasharray: 100 110; }
#s02 .sort { position: absolute; top: ${Y + 112}px; text-align: right; font: var(--display-w) 40px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .sub { position: absolute; top: ${Y + 168}px; text-align: right; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s02 .note { position: absolute; width: 56px; height: 38px; margin: -19px 0 0 -28px; display: grid; place-items: center; background: var(--surface); border: 2px solid var(--ink); border-radius: 3px; box-sizing: border-box; font: italic var(--serif-w) 27px/1 var(--serif); color: var(--ink); }
#s02 .slip .q { white-space: pre; }`,
  html(ctx) {
    const at = ([a, b]) => `left:${a}px;width:${b - a}px`;
    return `<div class="row" id="s02-row">${ctx.plate("agents")}</div>
${namesOnAgents("s02")}
${eyesHtml("s02")}
<svg class="over">${[0, 1, 2, 3].map((i) => `<path class="plug" id="s02-plug${i}" d="M${agentX[i]} 594V${Y}" pathLength="100"/>`).join("")}</svg>
${CMD.map(([a, b], i) => `<div class="run" id="s02-run${i}" style="left:${agentX[i]}px"><div><span class="ps">$ </span>${a}</div><div>  ${b}</div></div>`).join("")}
${ADDR.map((a, i) => `<div class="run web" id="s02-run${i + 2}" style="left:${agentX[i + 2]}px">${a}</div>`).join("")}
<svg class="over br">${PAIR.map(([a, b], i) => `<path id="s02-br${i}" d="M${a} ${Y + 84}v10H${b}v-10" pathLength="100"/>`).join("")}</svg>
<div class="sort" id="s02-sort0" style="${at(PAIR[0])}">programs the app has to start</div><div class="sort" id="s02-sort1" style="${at(PAIR[1])}">already running, at a web address</div>
<div class="sub" id="s02-sub1" style="${at(PAIR[1])}">BOTH ADDRESSES ARE ON THIS MACHINE</div>
${[0, 1, 2, 3].map((i) => `<div class="note" id="s02-note${i}" data-layout-allow-overlap style="left:${mouthAt(i)[0]}px;top:${mouthAt(i)[1]}px">?</div>`).join("")}
${slipHtml("s02")}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const four = [0, 1, 2, 3], slip = $("#s02-slip");
    // the same four, still standing there. Two of them are not running: their eyes go out
    const off = [$("#s02-eyes0"), $("#s02-eyes1")];
    tl.fromTo(off, { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none" }, S + 0.1);
    tl.fromTo(off, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.16, immediateRender: false }, w("start") + 0.05);
    // the question, large, in the middle: it is written as it is said
    tl.fromTo(slip, { opacity: 0, x: 628, y: 10, scale: 2.1, rotation: -4 }, { opacity: 1, x: 628, y: -56, scale: 2.1, rotation: -1.2, duration: 0.5, ease: "power3.out" }, S + 0.2);
    k.typeOn($("#s02-q"), w("what") - 0.05, w("twenty-three") + 0.55 - w("what"));
    tl.fromTo(slip, { x: 628, y: -56, scale: 2.1, rotation: -1.2 }, { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.75, ease: "power3.inOut", immediateRender: false }, w("Two") - 0.42);
    // two are programs the app starts, and writes to
    [0, 1].forEach((i) => {
      k.draw([$("#s02-plug" + i)], w("these") + i * 0.14, 0.3, 0);
      k.rise($("#s02-run" + i), w("these") + 0.08 + i * 0.14, { y: 16, dur: 0.45 });
    });
    k.draw([$("#s02-br0")], w("programs") - 0.15, 0.6, 0);
    k.rise($("#s02-sort0"), w("programs") - 0.05, { y: 12, dur: 0.45 });
    // two are already running, and answer at a web address
    [2, 3].forEach((i) => {
      k.draw([$("#s02-plug" + i)], w("other") + (i - 2) * 0.14, 0.3, 0);
      k.rise($("#s02-run" + i), w("other") + 0.1 + (i - 2) * 0.14, { y: 16, dur: 0.45 });
    });
    k.draw([$("#s02-br1")], w("already") - 0.15, 0.6, 0);
    k.rise($("#s02-sort1"), w("already") - 0.05, { y: 12, dur: 0.45 });
    k.rise($("#s02-sub1"), w("answer") - 0.1, { y: 8, dur: 0.4 });
    // what the app writes goes in at the mouth, or through the address
    const write = [w("write"), w("write") + 0.18, w("answer"), w("answer") + 0.18];
    four.forEach((i) => {
      const n = $("#s02-note" + i);
      tl.fromTo(n, { opacity: 0, y: 270, scale: 1 }, { opacity: 1, y: 190, scale: 1, duration: 0.22, ease: "none" }, write[i] - 0.15);
      tl.fromTo(n, { y: 190, scale: 1 }, { y: 0, scale: 0.5, duration: 0.5, ease: "power2.in", immediateRender: false }, write[i] + 0.07);
      tl.fromTo(n, { opacity: 1 }, { opacity: 0, duration: 0.14, ease: "none", immediateRender: false }, write[i] + 0.5);
    });
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.25, vol: 0.22 },
      { name: "keys", at: ctx.word("what"), vol: 0.22 },
      { name: "whoosh", at: ctx.word("Two") - 0.4, vol: 0.14 },
      { name: "lock", at: ctx.word("start"), vol: 0.2 },
      { name: "tick", at: ctx.word("write") + 0.45, vol: 0.16 },
      { name: "tick", at: ctx.word("answer") + 0.45, vol: 0.16 },
    ];
  },
};
