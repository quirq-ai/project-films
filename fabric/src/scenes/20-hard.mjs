// 20 · The hard part. Three questions with a picture each: a page for names, a pile of coins, an
// empty chair. The film's own rule answers the first. The other two are answered by two real
// networks built on Fabric, in their companies' own words, each with who said it and when. Names
// only, and no word about fault: the quotes do not give one.

import { box, PL, plateCss } from "./_mount.mjs";

export default {
  id: "20",
  css: `${plateCss("#s20", { hl: "p1 p2" })}
#s20 .pw { position: absolute; ${box(PL)}; }
#s20 .q { position: absolute; top: 438px; font: var(--display-w) 98px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s20 .n { position: absolute; top: 566px; font: 500 25px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--link); white-space: nowrap; }
#s20 .w { position: absolute; top: 612px; font: italic var(--serif-w) 37px/1.22 var(--serif); color: var(--ink); white-space: nowrap; }
#s20 .s { position: absolute; top: 768px; font: 500 18px/1.55 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); white-space: nowrap; }
#s20 .w span { display: inline-block; }
#s20 .foot { position: absolute; left: 0; right: 0; top: 856px; text-align: center; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const A = 122, B = 606, C = 1226;
    return `${ctx.fig(17, "WHAT THE COMPANIES HAVE TO SETTLE THEMSELVES")}
<div class="pw" id="s20-pw">${ctx.plate("hard")}</div>
<div class="q" id="s20-q1" style="left:${A}px">Who signs?</div><div class="q" id="s20-q2" style="left:${B}px">Who pays?</div><div class="q" id="s20-q3" style="left:${C}px">Who joins?</div>
<div class="n" id="s20-n1" style="left:${A}px">our example</div><div class="w" id="s20-w1" style="left:${A}px">two of three,<br>settled before<br>the first sale</div>
<div class="n" id="s20-n2" style="left:${B}px">we.trade</div><div class="w" id="s20-w2" style="left:${B}px">“additional investments<br>are not just important<br>but a necessity”</div>
<div class="s" id="s20-s2" style="left:${B}px">WE.TRADE TO ITS SHAREHOLDERS, 26 MAY 2022<br>SEEN BY GLOBAL TRADE REVIEW, 6 JUNE 2022</div>
<div class="n" id="s20-n3" style="left:${C}px">TradeLens</div><div class="w" id="s20-w3" style="left:${C}px"><span id="s20-w3a">“a viable platform [...]</span><br><span id="s20-w3b">full global industry collaboration<br>has not been achieved”</span></div>
<div class="s" id="s20-s3" style="left:${C}px">ROTEM HERSHKO, MAERSK<br>29 NOVEMBER 2022</div>
<div class="foot" id="s20-f">BOTH WERE BUILT ON HYPERLEDGER FABRIC</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // three things still to agree on, in the middle until the questions need the room
    tl.fromTo($("#s20-pw"), { x: 195, y: 200, scale: 1.22, transformOrigin: "36.5% 24%" }, { x: 0, y: 0, scale: 1, duration: 0.85, ease: "power3.inOut" }, w("who") - 0.75);
    k.group(svg, "pd p", S + 0.05, { dur: 0.6, spread: 0.3 });
    k.group(svg, "cd c", S + 0.2, { dur: 0.6, spread: 0.6 });
    k.group(svg, "hd h", S + 0.35, { dur: 0.6, spread: 0.4 });
    k.rise($("#s20-q1"), w("who") - 0.1, { y: 24, dur: 0.55 });
    k.group(svg, "p1", w("signs") - 0.1, { dur: 0.6, ease: "power1.inOut" });
    k.group(svg, "p2", w("signs") + 0.25, { dur: 0.6, ease: "power1.inOut" });
    k.rise($("#s20-q2"), w("who", 1) - 0.1, { y: 24, dur: 0.55 });
    k.rise($("#s20-q3"), w("who", 2) - 0.1, { y: 24, dur: 0.55 });
    k.rise([$("#s20-n1"), $("#s20-w1")], w("signs") + 0.35, { y: 12, dur: 0.5, stagger: 0.1 });
    // who pays
    k.rise($("#s20-n2"), w("we.trade") - 0.1, { y: 12, dur: 0.45 });
    k.rise($("#s20-w2"), w("couldn't") - 0.1, { y: 16, dur: 0.55 });
    k.rise($("#s20-s2"), w("agree") + 0.2, { y: 10, dur: 0.5 });
    // who joins
    k.rise($("#s20-n3"), w("TradeLens") - 0.1, { y: 12, dur: 0.45 });
    k.rise($("#s20-w3a"), w("viable") - 0.15, { y: 16, dur: 0.5 });
    k.rise($("#s20-s3"), w("Maersk") - 0.05, { y: 10, dur: 0.5 });
    k.rise($("#s20-w3b"), w("never") - 0.1, { y: 16, dur: 0.55 });
    k.rise($("#s20-f"), w("collaboration") + 0.1, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 },
      { name: "pencil", at: ctx.word("signs"), vol: 0.18 },
      { name: "tick", at: ctx.word("who", 1), vol: 0.14 },
      { name: "tick", at: ctx.word("who", 2), vol: 0.14 },
      { name: "page", at: ctx.word("closed"), vol: 0.18 },
      { name: "page", at: ctx.word("TradeLens"), vol: 0.18 },
    ];
  },
};
