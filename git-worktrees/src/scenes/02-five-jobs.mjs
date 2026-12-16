// 02 · Five jobs, five files. The same room. The folder is the shop and the cabinet keeps its
// history: one commit so far. Under each agent lies an empty sheet, which the job fills in as it
// is named, and then the five file names are underlined one after the other: no two are the same.

import { CX, FILE, JOBS, SHOP, css, floor, icon, lit, motion, over, says, stage, stroke, tags } from "./_room.mjs";

// the commits' own words (lab/out.txt), in two lines
const TITLE = { login: ["Fix", "the login"], prices: ["Prices", "in cents"], delivery: ["Free delivery", "over 50"], search: ["Search ignores", "capitals"], help: ["Write", "the help page"] };
const W = 212, H = 198, Y = 674, F = 34; // a sheet, and its folded corner
const sheet = (x) => `M${x - W / 2},${Y}H${x + W / 2 - F}L${x + W / 2},${Y + F}V${Y + H}H${x - W / 2}Z`;
const fold = (x) => `M${x + W / 2 - F},${Y}V${Y + F}H${x + W / 2}`;

export default {
  id: "02",
  css: `${css("#s02")}${lit("#s02", [SHOP])}${says("#s02", "main")}
#s02 .sheet { fill: var(--surface); }
#s02 .job { position: absolute; width: ${W}px; height: ${H}px; top: ${Y}px; }
#s02 .job .ic { position: absolute; left: 18px; top: 18px; }
#s02 .job .say { position: absolute; left: 20px; top: 84px; font: var(--display-w) 34px/34px var(--display); color: var(--ink); white-space: nowrap; }
#s02 .job .file { position: absolute; left: 20px; top: 163px; font: 600 20px/22px "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
#s02 .first { position: absolute; left: 1468px; top: 694px; white-space: nowrap; }
#s02 .first b { display: block; font: 600 34px/40px "JetBrains Mono", monospace; color: var(--ink); }
#s02 .first i { display: block; margin-top: 6px; font: italic var(--serif-w) 32px/40px var(--serif); color: var(--ink2); }`,
  html(ctx) {
    return `${stage(ctx, "s02", "agents", "one-desk", "cabinet")}${tags("s02")}${floor("s02")}
${over([stroke("M683,498H813V538H683Z", "s02-ring"), stroke("M1478,496H1428V714H1456", "s02-lead")])}
${over(JOBS.map((j, i) => stroke(sheet(CX[i]), "", "con")), "s02-wait")}
${over(JOBS.map((j, i) => `<g id="s02-g-${j}">${stroke(sheet(CX[i]), "", "inkl sheet f")}${stroke(fold(CX[i]), "", "thin")}</g>`))}
${JOBS.map((j, i) => `<div class="job" style="left:${CX[i] - W / 2}px"><div id="s02-i-${j}">${icon(j, 56, 3)}</div><div class="say" id="s02-s-${j}">${TITLE[j].join("<br>")}</div><div class="file" id="s02-f-${j}">${FILE[j]}</div></div>`).join("")}
${over(JOBS.map((j, i) => stroke(`M${CX[i] - W / 2 + 20},${Y + 190}h${(FILE[j].length * 12).toFixed(0)}`, `s02-u-${j}`)))}
<div class="first"><b id="s02-c">${SHOP}</b><i id="s02-n">The shop, its first commit</i></div>`;
  },
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { $$, w } = H;
    H.line("#s02-wait path", S + 0.05, 0.6, 0.5);
    H.line("#s02-ring", w("shop") - 0.25, 0.6);
    H.hide("#s02-ring", w("Git") + 0.3, 0.4);
    H.line("#s02-lead", w("keeps") - 0.1, 0.8);
    H.rise("#s02-c", w("history") - 0.35);
    H.rise("#s02-n", w("history") + 0.05);
    k.pulseMeter(w("history") - 0.2, 1.6);
    // each job fills its sheet as it is named; the last two follow on their own
    const at = [w("fixes") - 0.25, w("turns") - 0.15, w("makes") - 0.15, w("fifty") + 0.1, w("fifty") + 0.45];
    ["login", "prices", "delivery", "search", "help"].forEach((j, i) => {
      H.draw("#s02-g-" + j, at[i], 0.7);
      H.draw("#s02-i-" + j, at[i] + 0.15, 0.7);
      H.rise("#s02-s-" + j, at[i] + 0.35, { y: 12 });
      H.rise("#s02-f-" + j, at[i] + 0.6, { y: 10 });
      H.look($$("#s02-agents .eyes")[i], at[i] + 0.1, [i < 2 ? 6 : i > 2 ? -6 : 0, 0], [0, 5]);
      H.line("#s02-u-" + j, w("Each") + 0.05 + i * 0.22, 0.4);
    });
    $$("#s02-agents .eyes").forEach((e, i) => H.look(e, w("what") + 0.1 + i * 0.04, [0, 5], [i % 2 ? -6 : 6, 0]));
  }),
  sfx(ctx) {
    return [["fixes", -0.2], ["turns", -0.1], ["makes", -0.1], ["fifty", 0.15], ["fifty", 0.5]].map(([x, d]) => ({ name: "pencil", at: ctx.word(x) + d, vol: 0.12 }));
  },
};
