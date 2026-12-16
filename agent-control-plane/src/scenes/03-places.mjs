// 03 · The obvious way: write every agent into the app. A card of ifs grows, then the same list is
// needed again for the history, the costs and the sign-in. On the left the app waits as a cabinet
// with 54 empty boxes. They fill with four names each, and a fifth agent means a line in them all.

import { withKit } from "./_motion.mjs";
import { boxesHtml, mapCss, namesHtml, railHtml, slipCss, slipHtml } from "./_map.mjs";

const CODE = [
  ['if agent == ', '"claude_code"', ":"], ["    start_claude(question)"],
  ['elif agent == ', '"codex"', ":"], ["    ask_codex(question)"],
  ['elif agent == ', '"hermes"', ":"], ["    ..."],
  ['elif agent == ', '"openclaw"', ":"], ["    ..."],
  ['elif agent == ', '"a fifth"', ":"], ["    ..."],
];
const MORE = ["its history", "its costs", "its sign-in"];
const X = 650, W = 690, LH = 57, MX = 1364, MH = 207;

export default {
  id: "03",
  css: `${mapCss("#s03")}${slipCss("#s03")}
#s03 .map .K-small, #s03 .map .K-knob, #s03 .map .K-large, #s03 .map .K-lock { display: none; }
#s03 .num { position: absolute; left: 110px; width: 480px; top: 228px; text-align: center; font: var(--display-w) 168px/1 var(--display); color: var(--ink); }
#s03 .unit { position: absolute; left: 110px; width: 480px; top: 406px; text-align: center; font: 600 18px/1 "JetBrains Mono", monospace; letter-spacing: 6px; color: var(--ink); }
#s03 .many { position: absolute; left: 110px; width: 480px; top: 306px; text-align: center; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--muted); }
#s03 .code { position: absolute; left: ${X}px; top: 206px; width: ${W}px; height: 665px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); box-shadow: 0 34px 60px -36px rgba(28,27,24,.4); }
#s03 .code .bar { height: 44px; border-bottom: 1.5px solid var(--line); display: flex; align-items: center; justify-content: space-between; padding: 0 26px; font: 600 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s03 .ln { position: absolute; left: 34px; height: ${LH}px; font: 400 35px/${LH}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s03 .ln b { font-weight: 600; }
#s03 .five { color: var(--link); }
#s03 .hole5 { position: absolute; left: 18px; right: 18px; top: ${58 + 8 * LH}px; height: ${2 * LH + 10}px; border: 2px dashed color-mix(in oklab, var(--ink) 40%, transparent); border-radius: 6px; }
#s03 .more { position: absolute; left: ${MX}px; width: ${1810 - MX}px; height: ${MH}px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); }
#s03 .wait { position: absolute; left: ${MX}px; width: ${1810 - MX}px; height: ${MH}px; box-sizing: border-box; border: 2px dashed color-mix(in oklab, var(--ink) 45%, transparent); border-radius: 12px; }
#s03 .more .t { position: absolute; left: 24px; top: 18px; font: var(--display-w) 44px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s03 .more svg { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; fill: none; }
#s03 .more path { stroke: var(--ink); stroke-width: 5; stroke-linecap: round; stroke-dasharray: 100 110; }
#s03 .more path.p { stroke: var(--con); }
#s03 .more path.n5 { stroke: var(--link); }`,
  html(ctx) {
    const line = (l, i) => `<div class="ln${i > 7 ? " five" : ""}" id="s03-l${i}" style="top:${60 + i * LH}px">${ctx.esc(l[0])}${l[1] ? `<b>${ctx.esc(l[1])}</b>${l[2]}` : ""}</div>`;
    // each small card: the same list of names again, as lines of writing
    const rows = [132, 62, 76, 98, 118].map((v, j) => `<path class="${j === 4 ? "n5" : ""}" d="M28 ${86 + j * 24}h${v}" pathLength="100"/><path class="p${j === 4 ? " n5" : ""}" d="M${28 + v + 18} ${86 + j * 24}h${[206, 262, 230, 246, 178][j]}" pathLength="100"/>`).join("");
    return `${ctx.fig(ctx.seg.fig, "THE OBVIOUS WAY")}
<div class="map" id="s03-map">${ctx.plate("core")}</div>
${boxesHtml("s03-boxes")}${namesHtml("s03-names", { fifth: true })}
${railHtml("ONE REAL APP", "s03-rail")}
<div class="many" id="s03-many">in how many places?</div>
<div class="num" id="s03-num" data-layout-allow-overlap>54</div><div class="unit" id="s03-unit">PLACES</div>
<div class="code" id="s03-code"><div class="bar"><span>EXAMPLE</span></div><div class="hole5" id="s03-hole"></div>${CODE.map(line).join("")}</div>
${MORE.map((m, i) => `<div class="wait" id="s03-wait${i}" style="top:${206 + i * (MH + 22)}px"></div>`).join("")}
${MORE.map((m, i) => `<div class="more" id="s03-more${i}" style="top:${206 + i * (MH + 22)}px"><div class="t">${m}</div><svg>${rows}</svg></div>`).join("")}
${slipHtml("s03")}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    // the app waits at the left, with its places empty
    H.on(["carc", "stand"], S + 0.05, 0.7, 0.35);
    H.on(["carcd", "standd"], S + 0.4, 0.6, 0.2);
    const boxes = $$("#s03-boxes rect"), groups = $$("#s03-names g");
    tl.fromTo(boxes, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.014 }, S + 0.35);
    // the list of ifs
    k.rise($("#s03-code"), w("write") - 0.35, { y: 26, dur: 0.55 });
    k.fade($("#s03-hole"), w("write") + 0.2, 0.4);
    const at = [w("if") - 0.05, w("do") - 0.05, w("if", 1) - 0.05, w("do", 1) - 0.05, w("But") + 0.1, w("But") + 0.35, w("also") - 0.1, w("also") + 0.15];
    at.forEach((t, i) => H.wipe($("#s03-l" + i), t, i < 4 ? 0.5 : 0.3));
    // and again for each of these: three more places that wait
    [0, 1, 2].forEach((i) => k.fade($("#s03-wait" + i), w("write") + 0.1 + i * 0.12, 0.4));
    [w("history"), w("costs"), w("sign-in")].forEach((t, i) => {
      k.rise($("#s03-more" + i), t - 0.15, { y: 22, dur: 0.5 });
      k.draw($$("#s03-more" + i + " path").slice(0, 8), t + 0.15, 0.3, 0.5);
    });
    k.rise($("#s03-many"), w("also") - 0.05, { y: 10, dur: 0.45 });
    k.fade($("#s03-rail"), w("one", 0) - 0.05, 0.4);
    // fifty-four places, four names in each
    const n = w("fifty-four");
    tl.fromTo($("#s03-many"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, n - 0.25);
    k.fade([$("#s03-num"), $("#s03-unit")], n - 0.1, 0.25);
    k.countUp($("#s03-num"), n - 0.1, 1.0, 0, 54);
    groups.forEach((g, i) => tl.fromTo(Array.from(g.children).slice(0, 4), { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, transformOrigin: "0% 50%", duration: 0.22, ease: "power2.out", stagger: 0.03 }, n - 0.1 + i * 0.017));
    // a fifth agent: one more line, in every one of them
    const f = w("fifth");
    [8, 9].forEach((i) => H.wipe($("#s03-l" + i), f - 0.05 + (i - 8) * 0.2, 0.35));
    [0, 1, 2].forEach((i) => k.draw($$("#s03-more" + i + " path").slice(8), w("agent") + 0.1 + i * 0.16, 0.35, 0.1));
    const a = w("could", 1), b = w("all") + 0.35;
    groups.forEach((g, i) => tl.fromTo(g.children[4], { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, transformOrigin: "0% 50%", duration: 0.3, ease: "power2.out" }, a + ((b - a) * i) / 54));
  }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("if"), vol: 0.2 }, { name: "keys", at: ctx.word("if", 1), vol: 0.2 },
      ...["history", "costs", "sign-in"].map((x) => ({ name: "page", at: ctx.word(x) - 0.12, vol: 0.14 })),
      { name: "tick", at: ctx.word("fifty-four"), vol: 0.2 }, { name: "tick", at: ctx.word("fifty-four") + 0.5, vol: 0.18 }, { name: "seal", at: ctx.word("fifty-four") + 0.95, vol: 0.2 },
      { name: "tick", at: ctx.word("could", 1), vol: 0.16 }, { name: "tick", at: ctx.word("changing"), vol: 0.16 }, { name: "tick", at: ctx.word("all"), vol: 0.18 },
    ];
  },
};
