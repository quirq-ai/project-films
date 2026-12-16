// 04 · All five on one branch. First the room: five scripts with the same three steps, one folder,
// and the one sign that turns five times while each of them starts its branch. Then the branches
// themselves: five lines that stand on the first commit, each under its own name. The changes are
// ready under their names, and all five land on help. Git's answers are the lab's, letter by letter.

import { CX, FILE, JOBS, ONE, SHOP, answers, answersCss, card, css, floor, icon, lit, motion, num, over, says, stage, stroke, tags } from "./_room.mjs";

const STEPS = ["start a branch", "make its change", "save a commit"];
const ROW = (r) => 700 + r * 56;
const SLOT = [566, 510, 454, 398, 342]; // where the five commits land on help's line, the first one lowest
// a branch's line from the first commit up to its name, in pieces: the second and the fourth make
// room for the empty slot and for the word
const PIECES = [[604, 587], [587, 545], [545, 474], [474, 424], [424, 250]];
const BOX = "M0,0H19V19H0Z", TICK = "M3.5,9.5L8,14.5L17,2.5";

export default {
  id: "04",
  css: `${css("#s04")}${answersCss("#s04")}${lit("#s04", [SHOP])}${says("#s04", "main")}
#s04 .step { position: absolute; font: 500 19px/24px "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s04 .ov .box { stroke: var(--ink2); stroke-width: 1.7; }
#s04 .ov .tick { stroke: var(--link); stroke-width: 3.4; }
#s04 .who { position: absolute; left: 1452px; top: 692px; white-space: nowrap; }
#s04 .who b { display: block; font: var(--display-w) 60px/62px var(--display); color: var(--ink); }
#s04 .who i { display: block; margin-top: 6px; font: italic var(--serif-w) 30px/38px var(--serif); color: var(--ink2); }
#s04 .ov .lane { stroke: var(--ink); stroke-width: 2.3; }
#s04 .ov .hot { stroke: var(--link); stroke-width: 6; }
#s04 .ov .gap { stroke: var(--link); stroke-width: 2.2; stroke-dasharray: 9 8; }
#s04 .base { position: absolute; left: 112px; top: 604px; width: 1272px; height: 41px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 5px; background: var(--surface); display: flex; align-items: center; justify-content: center; gap: 16px; white-space: nowrap; color: var(--ink); font: 600 22px/1 "JetBrains Mono", monospace; }
#s04 .base i { font: italic var(--serif-w) 27px/1 var(--serif); color: var(--ink2); }
#s04 .void { position: absolute; width: 200px; text-align: center; top: 424px; font: italic var(--serif-w) 40px/48px var(--serif); color: var(--ink); }
#s04 .zero { position: absolute; left: 1456px; top: 794px; font: 500 20px/28px "JetBrains Mono", monospace; letter-spacing: 0.6px; color: var(--ink2); white-space: nowrap; }`,
  html(ctx) {
    return `${ctx.fig(1, "LOCAL RUN · FIVE AGENTS, ONE FOLDER")}
<div id="s04-room" class="st">${stage(ctx, "s04", "agents", "one-desk")}${over([stroke("M683,498H813V538H683Z", "s04-ring")])}</div>
${stage(ctx, "s04", "cabinet")}${floor("s04")}
<div id="s04-lanes" class="st">${over([...CX.map((x, i) => `<g id="s04-lane-${JOBS[i]}">${PIECES.map(([a, b], n) => stroke(`M${x},${a}V${b}`, "", `lane${i < 4 && n % 2 ? " van" : ""}`)).join("")}</g>`), stroke(`M${CX[4]},604V250`, "s04-hot", "hot")])}
<div class="base" id="s04-base"><span>${SHOP}</span><i>The shop</i></div>
${over(CX.slice(0, 4).map((x) => `<rect class="gap" x="${x - 84}" y="${SLOT[0] - 21}" width="168" height="42" rx="5"/>`), "s04-gaps")}
${CX.slice(0, 4).map((x) => `<div class="void" style="left:${x - 100}px">empty</div>`).join("")}</div>
${tags("s04")}
${JOBS.map((j, i) => `<div class="card" id="s04-f-${j}" style="left:${CX[i] - 94}px;top:${304 - 21}px;width:188px" data-layout-allow-overlap>${icon(j, 24)}<span data-layout-allow-overlap>${FILE[j]}</span></div>`).join("")}
${JOBS.map((j, i) => card(`s04-c-${j}`, CX[4], SLOT[i], j, ONE[j]).replace('class="card', 'data-layout-allow-overlap class="card')).join("")}
<div id="s04-steps">${JOBS.map((j, i) => STEPS.map((t, r) => `<div class="step" style="left:${CX[i] - 74}px;top:${ROW(r)}px">${t}</div>`).join("")).join("")}
${over(JOBS.flatMap((j, i) => STEPS.map((t, r) => `<g transform="translate(${CX[i] - 106} ${ROW(r) + 2.5})">${stroke(BOX, "", "box")}${stroke(TICK, `s04-k-${j}-${r}`, "tick")}</g>`)))}</div>
<div class="who" id="s04-who"><b>Five scripts</b><i>take an agent's steps</i></div>
${answers(ctx, "s04", ONE, () => "help")}
${num("s04-n", 5, ["COMMITS ON", "ONE BRANCH"])}<div class="zero" id="s04-z">0 on the other four</div>`;
  },
  motion: motion((tl, S, T, k, seg, el, H, D) => {
    const { $, $$, w } = H, J = D.JOBS;
    // the room: five scripts, three steps each, one folder
    H.show("#s04-steps .step", S + 0.1, 0.4, { stagger: 0.03 });
    H.line("#s04-steps .box", S + 0.1, 0.4, 0.5);
    H.rise("#s04-who", w("scripts") - 0.35);
    H.hide("#s04-who", w("change") + 0.9, 0.3);
    H.line("#s04-ring", w("one") - 0.1, 0.6);
    // each starts a branch, and the one sign turns
    const b0 = w("starts") - 0.3;
    J.forEach((j, i) => {
      H.line(`#s04-k-${j}-0`, b0 + i * 0.3, 0.25);
      H.look($$("#s04-agents .eyes")[i], b0 + i * 0.3 - 0.1, [0, 0], [i < 4 ? 6 : -6, 5]);
    });
    H.turn("#s04-one-desk .K-board", ["main", ...J].map((n) => `#s04-one-desk text[data-name=${n}]`), [S, ...J.map((_, i) => b0 + i * 0.3)], 0.22);
    // the room gives way to the branches: a line for each, on the same first commit
    const ln = w("line") - 0.35;
    H.hide("#s04-room", ln - 0.15, 0.45);
    H.rise("#s04-base", ln, { y: 20, dur: 0.5 });
    J.forEach((j, i) => D.PIECES.forEach(([a, b], n) => H.line($$(`#s04-lane-${j} .lane`)[n], ln + 0.2 + i * 0.1 + (604 - a) / 700, (a - b) / 700, 0, "none")));
    // the changes, each under its own name
    const ch = w("its", 1) - 0.3;
    H.rise(J.map((j) => $("#s04-f-" + j)), ch, { y: -14, stagger: 0.09, dur: 0.4 });
    J.forEach((j, i) => H.line(`#s04-k-${j}-1`, ch + 0.15 + i * 0.09, 0.25));
    J.forEach((j, i) => H.line(`#s04-k-${j}-2`, w("saves") - 0.42 + i * 0.05, 0.2));
    H.hide("#s04-steps", w("saves") - 0.02, 0.28);
    // the commits: each change leaves its own line for help's
    const go = [w("saves") + 0.2, w("all", 1) - 0.1, w("five", 1) + 0.12, w("commits") + 0.22, w("on") + 0.02];
    const dx = J.map((_, i) => D.CX[4] - D.CX[i]), dy = J.map((_, i) => D.SLOT[i] - 304);
    J.forEach((j, i) => {
      const t = go[i], d = i === 4 ? 0.4 : 0.62;
      H.to(`#s04-f-${j}`, t, d, { x: 0, y: 0 }, { x: dx[i], y: dy[i] }, { ease: "power2.inOut" });
      H.hide(`#s04-f-${j}`, t + d * 0.45, 0.2);
      tl.fromTo(`#s04-c-${j}`, { x: -dx[i], y: -dy[i] }, { x: 0, y: 0, duration: d, ease: "power2.inOut" }, t);
      H.show(`#s04-c-${j}`, t + d * 0.45, 0.2);
      H.show(`#s04-cabinet .K-d-${D.ONE[j].slice(0, 2)}`, t + d, 0.2);
      const a = $("#s04-a-" + j);
      tl.fromTo(a, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, t + 0.1);
      tl.fromTo(a, { clipPath: "inset(-10% 100% -10% 0%)" }, { clipPath: "inset(-10% -2% -10% 0%)", duration: i ? 0.45 : 0.8, ease: "steps(26)" }, t + 0.1);
    });
    // all on one branch
    const one = w("one", 1) - 0.1;
    H.line("#s04-hot", one, 0.5);
    k.strike($$(".ans .line"), one, 0.3, 0.07);
    H.rise("#s04-n", one, { y: 14 });
    // the other four
    const em = w("four") - 0.15;
    H.hide(".van", em, 0.25);
    H.show("#s04-gaps rect", em + 0.1, 0.3, { stagger: 0.08 });
    H.rise(".void", em + 0.2, { y: 10, stagger: 0.08 });
    H.rise("#s04-z", w("empty") - 0.1, { y: 10 });
  }, { JOBS, CX, SLOT, ONE, PIECES }),
  sfx(ctx) {
    return [
      ...[0, 1, 2, 3, 4].map((i) => ({ name: "tick", at: ctx.word("starts") - 0.28 + i * 0.3, vol: 0.16 })),
      { name: "keys", at: ctx.word("saves") + 0.25, vol: 0.2 },
      ...[ctx.word("saves") + 0.8, ctx.word("all", 1) + 0.5, ctx.word("five", 1) + 0.72, ctx.word("commits") + 0.82, ctx.word("on") + 0.4].map((at) => ({ name: "seal", at, vol: 0.12 })),
    ];
  },
};
