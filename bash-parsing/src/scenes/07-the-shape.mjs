// 07 · Two commands, and nothing has run. The glass passes the ampersands and the last two words, and
// the iron frame closes: two compartments and a hinge. Under it, what the frame says in plain words,
// with two lamps that stay out. Then the same five places seen twice: by you, and by bash.

import { stage, stageCss, glass, staged } from "./_stage.mjs";
import { smallCss, tilesCss, tiles } from "./_bench.mjs";
import { left, right } from "../../assets/plates/src/stage-geo.mjs";

const A = [left(0) - 18, right(32) + 18], B = [left(37) - 18, right(46) + 18]; // as wide as the compartments

export default {
  id: "07",
  css: `${stageCss("#s07")}${smallCss("#s07")}${tilesCss("#s07")}
#s07 .room { position: absolute; top: 436px; height: 122px; box-sizing: border-box; border: 2px solid var(--con); border-radius: 8px; }
#s07 .room .t { position: absolute; left: 0; right: 0; top: 18px; text-align: center; font: var(--display-w) 50px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s07 .room .n { position: absolute; left: 0; right: 0; top: 82px; display: flex; justify-content: center; align-items: center; gap: 12px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--link); white-space: nowrap; }
#s07 .room .n u { width: 15px; height: 15px; border-radius: 50%; border: 2.4px solid var(--link); box-sizing: border-box; }
#s07 .if { left: ${(A[1] + B[0]) / 2}px; top: 578px; transform: translateX(-50%); font-size: 34px; background: var(--bg); padding: 0 10px; }
#s07 .hl { stroke: var(--link); stroke-width: 4; }
#s07 .col { position: absolute; top: 650px; height: 214px; }
#s07 .col .h { position: absolute; left: 0; top: 0; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink2); white-space: nowrap; }
#s07 .col .line { position: absolute; left: 0; top: 36px; height: 2px; background: var(--line); }
#s07 .you { left: 134px; width: 560px; } #s07 .you .line { width: 560px; }
#s07 .bash { left: 860px; width: 920px; } #s07 .bash .line { width: 920px; }
#s07 .you .v { position: absolute; left: 0; top: 84px; font: 500 72px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s07 .five { position: absolute; left: 600px; top: 56px; font: var(--display-w) 62px/1 var(--display); color: var(--link); white-space: nowrap; }
#s07 .five small { display: block; margin-top: 8px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); }`,
  html(ctx) {
    const room = (id, [x0, x1], t) => `<div class="room" id="s07-${id}" style="left:${x0}px;width:${x1 - x0}px"><div class="t" id="s07-${id}t">${t}</div><div class="n" id="s07-${id}n"><u></u>NOT RUN YET</div></div>`;
    return `${ctx.fig(4, "BASH · THE SHAPE OF THE LINE")}
${stage(ctx, "s07", { words: ["cp", "bare", "quoted", "echo", "saved"], labels: { cp: "a word", bare: "a word", quoted: "one word", echo: "a word", saved: "a word" }, frame: true, soft: [16, 21, 26] })}
${room("ra", A, "copy the file, with the date in front of its name")}${room("rb", B, "say it is saved")}
<svg class="ov"><path id="s07-arr" pathLength="100" stroke="var(--link)" stroke-width="3" d="M${A[1] + 8} 497H${B[0] - 10}M${B[0] - 24} 486L${B[0] - 10} 497L${B[0] - 24} 508"/>
<rect id="s07-f" class="hl" pathLength="100" x="${left(3) - 1}" y="281" width="${34 * 5 + 2}" height="70" rx="5"/></svg>
<div class="say if" id="s07-if">only if the first one works</div>
<div class="col you"><div class="h" id="s07-h1">YOU SEE</div><div class="line" id="s07-l1"></div><div class="v" id="s07-v">my notes.txt</div></div>
<div class="col bash"><div class="h" id="s07-h2">BASH SEES</div><div class="line" id="s07-l2"></div><div class="five" id="s07-five">five characters<small id="s07-df">dollar file</small></div></div>
${tiles("s07-t", "$file", { x: 860, y: 710, cell: 108, h: 130, font: 92 })}
${glass("s07", { n: 1, pairs: [[34.5, "&&"]] })}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G;
    G.start(32);
    // the empty places wait: two commands, two ways to see a word
    tl.fromTo([own("ra"), own("rb")], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.1 }, S + 0.1);
    tl.fromTo([own("h1"), own("h2")], { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none", stagger: 0.1 }, S + 0.35);
    tl.fromTo([own("l1"), own("l2")], { scaleX: 0, transformOrigin: "0 50%" }, { scaleX: 1, duration: 0.8, ease: "expo.inOut", stagger: 0.1 }, S + 0.3);
    // two ampersands, two more words
    G.go(33, S + 0.12, 0.25);
    G.go(34.5, w("Two") + 0.2, 0.45);
    const at = G.read(36, 46, w("ampersands") + 0.72, 0.12);
    G.bracket("echo", at(40) + 0.05, 0.35);
    G.bracket("saved", at(46) - 0.02, 0.35);
    // the shape
    G.frame(w("has") - 0.12, 0.75);
    G.in(own("rat"), w("two", 2) - 0.1, { y: 12, dur: 0.45 });
    G.in(own("rbt"), w("commands") + 0.1, { y: 12, dur: 0.45 });
    k.draw([own("arr")], w("second") - 0.05, 0.6, 0);
    G.in(own("if"), w("only") - 0.15, { y: 10, dur: 0.45 });
    G.in(own("ran"), w("Nothing") - 0.1, { y: 8, dur: 0.4 });
    G.in(own("rbn"), w("Nothing") + 0.1, { y: 8, dur: 0.4 });
    // what you see, and what bash sees
    G.in(own("v"), w("see") - 0.15, { y: 18, dur: 0.5 });
    k.draw([own("f")], w("sees") - 0.2, 0.6, 0);
    const c = [0, 1, 2, 3, 4].map((i) => own("t-c" + i));
    tl.fromTo(c, { opacity: 0, y: -26 }, { opacity: 1, y: 0, duration: 0.32, ease: "power3.out", stagger: 0.17 }, w("five") - 0.3);
    G.in(own("five"), w("characters") - 0.2, { y: 14, dur: 0.45 });
    G.in(own("df"), w("dollar") - 0.38, { y: 10, dur: 0.4 });
  }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("ampersands") + 0.6, vol: 0.12 },
      { name: "pencil", at: ctx.word("has") - 0.1, vol: 0.16 },
      { name: "lock", at: ctx.word("shape") + 0.06, vol: 0.34 },
      { name: "tick", at: ctx.word("five") - 0.2, vol: 0.14 },
      { name: "tick", at: ctx.word("characters") - 0.1, vol: 0.14 },
    ];
  },
};
