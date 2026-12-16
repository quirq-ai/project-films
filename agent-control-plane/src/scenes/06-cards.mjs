// 06 · The core still has to find each agent. So each has a card with plain facts, the same three
// for all of them: the program, how to install it, where it keeps its files. Read from the cards
// in XO Space 2.3.0 (config/agents/NAME/manifest.json).

import { withKit } from "./_motion.mjs";
import { AGENTS } from "../../assets/plates/src/geo.mjs";
import { boxesHtml, mapCss, railHtml, slipCss, slipHtml } from "./_map.mjs";

export const CARD = { x: 650, w: 1160, y: 250, h: 120, gap: 14 };
const FACTS = [
  ["claude", "docs.claude.com/en/docs/claude-code/setup", "~/.claude"],
  ["codex", "learn.chatgpt.com/docs/codex/cli", "~/.codex"],
  ["hermes", "hermes-agent.nousresearch.com/docs/...", "~/.hermes"],
  ["openclaw", "docs.openclaw.ai/install", "~/.openclaw"],
];
const COL = [928, 1140, 1626];
const HEADS = ["which program", "how to install it", "its files"];
const top = (i) => CARD.y + i * (CARD.h + CARD.gap);

export default {
  id: "06",
  css: `${mapCss("#s06")}${slipCss("#s06")}
#s06 .hd { position: absolute; top: 206px; font: italic var(--serif-w) 31px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s06 .place { position: absolute; left: ${CARD.x}px; width: ${CARD.w}px; height: ${CARD.h}px; box-sizing: border-box; border: 2px dashed color-mix(in oklab, var(--ink) 45%, transparent); border-radius: 10px; }
#s06 .ask { position: absolute; left: ${CARD.x + 30}px; width: 60px; font: italic var(--serif-w) 66px/1 var(--serif); color: var(--link); }
#s06 .card { position: absolute; left: ${CARD.x}px; width: ${CARD.w}px; height: ${CARD.h}px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 10px; background: var(--surface); box-shadow: 0 22px 36px -28px rgba(28,27,24,.5); transform-origin: 0 50%; }
#s06 .card::after { content: ""; position: absolute; left: 14px; right: 14px; bottom: 12px; border-bottom: 1.4px solid var(--line); }
#s06 .nm { position: absolute; left: ${CARD.x + 30}px; font: var(--display-w) 50px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s06 .v { position: absolute; font: 500 18px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: nowrap; }
#s06 .v.big { font-size: 25px; }
#s06 .seek path { stroke: var(--link); stroke-width: 2.4; stroke-dasharray: 100 110; stroke-linecap: round; }
#s06 .foot { position: absolute; left: ${CARD.x}px; top: 806px; width: ${CARD.w}px; display: flex; justify-content: space-between; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
#s06 .foot b { font-weight: 600; letter-spacing: 0.5px; color: var(--ink); }`,
  html(ctx) {
    return `${ctx.fig(ctx.seg.fig, "A CARD EACH")}
<div class="map">${ctx.plate("core")}</div>
${boxesHtml("s06-boxes")}
${railHtml("THE CORE")}
${[0, 1, 2, 3].map((i) => `<div class="place" id="s06-pl${i}" style="top:${top(i)}px"></div><div class="ask" id="s06-ask${i}" style="top:${top(i) + 26}px">?</div>`).join("")}
<svg class="over seek">${[0, 1, 2, 3].map((i) => `<path id="s06-sk${i}" d="M602 ${top(i) + 60}H${CARD.x - 6}" pathLength="100"/>`).join("")}</svg>
${HEADS.map((h, j) => `<div class="hd" id="s06-h${j}" style="left:${COL[j]}px">${h}</div>`).join("")}
${AGENTS.map((a, i) => `<div class="card" id="s06-c${i}" style="top:${top(i)}px"></div><div class="nm" id="s06-n${i}" style="top:${top(i) + 33}px">${a}</div>${FACTS[i].map((f, j) => `<div class="v${j === 1 ? "" : " big"}" id="s06-v${i}${j}" style="left:${COL[j]}px;top:${top(i) + (j === 1 ? 52 : 48)}px">${f}</div>`).join("")}`).join("")}
<div class="foot" id="s06-foot"><span>FOUR OF THE SEVEN IT COMES WITH, 47 TO 146 LINES EACH</span><b>config/agents/claude_code/manifest.json</b></div>
${slipHtml("s06")}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const four = [0, 1, 2, 3];
    // the core looks for four agents it may not name
    four.forEach((i) => {
      k.fade($("#s06-pl" + i), S + 0.1 + i * 0.08, 0.35);
      k.draw([$("#s06-sk" + i)], w("find") - 0.35 + i * 0.1, 0.35, 0);
      k.pop($("#s06-ask" + i), w("find") - 0.15 + i * 0.12, { from: 0.5, dur: 0.4 });
    });
    // a card each
    const c = w("card") - 0.25;
    four.forEach((i) => {
      tl.fromTo($("#s06-ask" + i), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, c + i * 0.14);
      tl.fromTo($("#s06-c" + i), { opacity: 0, x: 90, rotation: 1.2 }, { opacity: 1, x: 0, rotation: 0, duration: 0.55, ease: "power3.out" }, c + i * 0.14);
      k.rise($("#s06-n" + i), c + 0.2 + i * 0.14, { y: 10, dur: 0.4 });
    });
    k.rise($("#s06-foot"), w("plain") + 0.1, { y: 8, dur: 0.45 });
    // the same three facts on every one
    [w("program"), w("install"), w("keeps")].forEach((t, j) => {
      k.rise($("#s06-h" + j), t - 0.3, { y: -8, dur: 0.4 });
      H.wipe(four.map((i) => $("#s06-v" + i + j)), t - 0.1, 0.4, false, 0.1);
    });
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("card") - 0.2, vol: 0.24 }, { name: "page", at: ctx.word("card") + 0.15, vol: 0.16 },
      ...["program", "install", "keeps"].map((x) => ({ name: "keys", at: ctx.word(x) - 0.05, vol: 0.16 })),
    ];
  },
};
