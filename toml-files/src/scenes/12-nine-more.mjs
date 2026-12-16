// 12 · Nine more programs. The wall is whole again. For a moment a stranger's picker, drawn in
// dashes, stands at the branch called balck: it might be somebody's. Then the ten that read this
// file come, each to its own narrow place under the branch for tools, where its own branch would
// be, and each hoop stays empty (lab/out.txt, part 4). The badge counts them in. Nobody is at the
// fruit. The exception is in small print: uv complains in a file of its own (part 5).

import { act } from "./_act.mjs";
import { file, stageCss, theApple, tree } from "./_stage.mjs";
import { picker, pl, tag } from "../../assets/plates/src/grow.mjs";

// the order they come in: Black is there already, then the nine
const WHO = ["Black", "isort", "mypy", "pylint", "pytest", "yapf", "autopep8", "pydocstyle", "coverage", "uv"];
// the hoops stand side by side, the poles fan out to the names. Places from left to right
const ORDER = [9, 4, 2, 7, 1, 6, 3, 8, 5, 0]; // which program stands at each place
const P = WHO.map((n, i) => {
  const c = ORDER.indexOf(i), x = 1262 + c * 57, y = 536, fx = 1010 + c * 84, row = c % 2;
  return { n, i, c, x, y, fx, fy: row ? 806 : 742 };
});
const one = ({ n, i, x, y, fx, fy }) => {
  const a = picker(Math.hypot(fx - x, 874 - y), { rx: 25, ry: 6.5, deep: 34, pole: 6, foot: false });
  const ang = (-Math.atan2(fx - x, 874 - y) * 180) / Math.PI;
  const cw = n === "Black" ? 13.4 : 12.6, wide = n.length * cw + 26;
  return { pole: `<g class="pk" id="s12-p${i}"><g transform="translate(${x} ${y}) rotate(${ang.toFixed(2)})">${pl(a.back + a.front)}</g></g>`, name: `<div class="nt" id="s12-n${i}" style="left:${(x + ((fx - x) * (fy - y)) / (874 - y) - wide / 2).toFixed(1)}px;top:${fy - 21}px;width:${wide.toFixed(1)}px">${n}</div>` };
};
export default {
  id: "12",
  css: `${stageCss("#s12")}
#s12 .cap { bottom: auto; top: 604px; }
#s12 .cap .cap-unit { font-size: 22px; letter-spacing: 4px; }
#s12 .fan { position: absolute; inset: 0; width: 1920px; height: 884px; overflow: hidden; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; color: var(--ink); -webkit-mask-image: linear-gradient(to bottom, #000 800px, transparent 870px); mask-image: linear-gradient(to bottom, #000 800px, transparent 870px); }
#s12 .fan path { stroke-dasharray: 100 110; } #s12 .fan .m { stroke-dasharray: none; } #s12 .fan .b { stroke-width: .9; }
#s12 .nt { position: absolute; height: 42px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 6px; background: var(--surface); display: flex; align-items: center; justify-content: center; font: 600 21px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s12 .who { color: var(--ink2); stroke-width: 2.2; }
#s12 .who path, #s12 .who circle { stroke-dasharray: 5 6; }
#s12 .who .m { stroke: none; }
#s12 #s12-sm { top: 716px; width: 300px; }
`,
  html(ctx) {
    const s = picker(560, {}), all = P.map(one);
    const dash = (x) => x.replace(/ pathLength="100"/g, "");
    return `${ctx.fig(8, "ONE FILE, TEN PROGRAMS. LOCAL RUN")}
${tree(ctx, "s12")}${theApple("s12-apple")}
<div id="s12-who" class="pit" data-layout-ignore><svg class="th who" style="left:1494px;top:346px">${dash(s.back + s.front)}</svg><svg class="th who" style="left:1432px;top:348px">${dash(tag("balck?", { size: 34 }))}</svg></div>
<svg class="fan" viewBox="0 0 1920 884" data-layout-ignore>${all.map((a) => a.pole).join("")}</svg>${all.map((a) => a.name).join("")}
${file("s12")}
${ctx.cap("s12", { big: "1", unit: "program", title: "One shared tree", line: "other programs keep their settings here too" })}
<div class="small" id="s12-sm">UV DOES COMPLAIN<br>IN A FILE OF ITS OWN</div>`;
  },
  motion: act(({ tl, S, k, w, tw, show, lit, hot, note, hang, fig, G, $ }) => {
    fig();
    // it might be somebody else's
    hot("balckT", w("this") - 0.1, w("We") - 0.3);
    lit(5, w("this") - 0.1, w("We") - 0.3);
    tw("#s12-who", { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, w("might") - 0.2, 0.7, "power3.out");
    tw("#s12-who", { opacity: 1 }, { opacity: 0 }, w("We") - 0.4, 0.4, "none");
    k.capBlock("s12", S + 0.1);
    // Black is there already. Then nine more, and the two counts go with them
    const t0 = S + 0.25, t1 = w("nine") - 0.2, step = 0.26;
    G.forEach(({ i }) => {
      const at = i ? t1 + (i - 1) * step : t0;
      tw("#s12-p" + i, { opacity: 0, y: 110 }, { opacity: 1, y: 0 }, at, 0.5, "power3.out");
      tw("#s12-n" + i, { opacity: 0, y: 24 }, { opacity: 1, y: 0 }, at + 0.1, 0.4, "power3.out");
    });
    const b = document.querySelector("#hud-meter b"), u = document.querySelector("#hud-meter span:last-child"), o = { v: 1 };
    const put = () => {
      const n = Math.floor(o.v + 0.001), s = n > 1 ? "s" : "";
      $("#s12-big").textContent = String(n);
      $("#s12-unit").textContent = "program" + s;
      if (b) b.textContent = String(n);
      if (u) u.textContent = "PROGRAM" + s.toUpperCase();
    };
    put();
    tl.fromTo(o, { v: 1 }, { v: 10, duration: 9 * step, ease: "none", onUpdate: put }, t1 - 0.06);
    // the whole file is the same for all of them
    [1, 2, 3, 5, 6].forEach((n, i) => lit(n, w("same") - 0.05 + i * 0.07, w("and", 1) + 0.2 + i * 0.05));
    // each one left it alone
    hang("#s12-apple", w("alone") - 0.2, 7);
    note("#s12-sm", w("alone") - 0.4);
  }, P.map(({ i }) => ({ i }))),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("might") - 0.1, vol: 0.12 },
      ...P.slice(1).map((_, i) => ({ name: "tick", at: ctx.word("nine") - 0.05 + i * 0.26, vol: 0.11 })),
      { name: "seal", at: ctx.word("alone") - 0.1, vol: 0.14 },
    ];
  },
};
