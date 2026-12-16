// 06 · A command inside a word. The next quote mark is not the closing one: it belongs to the
// command in the brackets. The command drops one level, the glass goes down with it and reads its
// shape there, with a switch of that level's own, and they come back up. The spaces are counted as
// the glass passes them. Then one bracket closes under all 24 characters.

import { stage, stageCss, glass, staged } from "./_stage.mjs";
import { switchBox, switchCss, smallCss, SWITCH } from "./_bench.mjs";
import { left, right, mid, TOP, CH, DROP } from "../../assets/plates/src/stage-geo.mjs";

const L = left(12), R = right(24), Y = TOP + DROP; // the lower level
const inner = (a, b) => `M${left(a) + 4} ${Y + 78}V${Y + 88}H${right(b) - 4}V${Y + 78}`;

export default {
  id: "06",
  css: `${stageCss("#s06")}${switchCss("#s06")}${smallCss("#s06")}
#s06 #s06-low .L-lbl, #s06 #s06-low .K-ends, #s06 #s06-low .K-char { display: none; }
#s06 .own { left: 944px; top: 756px; font-size: 32px; }
#s06 .notc { left: ${mid(17)}px; top: 430px; transform: translateX(-50%); }
#s06 .cmd { left: ${(L + R) / 2}px; top: 430px; transform: translateX(-50%); color: var(--ink2); }
#s06 .hole { stroke: var(--con); stroke-width: 1.6; }
#s06 .hot { stroke: var(--link); stroke-width: 4; }
#s06 .cnt { position: absolute; left: 134px; top: 566px; width: 380px; }
#s06 .cnt .b { position: absolute; left: -4px; top: 28px; width: 160px; height: 170px; font: var(--display-w) 190px/0.9 var(--display); color: var(--link); }
#s06 .cnt .b span { position: absolute; left: 0; top: 0; }
#s06 .cnt .u { position: absolute; left: 0; top: 0; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--ink2); white-space: nowrap; }
#s06 .cnt .r { position: absolute; left: 0; top: 214px; width: 360px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
#s06 .cnt .t { position: absolute; left: 0; top: 232px; font: var(--display-w) 62px/1.05 var(--display); color: var(--ink); white-space: nowrap; }
#s06 .dot { fill: var(--link); stroke: none; }
#s06 .num { position: absolute; top: 250px; width: 34px; text-align: center; font: 600 24px/1 "JetBrains Mono", monospace; color: var(--link); background: var(--bg); border-radius: 6px; }`,
  html(ctx) {
    return `${ctx.fig(3, "BASH · THE FIRST READING, FOR THE SHAPE")}
${stage(ctx, "s06", { words: ["cp", "bare", "quoted"], labels: { cp: "a word", bare: "a word", quoted: "one word" } })}
<svg class="ov"><path id="s06-open" class="br" pathLength="100" d="M471 372V383H688M697 383H703M712 383H717M726 383H730"/>
<g id="s06-ptrg"><path id="s06-ptr" pathLength="100" stroke="var(--link)" stroke-width="2.4" d="M${mid(17)} 424V362M${mid(17) - 8} 372L${mid(17)} 362L${mid(17) + 8} 372"/></g>
<rect id="s06-qr" class="hot" pathLength="100" x="${left(17) + 1}" y="${TOP - 2}" width="32" height="${CH + 4}" rx="5"/>
<rect id="s06-b0" class="hot" pathLength="100" x="${left(10) + 1}" y="${TOP - 2}" width="66" height="${CH + 4}" rx="5"/>
<rect id="s06-b1" class="hot" pathLength="100" x="${left(25) + 1}" y="${TOP - 2}" width="32" height="${CH + 4}" rx="5"/>
<path id="s06-cm" pathLength="100" stroke="var(--link)" stroke-width="2.6" d="M${L + 3} 372V383H${R - 3}V372"/>
<g id="s06-lift"><path class="hole" pathLength="100" d="M${L - 1} ${TOP + CH + 14}V${Y - 6}M${R + 1} ${TOP + CH + 14}V${Y - 6}"/><path pathLength="100" stroke="var(--ink)" stroke-width="2.4" d="M${L - 16} ${Y + 68}H${R + 16}M${L - 16} ${Y + 76}H${R + 16}"/></g>
<path id="s06-i0" class="br" pathLength="100" d="${inner(12, 15)}"/><path id="s06-i1" class="br" pathLength="100" d="${inner(17, 24)}"/></svg>
<div class="say notc" id="s06-notc">not the closing one</div>
<div class="say cmd" id="s06-cmd">a command of its own</div>
<div class="cnt" id="s06-cnt"><div class="b"><span id="s06-n0" data-layout-allow-overlap>0</span><span id="s06-n1" data-layout-allow-overlap>1</span><span id="s06-n2" data-layout-allow-overlap>2</span><span id="s06-n3" data-layout-allow-overlap>3</span></div><div class="u" id="s06-u" data-layout-allow-overlap>SPACES PASSED</div><div class="r" id="s06-r"></div><div class="t" id="s06-t">and still one word</div></div>
<div class="sw" id="s06-low" style="${switchBox((L + R) / 2, 840, 0.8)}">${ctx.plate("switch")}</div>
<div class="say own" id="s06-own">a switch of its own</div>
<div class="small" id="s06-ver" style="left:134px;top:808px">SINCE BASH 5.2. THE MAC'S BASH 3.2<br>ONLY LOOKS FOR THE CLOSING BRACKET</div>
<div class="sw" id="s06-sw" style="${switchBox(SWITCH.x, SWITCH.y)}">${ctx.plate("switch")}</div>
${[[16, 1], [21, 2], [26, 3]].map(([i, n]) => `<div class="num" id="s06-m${n}" style="left:${left(i)}px" data-layout-allow-overlap>${n}</div>`).join("")}
${glass("s06", { n: 1, pairs: [[10.5, "$("]] })}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G, D = 212;
    G.start(9);
    // the switch of the line itself stays as the last frame left it
    const K = (id, x) => own(id).querySelector(".K-" + x);
    tl.fromTo(K("sw", "lever"), { rotation: 36, svgOrigin: "800 852" }, { rotation: 36, duration: 0.01 }, S);
    tl.fromTo(K("sw", "ends"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    // the count stands ready
    G.in(own("cnt"), S + 0.1, { y: 12, dur: 0.45 });
    tl.fromTo(own("r"), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.inOut" }, S + 0.2);
    ["n1", "n2", "n3"].forEach((n) => tl.fromTo(own(n), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S));
    const count = (n, t) => {
      tl.fromTo(own("n" + (n - 1)), { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "none", immediateRender: false }, t);
      tl.fromTo(own("n" + n), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out", immediateRender: false }, t + 0.04);
    };
    // the next quote mark, pointed at
    k.draw([own("qr")], w("next") - 0.02, 0.4, 0);
    k.draw([own("ptr")], w("quote") - 0.1, 0.4, 0);
    G.in(own("notc"), w("mark") - 0.1, { y: 8, dur: 0.4 });
    tl.fromTo([own("notc"), own("ptrg"), own("qr")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("belongs") + 0.15);
    // it belongs to a command, inside the brackets
    G.go(10.5, w("It") - 0.1, 0.5);
    k.draw([own("cm")], w("command") - 0.3, 0.6, 0);
    G.in(own("cmd"), w("command") - 0.2, { y: 8, dur: 0.4 });
    k.draw([own("b0"), own("b1")], w("brackets") - 0.15, 0.45, 0.2);
    tl.fromTo(own("open"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none" }, w("command") - 0.45);
    const down = w("steps") - 0.05;
    tl.fromTo([own("cm"), own("cmd")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, down - 0.2);
    // one level down
    tl.fromTo(own("lift"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, down);
    tl.fromTo(own("run-i"), { y: 0 }, { y: D, duration: 0.65, ease: "power3.inOut" }, down);
    G.go(12, down, 0.6, "power3.inOut");
    G.level(0, D, down, 0.65);
    // a switch of its own, and the shape of the command inside
    tl.fromTo(own("low"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, down + 0.35);
    G.in(own("own"), down + 0.5, { y: 10, dur: 0.4 });
    tl.fromTo(K("low", "lever"), { rotation: -36, svgOrigin: "800 852" }, { rotation: -36, duration: 0.01 }, S);
    const r0 = w("works") - 0.35, per = 0.165;
    const at = G.read(13, 24, r0, per);
    const close = (id, t) => k.draw([own(id)], t, 0.35, 0, "power2.out");
    close("i0", at(16) - 0.05);
    count(1, at(16) - 0.06);
    const turn = (a, b, t) => tl.fromTo(K("low", "lever"), { rotation: a, svgOrigin: "800 852" }, { rotation: b, duration: 0.25, ease: "back.out(1.5)", immediateRender: false }, t);
    turn(-36, 36, at(17) - 0.08);
    G.soft(21, at(21) - 0.05, 0.15);
    count(2, at(21) - 0.06);
    turn(36, -36, at(24) - 0.08);
    close("i1", at(24) + 0.02);
    // the Mac's old bash does less here, with the same result; gone before "and still one word"
    G.in(own("ver"), w("works") - 0.1, { y: 10, dur: 0.45 });
    tl.fromTo(own("ver"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("it's") - 0.5);
    // and back out
    const up = w("steps", 1) - 0.02;
    tl.fromTo([own("i0"), own("i1"), own("low"), own("own")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, up - 0.02);
    tl.fromTo(own("run-i"), { y: D }, { y: 0, duration: 0.6, ease: "power3.inOut", immediateRender: false }, up);
    tl.fromTo(own("lift"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, up + 0.35);
    G.level(D, 0, up, 0.6);
    G.go(25, up, 0.6, "power3.inOut");
    const a2 = G.read(26, 32, up + 0.66, 0.15);
    G.soft(26, a2(26) - 0.05, 0.15);
    count(3, a2(26) - 0.06);
    tl.fromTo([own("b0"), own("b1")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, up + 0.5);
    // three spaces, one word
    G.soft(16, w("spaces") + 0.1, 0.25);
    [1, 2, 3].forEach((n, i) => k.pop(own("m" + n), w("Three") - 0.05 + i * 0.2, { from: 0.4, dur: 0.35 }));
    G.bracket("quoted", w("spaces") + 0.45, 0.6);
    G.in(own("t"), w("it's") - 0.12, { y: 14, dur: 0.45 });
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("next"), vol: 0.14 },
      { name: "page", at: ctx.word("steps") - 0.05, vol: 0.2 },
      { name: "keys", at: ctx.word("works") - 0.3, vol: 0.13 },
      { name: "page", at: ctx.word("steps", 1) - 0.05, vol: 0.2 },
      { name: "tick", at: ctx.word("Three"), vol: 0.16 },
      { name: "pencil", at: ctx.word("spaces") + 0.45, vol: 0.16 },
    ];
  },
};
