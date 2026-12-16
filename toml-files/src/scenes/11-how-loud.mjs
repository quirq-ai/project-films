// 11 · How loud is a mistake? Three slips, one twig each, and Black's own words for them, word for
// word (lab/out.txt, part 3). The three places wait from the first second. A wrong value stops it, a
// wrong name gets a warning. The third twig is ours, with the wrong heading: its place stays empty
// for a moment, and then come the words of frame 01. The small print stays for more than four
// seconds: the warning is from January 2024.

import { act } from "./_act.mjs";
import { cakeSvg, file, stageCss } from "./_stage.mjs";
import { apple, key, limb, pear, pl, plate, spur } from "../../assets/plates/src/grow.mjs";

const ROW = [206, 408, 610];
// a twig: the plate nailed to its thick end, one fruit at 250
const twig = (i, head, name, fruit) => {
  const L = limb([[0, 2], [90, -4], [200, 4], [318, -3]], 17, 7, { seed: 21 + i * 4, bark: 9 });
  return `<svg class="th tw" id="s11-t${i}" style="left:766px;top:${ROW[i] + 46}px" data-layout-ignore>${pl(`${spur(152, -6, [-60, -118], 30, 3 + i)}${spur(318, -3, [-12, 40], 30, 6 + i)}${L}${plate(66, -1, head, { size: 23 })}${key(248, -20, name, { size: 21 })}`)}</svg>
<svg class="th ${fruit.includes("display") ? "fruit" : ""}" id="s11-f${i}" style="left:1014px;top:${ROW[i] + 48}px" data-layout-ignore>${pl(fruit)}</svg>`;
};
export default {
  id: "11",
  css: `${stageCss("#s11")}
#s11 .cap { bottom: auto; top: 604px; }
#s11 .cap .cap-unit { font-size: 22px; letter-spacing: 4px; }
#s11 .wl { position: absolute; left: 1150px; width: 650px; display: flex; align-items: baseline; justify-content: space-between; }
#s11 .wl span { font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s11 .wl b { font: var(--display-w) 62px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s11 .slip { position: absolute; left: 1150px; width: 650px; height: 92px; box-sizing: border-box; border-radius: 10px; background: var(--ink); color: var(--bg); display: flex; align-items: center; padding: 0 20px; font: 500 21px/32px "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; }
#s11 .slot { position: absolute; left: 1150px; width: 650px; height: 92px; box-sizing: border-box; border-radius: 10px; border: 2px dashed var(--con); }
#s11 .slip.big3 { font-size: 34px; } #s11 .cake { width: 140px; height: 62px; }
#s11 .sep { position: absolute; left: 766px; width: 1034px; height: 1.5px; background: var(--line); transform-origin: 0 50%; }
#s11 #s11-sm { left: 1150px; width: 650px; top: 804px; line-height: 29px; }
#s11 .x { stroke-width: 4; }
`,
  html(ctx) {
    const p = 'pathLength="100"', w = (i, label, says) => `<div class="wl" style="top:${ROW[i] + 8}px"><span id="s11-n${i}">${label}</span><b id="s11-v${i}">${says}</b></div>`;
    return `${ctx.fig(7, "THREE SLIPS. LOCAL RUN, BLACK 24.8.0")}
${file("s11")}
${ctx.cap("s11", { big: "3", unit: "wrong words", title: "How loud is each?", line: "Black's own answers, word for word" })}
<div class="sep" id="s11-s0" style="top:${ROW[1] - 14}px"></div><div class="sep" id="s11-s1" style="top:${ROW[2] - 14}px"></div>
${twig(0, "black", "line-length", pear('"forty"', { size: 15.5 }))}
${twig(1, "black", "line-lenght", apple("40", { leafy: false }))}
${twig(2, "balck", "line-length", apple("40", { leafy: false }))}
<svg class="ov" viewBox="0 0 1920 1080"><path ${p} class="x" id="s11-x0" d="M980 ${ROW[0] + 170}H1048"/><path ${p} class="x" id="s11-x1" d="M944 ${ROW[1] + 34}H1084"/><path ${p} class="x" id="s11-x2" d="M796 ${ROW[2] + 72}H868"/></svg>
${ROW.map((y) => `<div class="slot" style="top:${y + 82}px"></div>`).join("")}
${w(0, "A WRONG VALUE", "It stops.")}${w(1, "A WRONG NAME", "It warns you.")}${w(2, "A WRONG HEADING", "")}
<div class="slip" id="s11-w0" style="top:${ROW[0] + 82}px">Error: Invalid value for '-l' / '--line-length':
'forty' is not a valid integer.</div>
<div class="slip" id="s11-w1" style="top:${ROW[1] + 82}px">Invalid config keys detected: 'line_lenght'
(in .../pyproject.toml)</div>
<div class="slip big3" id="s11-w2" style="top:${ROW[2] + 82}px"><span id="s11-d" style="display:flex;align-items:center">All done!${cakeSvg("s11-cake")}</span></div>
<div class="small" id="s11-sm">IT WARNS ABOUT A WRONG NAME<br>SINCE 24.1.0, JANUARY 2024</div>`;
  },
  motion: act(({ S, k, w, tw, show, rise, lit, line, note, fig, $$ }) => {
    fig();
    k.capBlock("s11", S + 0.15);
    tw("#s11-s0, #s11-s1", { scaleX: 0 }, { scaleX: 1 }, S + 0.2, 0.8, "expo.inOut", { stagger: 0.1 });
    [0, 1, 2].forEach((i) => show("#s11-n" + i, S + 0.35 + i * 0.12, 0.35));
    show(".slot", S + 0.35, 0.4, { stagger: 0.12 });
    const row = (i, at) => {
      tw("#s11-t" + i, { opacity: 0, x: -20 }, { opacity: 1, x: 0 }, at, 0.45, "power3.out");
      tw("#s11-f" + i, { opacity: 0, scale: 0.4, transformOrigin: "0 0" }, { opacity: 1, scale: 0.86, transformOrigin: "0 0" }, at + 0.15, 0.45, "back.out(1.6)");
    };
    const words = (i, at) => tw("#s11-w" + i, { opacity: 0, y: 12 }, { opacity: 1, y: 0 }, at, 0.35, "power3.out");
    // a wrong value stops it
    row(0, w("said") - 0.1);
    line("#s11-x0", w("value") + 0.15, 0.35);
    rise("#s11-v0", w("stops") - 0.12, 12, 0.4);
    words(0, w("stops") + 0.05);
    // a wrong name gets a warning
    row(1, w("When", 1) - 0.25);
    line("#s11-x1", w("name") + 0.15, 0.35);
    rise("#s11-v1", w("warns") - 0.12, 12, 0.4);
    words(1, w("warns") - 0.05);
    note("#s11-sm", w("warns") + 0.2);
    // ours: an empty place, and then what it said all along
    row(2, w("But") - 0.1);
    lit(5, w("own") - 0.15);
    line("#s11-x2", w("own") - 0.1, 0.35);
    words(2, w("But") + 0.15);
    show("#s11-d", w("branch") - 0.05, 0.12);
    line($$("#s11-cake path, #s11-cake circle"), w("branch"), 0.4, 0.03);
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("said") - 0.05, vol: 0.14 },
      { name: "lock", at: ctx.word("stops") - 0.02, vol: 0.2 },
      { name: "tick", at: ctx.word("name"), vol: 0.12 },
      { name: "bell", at: ctx.word("warns"), vol: 0.16 },
      { name: "pencil", at: ctx.word("own") - 0.05, vol: 0.14 },
      { name: "bell", at: ctx.word("branch"), vol: 0.07 },
    ];
  },
};
