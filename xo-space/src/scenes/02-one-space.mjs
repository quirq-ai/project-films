// 02 · One space. The promise: the five agents from 01 stay named along the top; on "XO
// Space" the mark draws and the name settles, on "brings" their five lines run down into one
// screen, which draws itself on "screen". The LOCAL badge glows on "machine", and the four
// things it shows land on their words: project, session, todo, cost.

import { MARK, MARK_CSS } from "./_xo.mjs";

const AG = ["CLAUDE CODE", "CODEX", "OPENCLAW", "HERMES", "ANTIGRAVITY"];
const CX = [480, 720, 960, 1200, 1440];
const TX = [790, 875, 960, 1045, 1130];

export default {
  id: "02",
  css:
    MARK_CSS("#s02") +
    `
#s02 .cam { position: absolute; inset: 0; transform-origin: 960px 560px; }
#s02 svg.lines { position: absolute; inset: 0; overflow: visible; }
#s02 .lines path, #s02 .lines rect { fill: none; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
#s02 .lines .feed { stroke: var(--ink2); stroke-width: 1.4; }
#s02 .lines .screen { stroke: var(--ink); stroke-width: 2.4; }
#s02 .lines .stand { stroke: var(--ink); stroke-width: 2.2; }
#s02 .ag { position: absolute; top: 212px; width: 240px; text-align: center; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink2); }
#s02 .wm { position: absolute; left: 560px; width: 800px; top: 420px; height: 170px; display: flex; align-items: center; justify-content: center; gap: 30px; }
#s02 .wm .xo-mark { height: 104px; width: 237px; }
#s02 .wm .name { font: var(--display-w) 168px/1 var(--display); color: var(--ink); letter-spacing: -0.01em; transform: translateY(-6px); }
#s02 .row { position: absolute; left: 560px; width: 800px; top: 640px; display: flex; justify-content: center; align-items: baseline; gap: 16px; font: italic var(--serif-w) 40px/1.2 var(--serif); color: var(--ink2); }
#s02 .row .k { color: var(--ink); }
#s02 .row i { font-style: normal; color: var(--muted); }
`,
  html() {
    const feeds = CX.map((x, i) => `<path pathLength="100" class="feed" d="M${x} 246C${x} 300 ${TX[i]} 286 ${TX[i]} 336"/>`).join("");
    return `<div class="cam" id="s02-cam">
<svg class="lines" viewBox="0 0 1920 1080" width="1920" height="1080">${feeds}
  <rect pathLength="100" class="screen" id="s02-screen" x="560" y="340" width="800" height="420" rx="20"/>
  <path pathLength="100" class="stand" id="s02-stand" d="M930 762L914 822M990 762L1006 822M866 824L1054 824"/>
</svg>
${AG.map((a, i) => `<div class="ag" style="left:${CX[i] - 120}px">${a}</div>`).join("")}
<div class="wm">${MARK("s02-mark")}<span class="name" id="s02-name">Space</span></div>
<div class="row"><span id="s02-w0">every</span><span class="k" id="s02-w1">project</span><i id="s02-d1">·</i><span class="k" id="s02-w2">session</span><i id="s02-d2">·</i><span class="k" id="s02-w3">todo</span><i id="s02-d3">·</i><span class="k" id="s02-w4">cost</span></div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    const W = (w, n) => k.word(seg, w, n);

    tl.fromTo($("#s02-cam"), { scale: 1.02, y: 8 }, { scale: 1, y: 0, duration: T, ease: "power2.out" }, S);
    // the five agents, carried over from 01
    k.rise($$(".ag"), S + 0.05, { y: -8, dur: 0.5, stagger: 0.06 });

    // XO: the mark draws; Space: the name settles
    const xo = W("xo");
    k.draw($$(".xo-mark polyline"), xo - 0.1, 0.6, 0.3, "power2.inOut");
    tl.fromTo($("#s02-name"), { opacity: 0, y: 14 }, { opacity: 1, y: -6, duration: 0.7, ease: "power3.out" }, W("space") - 0.12);

    // brings them onto one screen
    k.draw($$(".feed"), W("brings") - 0.1, 0.7, 0.35, "power2.inOut");
    k.draw([$("#s02-screen")], W("screen") - 0.25, 0.9, 0, "power2.inOut");
    k.draw([$("#s02-stand")], W("screen") + 0.3, 0.5, 0, "power2.out");

    // on your own machine
    k.pulseMeter(W("machine") - 0.1, 2.6);

    // every project, session, todo and cost
    k.rise($("#s02-w0"), W("every") - 0.08, { y: 10, dur: 0.5 });
    [["project", 1], ["session", 2], ["todo", 3], ["cost", 4]].forEach(([w, i]) => {
      const t = W(w) - 0.1;
      if (i > 1) k.rise($(`#s02-d${i - 1}`), t - 0.06, { y: 0, dur: 0.3 });
      k.rise($(`#s02-w${i}`), t, { y: 12, dur: 0.55 });
    });
  },
};
