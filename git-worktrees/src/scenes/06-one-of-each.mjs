// 06 · One set of papers, one tray, one sign. The same table from closer: its top comes down
// towards us and the things on it get a size to read. Each gets its number, which is one, and the
// name that experts use. Then each agent turns the sign to its own job, and the last one to turn
// it has turned it for all five.

import { CX, JOBS, ONE, SHOP, css, hot, lit, motion, over, says, stage, stroke, tags } from "./_room.mjs";

const THINGS = [["papers", 288, "set of papers", "FILES"], ["tray", 686, "tray", "INDEX"], ["sign", 1070, "sign", "HEAD"]];

export default {
  id: "06",
  css: `${css("#s06")}${lit("#s06", [SHOP, ...Object.values(ONE)])}
#s06 .one { position: absolute; top: 768px; display: flex; align-items: center; gap: 16px; white-space: nowrap; }
#s06 .one b { font: var(--display-w) 132px/100px var(--display); color: var(--link); }
#s06 .one div div { font: var(--display-w) 44px/46px var(--display); color: var(--ink); }
#s06 .one div i { display: block; font: 500 21px/30px "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); }
#s06 .on { position: absolute; top: 257px; width: 112px; height: 33px; box-sizing: border-box; border-radius: 17px; border: 2px solid var(--link); background: var(--surface); color: var(--link); font: 600 19px/29px "JetBrains Mono", monospace; text-align: center; white-space: nowrap; }
#s06 .file { position: absolute; left: 1452px; white-space: pre; font-family: "JetBrains Mono", monospace; }
#s06-f1 { top: 690px; font-size: 21px; line-height: 30px; font-weight: 600; color: var(--ink2); }
#s06-f2 { top: 726px; font-size: 25px; line-height: 36px; color: var(--ink); }
#s06 .file em { position: absolute; left: 0; top: 0; font-style: normal; font-weight: 600; color: var(--link); }
#s06 .file span { position: relative; }`,
  html(ctx) {
    return `${ctx.fig(3, "ONE FOLDER IS ONE DESK")}
${over([stroke("M1385,648H1824", "", "inkl")])}
${stage(ctx, "s06", "agents", "big-desk", "cabinet")}${tags("s06")}
${JOBS.map((j) => hot("s06", j)).join("")}
${JOBS.map((j, i) => `<div class="on" id="s06-o-${j}" style="left:${CX[i] - 56}px">on help</div>`).join("")}
${THINGS.map(([id, x, t, n]) => `<div class="one" id="s06-${id}" style="left:${x}px"><b>1</b><div><div>${t}</div><i>${n}</i></div></div>`).join("")}
<div class="file" id="s06-f1">.git/HEAD</div><div class="file" id="s06-f2">ref: refs/heads/<span>${["main", ...JOBS].map((n) => `<em data-head="${n}">${n}</em>`).join("")}</span></div>`;
  },
  motion: motion((tl, S, T, k, seg, el, H, D) => {
    const { $$, w } = H, J = D.JOBS, P = "#s06-big-desk ";
    H.draw(P + ".K-table", S + 0.05, 1.1);
    H.draw(P + ".K-ground", S + 0.6, 0.5);
    H.draw(P + ".K-folder", w("folder") - 0.15, 0.7);
    // one of each
    H.draw(P + ".K-papers", w("set") - 0.35, 1.1);
    H.rise("#s06-papers", w("one", 0) - 0.12);
    H.draw(P + ".K-tray", w("tray") - 0.3, 0.8);
    H.rise("#s06-tray", w("one", 1) - 0.12);
    H.draw(P + ".K-post", w("sign") - 0.35, 0.5);
    H.draw(P + ".K-board", w("sign") - 0.25, 0.7);
    H.rise("#s06-sign", w("one", 2) - 0.12);
    const up = w("sign") + 0.3;
    H.show(P + "text[data-name=main]", up, 0.25);
    H.rise("#s06-f1", w("branch") - 0.1, { y: 10 });
    H.rise("#s06-f2", w("branch") + 0.05, { y: 10 });
    H.show("em[data-head=main]", w("branch") + 0.05, 0.3);
    // each turns it to its own name; the last one is help
    const last = w("last") - 0.14, gap = 0.45, at = J.map((_, i) => last - (4 - i) * gap);
    H.turn(P + ".K-board", ["main", ...J].map((n) => P + `text[data-name=${n}]`), [S, ...at], 0.24);
    J.forEach((j, i) => {
      H.hide(`em[data-head=${i ? J[i - 1] : "main"}]`, at[i] + 0.11, 0.01);
      H.show(`em[data-head=${j}]`, at[i] + 0.11, 0.01);
      H.show("#s06-h-" + j, at[i] - 0.04, 0.06);
      if (i < 4) H.hide("#s06-h-" + j, at[i + 1] - 0.04, 0.12);
      else H.hide("#s06-t-" + j, at[i] + 0.03, 0.05);
      H.look($$("#s06-agents .eyes")[i], at[i] - 0.2, [0, 0], [i < 4 ? 6 : -5, 5]);
    });
    // for everyone
    H.rise(".on", w("everyone") - 0.15, { y: -10, dur: 0.4, stagger: 0.04 });
  }, { JOBS }),
  sfx(ctx) {
    const last = ctx.word("last") - 0.14;
    return [0, 1, 2, 3, 4].map((i) => ({ name: "tick", at: last - (4 - i) * 0.45 + 0.1, vol: 0.22 }));
  },
};
