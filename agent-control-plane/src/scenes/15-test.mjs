// 15 · Night. The rule again, and the test that keeps it. A reading line goes down the cabinet: no
// name, OK. Then two lines with the word calculator go into one drawer. The line starts again, stops
// at that drawer, and the test says what it really said (lab/out.txt, step 4).

import { withKit } from "./_motion.mjs";
import { CORE, DISPATCHER, SMALL, smallCell } from "../../assets/plates/src/geo.mjs";
import { boxesHtml, leafHtml, mapCss, platesHtml, railHtml, roomNames, slipCss, slipHtml } from "./_map.mjs";
import { OVER_ROOMS, panelCss, panelHtml } from "./_panel.mjs";

const O = OVER_ROOMS;
const RULE = { ...O, h: 126 }, TEST = { ...O, y: O.y + 124, h: O.h - 124 }; // the rule ends at the first floor
const [DX, DY] = smallCell(DISPATCHER);
const TOP = SMALL.y - 8, STOP = DY + SMALL.ch + 2 - TOP, END = CORE.b - 6 - TOP;
const SHEET = { x: 122, y: 484, w: 456, h: 216 };

export default {
  id: "15",
  css: `${mapCss("#s15")}${slipCss("#s15")}${panelCss("#s15")}
#s15 .quote { position: absolute; left: 24px; top: 45px; font: italic var(--serif-w) 47px/1.15 var(--serif); color: var(--ink); white-space: nowrap; padding-right: 14px; }
#s15 .ul { position: absolute; left: 26px; top: 102px; width: 776px; height: 4px; border-radius: 2px; background: var(--link); transform-origin: 0 50%; }
#s15 .kick { position: absolute; left: 26px; top: 19px; font: 600 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--link); white-space: nowrap; }
#s15 .tf { position: absolute; left: 158px; top: 24px; font: 500 19px/1 "JetBrains Mono", monospace; color: var(--muted); white-space: nowrap; }
#s15 .lamp { position: absolute; top: 10px; height: 38px; box-sizing: border-box; border-radius: 19px; border: 2px solid color-mix(in oklab, var(--ink) 34%, transparent); display: grid; place-items: center; font: 600 20px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); }
#s15 .lamp b { position: absolute; inset: -2px; border-radius: 19px; display: grid; place-items: center; font: inherit; font-weight: 700; color: var(--bg); background: var(--ink); }
#s15 .lamp .bad { background: var(--link); }
#s15 .lamp u { position: absolute; inset: -2px; border-radius: 19px; border: 3px solid var(--link); box-sizing: border-box; text-decoration: none; }
#s15 .o { position: absolute; left: 26px; font: 500 21.5px/1.3 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; padding-right: 4px; }
#s15 .o.cmd { color: var(--muted); }
#s15 .o.red { font-weight: 700; color: var(--link); }
#s15 .dv { position: absolute; left: 24px; right: 24px; top: 270px; border-top: 2px dashed var(--con); }
#s15 .n56 { position: absolute; left: 24px; top: 287px; font: var(--display-w) 84px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s15 .m56 { position: absolute; left: 126px; top: 299px; font: 500 21px/32px "JetBrains Mono", monospace; letter-spacing: 1.8px; color: var(--ink2); white-space: nowrap; }
#s15 .scan { position: absolute; left: ${CORE.x + 4}px; top: ${TOP - 70}px; width: ${CORE.w - 8}px; height: 73px; border-bottom: 3.5px solid var(--link); box-sizing: border-box; background: linear-gradient(to bottom, transparent, color-mix(in oklab, var(--link) 34%, transparent)); }
#s15 .clip { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; clip-path: inset(${TOP}px ${1920 - CORE.x - CORE.w}px ${1080 - CORE.b}px ${CORE.x}px); }
#s15 .dr rect { fill: var(--link); stroke: var(--link); stroke-width: 2.6; }
#s15 .dr path { stroke: var(--link); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
#s15 .sh { position: absolute; left: ${SHEET.x}px; top: ${SHEET.y}px; width: ${SHEET.w}px; height: ${SHEET.h}px; box-sizing: border-box; border: 2.4px solid var(--link); border-radius: 8px; background: var(--surface); box-shadow: 0 22px 40px -22px rgba(0,0,0,.6); z-index: 3; }
#s15 .sh .p { position: absolute; left: 18px; top: 19px; font: 500 15.6px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s15 .sh .r { position: absolute; left: 0; right: 0; top: 52px; border-top: 1.5px solid var(--line); }
#s15 .sh .c { position: absolute; left: 18px; font: 600 23px/1.3 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s15 .sh .c i { font-style: normal; font-weight: 400; color: var(--muted); }
#s15 .sh .c b { font-weight: 700; color: var(--link); }
#s15 .sh .w { position: absolute; left: 18px; top: 176px; font: 500 15.6px/1 "JetBrains Mono", monospace; letter-spacing: 1.2px; color: var(--muted); white-space: nowrap; }`,
  html(ctx) {
    const cx = DX + SMALL.cw / 2;
    return `${ctx.fig(ctx.seg.fig, "A TEST READS THE CORE")}
<div class="map core">${ctx.plate("core")}</div>${boxesHtml("s15-boxes")}${railHtml("THE CORE")}
<div class="map rooms" id="s15-rooms">${ctx.plate("rooms")}</div>
<div class="map front">${ctx.plate("front")}</div>
${platesHtml("s15", 5)}${roomNames("s15", 4)}
${leafHtml("s15-leaf")}
<div class="pn" id="s15-pr" style="left:${RULE.x}px;top:${RULE.y}px;width:${RULE.w}px;height:${RULE.h}px"><div class="kick">THE RULE</div><div class="quote" id="s15-quote">“No core file may name a specific agent ...”</div><div class="ul" id="s15-ul"></div></div>
${panelHtml("s15-pt", TEST, "the test", "", `<div class="tf" id="s15-tf">reads all 489 files</div><div class="o cmd" id="s15-cmd" style="top:76px">$ python -m unittest tests.test_modularity</div>
<div class="lamp" style="left:654px;width:92px">OK<b id="s15-ok">OK</b></div><div class="lamp" style="left:762px;width:194px">FAILED<b class="bad" id="s15-bad">FAILED</b><u id="s15-if"></u></div>
<div class="o" id="s15-o0" style="top:124px">Ran 3 tests in 1.776s</div><div class="o" id="s15-o1" style="top:168px">OK</div>
<div class="o" id="s15-r0" style="top:124px">AssertionError: core code names an agent; ...</div>
<div class="o red" id="s15-r1" style="top:168px">  services/cowork_agent/engine/dispatcher.py:39: calculator (string)</div>
<div class="o" id="s15-r2" style="top:212px">FAILED (failures=1)</div>
<div class="dv" id="s15-dv"></div><div class="n56" id="s15-n56">56</div><div class="m56" id="s15-m56">OLDER MENTIONS, ON A LIST<br>THAT MAY ONLY GET SHORTER</div>`)}
<div class="clip"><div class="scan" id="s15-scan"></div></div>
<svg class="over dr"><path id="s15-lead" d="M${cx} ${DY + SMALL.ch}V${SHEET.y}" pathLength="100"/><rect id="s15-dr" x="${DX + 0.5}" y="${DY + 0.5}" width="${SMALL.cw - 2}" height="${SMALL.ch - 2}" rx="2"/></svg>
<div class="sh" id="s15-sh"><div class="p">services/cowork_agent/engine/dispatcher.py</div><div class="r"></div>
<div class="c" id="s15-c0" style="top:70px"><i>39</i>  if AGENT == <b>"calculator"</b>:</div><div class="c" id="s15-c1" style="top:110px"><i>40</i>      pass</div><div class="w" id="s15-w">TWO LINES, WRITTEN IN FOR THE TEST</div></div>
${slipHtml("s15", ["calculator"])}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const K = (n) => $$("#s15-rooms .K-" + n), scan = $("#s15-scan");
    const out = (els, at, d) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: d ?? 0.25, ease: "none", immediateRender: false }, at);
    tl.fromTo(K("fill4"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    // the rule
    tl.fromTo($("#s15-pr"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.1);
    out($("#s15-rn0"), S + 0.15, 0.25);
    H.wipe($("#s15-quote"), S + 0.35, 0.95);
    tl.fromTo($("#s15-ul"), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.inOut" }, w("keeps") + 0.05);
    // so a test reads the core's code
    tl.fromTo($("#s15-pt"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, w("test") - 0.3);
    out([$("#s15-rn1"), $("#s15-rn2"), $("#s15-rn3")], w("test") - 0.25, 0.25);
    H.wipe($("#s15-cmd"), w("test") + 0.1, 0.5);
    const r = w("reads") - 0.05, d = w("code") + 0.25 - r;
    tl.fromTo(scan, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, r);
    tl.fromTo(scan, { y: 0 }, { y: G.END + 72, duration: d, ease: "power1.inOut" }, r);
    H.wipe($("#s15-o0"), w("code") + 0.2, 0.3); H.wipe($("#s15-o1"), w("code") + 0.45, 0.12);
    k.pop($("#s15-ok"), w("code") + 0.45, { from: 0.7, dur: 0.35 });
    // and fails if a name turns up
    tl.fromTo($("#s15-bad"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    tl.fromTo($("#s15-if"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, w("fails"));
    out($("#s15-if"), w("up") + 0.3, 0.4);
    // we wrote calculator into one file
    const g = w("wrote") - 0.15;
    tl.fromTo($("#s15-dr"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, g);
    k.draw([$("#s15-lead")], g + 0.1, 0.3, 0);
    tl.fromTo($("#s15-sh"), { opacity: 0, y: -60, scale: 0.6, transformOrigin: "75% 0%" }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "power3.out" }, g + 0.15);
    H.wipe($("#s15-c0"), w("calculator") + 0.05, 0.6); H.wipe($("#s15-c1"), w("into") + 0.1, 0.15);
    k.fade($("#s15-w"), w("one") + 0.1, 0.35);
    // and the test caught it
    const c = w("and", 1);
    out([$("#s15-o0"), $("#s15-o1"), $("#s15-ok")], c - 0.15, 0.2);
    tl.fromTo(scan, { y: 0 }, { y: G.STOP, duration: 0.4, ease: "power1.out", immediateRender: false }, c);
    H.wipe($("#s15-r0"), w("test", 1) - 0.1, 0.3); H.wipe($("#s15-r1"), w("test", 1) + 0.1, 0.3); H.wipe($("#s15-r2"), w("caught") + 0.1, 0.15);
    tl.fromTo($("#s15-bad"), { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: false }, w("caught") - 0.04);
    k.fade([$("#s15-n56"), $("#s15-m56")], w("caught") + 0.2, 0.3);
  }, { END, STOP }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("test") - 0.25, vol: 0.2 }, { name: "pencil", at: ctx.word("reads"), vol: 0.2 }, { name: "tick", at: ctx.word("code") + 0.5, vol: 0.22 },
      { name: "keys", at: ctx.word("calculator") + 0.05, vol: 0.24 }, { name: "lock", at: ctx.word("caught") - 0.02, vol: 0.34 },
    ];
  },
};
