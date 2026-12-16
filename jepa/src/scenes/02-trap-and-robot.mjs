// 02 · A trap, and a robot at the end. The film in three small pictures, one for each chapter: the
// covered photo, the map on which the dots fall into one spot (the lab's real dots, frame 10), and
// the arm over the cup. Each picture comes back as its chapter's main drawing.

import { armPosed } from "../../assets/plates/src/arm-geo.mjs";
import { cupSvg, tableSvg } from "../../assets/plates/src/room-geo.mjs";
import { cupCard, kitCss, print } from "./_kit.mjs";
import { dotCss, dotsSvg, map, onMap, runAttr } from "./_map.mjs";
import { DATA } from "./_toy.mjs";

const COL = [390, 960, 1530], TOP = 262, u = 10, R = 152;
const run = DATA.arms.none.map, steps = ["0", "10", "20", "30", "40", "60", "100"];
const T = 566; // the arm's table

export default {
  id: "02",
  css: `${kitCss("#s02")}${dotCss("#s02")}
#s02 .cn { position: absolute; width: 520px; text-align: center; }
#s02 .rn { top: 668px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 6px; color: var(--link); }
#s02 .tt { top: 708px; font: var(--display-w) 60px/1.1 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .vr { position: absolute; top: 262px; width: 2px; height: 520px; background: var(--line); transform-origin: 50% 0; }
`,
  html() {
    const px = COL[0] - 16 * u, py = TOP;
    return `${[675, 1245].map((x, i) => `<div class="vr" id="s02-v${i}" style="left:${x}px"></div>`).join("")}
<div id="s02-a">${print({ id: "s02-p", x: px, y: py, u, lod: 1, sw: 1.9 })}${cupCard({ id: "s02-c", x: px, y: py, u })}</div>
<div id="s02-b">${map({ id: "s02-m", x: COL[1], y: 424, r: R, sw: 2, dots: `${dotsSvg("s02-d", onMap(run["0"], R), { rad: 3.6 })}<circle id="s02-o" class="m" r="15" cx="${onMap([run["100"][0]], R)[0][0]}" cy="${onMap([run["100"][0]], R)[0][1]}" style="stroke:var(--link)"/>` })}</div><i id="s02-run" data-run='${runAttr(run, steps, R)}'></i>
<div id="s02-r"><svg class="en mach ov" style="--sw:3.2px" width="1920" height="1080" viewBox="0 0 1920 1080"><g transform="translate(${COL[2] - 200} ${T}) scale(.62)"><g transform="translate(-40 ${-25.4 * 17})">${tableSvg({ u: 17, x: 0, w: 43, h: 29, under: false })}</g><g id="s02-arm">${armPosed({ id: "s02-ar", fx: 110, fy: 10, wx: 470, wy: -232, grip: 56 })}</g><g transform="translate(418 ${-25.9 * 17 + 8})">${cupSvg({ u: 17 })}</g></g></svg></div>
${["Guess, don’t draw", "The trap", "Imagine the next move"].map((t, i) => `<div class="cn rn" id="s02-n${i}" style="left:${COL[i] - 260}px">${["I", "II", "III"][i]}</div><div class="cn tt" id="s02-t${i}" style="left:${COL[i] - 260}px">${t}</div>`).join("")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo([$("#s02-v0"), $("#s02-v1")], { scaleY: 0 }, { scaleY: 1, duration: 0.8, ease: "expo.inOut", stagger: 0.1 }, S + 0.05);
    // all three pictures stand from the start, the last two still waiting for their subject
    const at = [S + 0.08, w("trap") - 0.35, w("robot") - 0.3];
    ["#s02-a", "#s02-b", "#s02-r"].forEach((id, i) => {
      tl.fromTo($(id), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.06 + i * 0.14);
      k.rise($("#s02-n" + i), S + 0.2 + i * 0.14, { y: 10, dur: 0.45 });
      k.rise($("#s02-t" + i), at[i] + 0.12, { y: 16, dur: 0.5 });
    });
    k.fade($("#s02-d"), w("There's") - 0.1, 0.4);
    tl.fromTo($("#s02-arm"), { opacity: 0, x: -46 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, w("robot") - 0.3);
    tl.fromTo($("#s02-o"), { opacity: 0, scale: 2.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" }, w("way") + 0.1);
    // the lab's own dots fall together, rounds 0 to 100
    const run = JSON.parse($("#s02-run").dataset.run), dots = Array.from($("#s02-d").children), last = run[run.length - 1][0];
    const o = { v: 0 };
    tl.fromTo(o, { v: 0 }, { v: last, duration: 1.1, ease: "none", onUpdate: () => {
      let i = 0;
      while (i < run.length - 2 && o.v > run[i + 1][0]) i++;
      const a = run[i], b = run[i + 1], f = k.clamp((o.v - a[0]) / (b[0] - a[0]), 0, 1);
      dots.forEach((d, j) => d.setAttribute("transform", `translate(${(a[1 + 2 * j] + (b[1 + 2 * j] - a[1 + 2 * j]) * f).toFixed(1)} ${(a[2 + 2 * j] + (b[2 + 2 * j] - a[2 + 2 * j]) * f).toFixed(1)})`));
    } }, w("trap") + 0.05);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.seg.start + 0.35, vol: 0.14 },
      { name: "tick", at: ctx.word("trap"), vol: 0.16 },
      { name: "tick", at: ctx.word("robot"), vol: 0.16 },
    ];
  },
};
