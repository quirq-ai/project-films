// 15  Three loose cards. Each has thread ends that reach for the next one, and never join. Above
// them, a word too long for one card.
import { act, card, ov, tower, worldCss } from "./_world.mjs";

const s = "#s15";
const W = 316, H = (W * 176) / 300;
// spider, legs, eight: the middle of each card, and how it hangs
const AT = [[772, 548, -4], [1204, 590, 3], [1634, 540, -3]];
const NAMES = ["spider", "legs", "eight"];
// the hole each string is tied through: which card, and where on it
const HOLES = [[0, W / 2 - 22, 44], [1, -W / 2 + 22, -58], [1, W / 2 - 22, 60], [2, -W / 2 + 22, -34]];
const CONF = JSON.stringify({ AT, HOLES });
const GHOST = ["a spider", "has", "eight legs"];

export default {
  id: "15",
  css: `
${worldCss(s)}
${s} .th { stroke: var(--link); stroke-width: 3.2; }
${s} .hole { position: absolute; width: 17px; height: 17px; border-radius: 50%; border: 2.4px solid currentColor; background: var(--bg); box-sizing: border-box; }
${s} .ringed { position: absolute; inset: -13px; border: 3.4px solid var(--link); border-radius: 20px; }
${s} #s15-phot { position: absolute; left: 612px; top: 222px; width: 196px; height: 115px; box-sizing: border-box; background: var(--surface); border: 2.6px solid var(--ink); border-radius: 8px; box-shadow: 0 14px 24px -14px rgba(0,0,0,.6); }
${s} .ph { position: absolute; top: 234px; font: var(--display-w) 88px/1 var(--display); color: var(--ink); white-space: nowrap; }
${s} #s15-kept { right: 1119px; }
${s} #s15-over { left: 813px; color: var(--muted); }
${s} #s15-cut { stroke: var(--con); stroke-width: 2; stroke-dasharray: 8 8 !important; }
${s} #s15-box { position: absolute; left: 812px; top: 742px; width: 790px; height: 92px; border: 2.5px dashed var(--con); border-radius: 12px; box-sizing: border-box; }
${s} #s15-says { position: absolute; left: 812px; top: 742px; width: 790px; height: 92px; display: flex; gap: 17px; justify-content: center; align-items: center; font: italic var(--serif-w) 58px/1 var(--serif); color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    return `${ctx.fig(12, "THIS LIMIT, ON THIS VERY EXAMPLE, IS NAMED IN THE PAPER, JULY 2026")}
${tower(ctx, { id: "s15-t", cls: "lit" })}
<div id="s15-phot"></div>
<div class="ph" id="s15-kept">phot</div>
<div class="ph" id="s15-over">osynthesis</div>
<svg class="ov" viewBox="0 0 1920 1080" width="1920" height="1080" fill="none"><path id="s15-cut" d="M822,337H1154Q1162,337 1162,329V230Q1162,222 1154,222H822"/></svg>
<div class="lab k" id="s15-ex" style="left:1216px;top:244px">THE PAPER’S EXAMPLE: NO SINGLE PIECE<br>FOR THIS WORD, SO THE BEST READING<br>IS “PHOT”</div>
${NAMES.map((word, i) => card({ id: `s15-c${i}`, x: AT[i][0] - W / 2, y: AT[i][1] - H / 2, w: W, word }).replace(/<\/div>$/, `${HOLES.filter((h) => h[0] === i).map(([, x, y]) => `<i class="hole" style="left:${(W / 2 + x - 11).toFixed(1)}px;top:${(H / 2 + y - 11).toFixed(1)}px"></i>`).join("")}<i class="ringed" id="s15-r${i}"></i></div>`)).join("")}
${ov("s15-th", [0, 1, 2, 3].map((i) => `<path class="th" id="s15-h${i}" d="M0,0"/>`))}
<div id="s15-box"></div>
<div id="s15-says">${GHOST.map((t, i) => `<span id="s15-g${i}">${t}</span>`).join("")}</div>
<div class="lab k" id="s15-not" style="left:1622px;top:764px">NOT IN THE<br>READING</div>`;
  },
  motion: act(`(a, tl, S, T, k) => {
    const C = ${CONF}, { $, w, draw, to, then, show, hide, clock, ramp } = a;
    show(".fig", S + 0.05, 0.35);
    tl.fromTo("#hud-val", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, S);
    // the three come out of the lit room, and hang loose
    const R = [460, 424];
    C.AT.forEach(([x, y, r], i) => to("#s15-c" + i, { x: R[0] - x, y: R[1] - y, scale: 0.05, rotation: 0, opacity: 0 }, { x: 0, y: 0, scale: 1, rotation: r, opacity: 1 }, S + 0.1 + i * 0.16, 0.9, "power3.out"));
    show("#s15-box", S + 1.0, 0.4);
    show("#s15-not", S + 1.2, 0.35);
    // a thought that does not fit in one word
    to("#s15-phot", { opacity: 0, y: -16 }, { opacity: 1, y: 0 }, S + 0.8, 0.45);
    show("#s15-cut", w("misses"), 0.4);
    show("#s15-over", w("thoughts"), 0.35);
    show("#s15-kept", w("thoughts"), 0.35);
    then("#s15-phot", { x: 0 }, { x: 7 }, w("fit"), 0.07, "none", { yoyo: true, repeat: 5 });
    show("#s15-ex", w("one") - 0.1, 0.4);
    // the strings: they reach for each other, and fall back
    const E = [0, 1, 2, 3].map((i) => $("#s15-h" + i)), j0 = w("how") - S, j1 = w("join") - S;
    const tie = C.HOLES.map(([n, x, y]) => {
      const [cx, cy, r] = C.AT[n], q = (r * Math.PI) / 180;
      return [cx + x * Math.cos(q) - y * Math.sin(q), cy + x * Math.sin(q) + y * Math.cos(q), Math.sign(x)];
    });
    const RY = [-30, 46, -42, 22]; // where a string gets to when it reaches: a finger short of the other
    clock((t) => {
      const grown = ramp(t, 0.9, 2.0), up = ramp(t, j0 - 0.35, j1) * (1 - ramp(t, j1 + 0.3, j1 + 1.2));
      const alive = 1 - ramp(t, T - 1.4, T - 0.4);
      E.forEach((e, i) => {
        const [x, y, d] = tie[i], ph = i * 2.1, sw = alive * 0.5 * Math.sin(t * 1.4 + ph), P = [];
        for (let n = 0; n <= 16; n++) {
          const u = (n / 16) * grown;
          // hanging: out over the edge, then down, with the bends of a string that was cut
          const hx = d * (44 * (1 - Math.exp(-5 * u))) + u * (9 * Math.sin(u * 7 + ph) + 12 * sw), hy = -7 * Math.sin(Math.min(1, u * 5) * Math.PI) + [100, 108, 50, 108][i] * Math.pow(u, 1.45);
          const rx = d * 74 * u, ry = RY[i] * u + 5 * Math.sin(u * 8 + ph) * (1 - u);
          P.push([x + hx + (rx - hx) * up, y + hy + (ry - hy) * up]);
        }
        const f = (p, q) => ((p[0] + q[0]) / 2).toFixed(1) + "," + ((p[1] + q[1]) / 2).toFixed(1);
        let path = "M" + P[0].map((v) => v.toFixed(1)).join(",");
        for (let n = 1; n < 16; n++) path += "Q" + P[n].map((v) => v.toFixed(1)).join(",") + " " + f(P[n], P[n + 1]);
        e.setAttribute("d", path + "L" + P[16].map((v) => v.toFixed(1)).join(","));
        e.style.opacity = Math.min(1, grown * 4).toFixed(3);
      });
    });
    // you see spider, legs and eight
    ["spider", "legs", "eight"].forEach((x, i) => {
      to("#s15-r" + i, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1 }, w(x) - 0.08, 0.2, "power2.out");
      then("#s15-r" + i, { opacity: 1 }, { opacity: 0 }, w("not") - 0.1 + i * 0.08, 0.5, "none");
    });
    // not that a spider has eight legs
    show("#s15-g0", w("spider", 1) - 0.1, 0.3);
    show("#s15-g1", w("has", 1) - 0.05, 0.25);
    show("#s15-g2", w("eight", 1) - 0.05, 0.3);
  }`),
  sfx: (ctx) => [
    { name: "page", at: ctx.seg.start + 0.15, vol: 0.22 },
    { name: "tick", at: ctx.word("fit"), vol: 0.22 },
    { name: "tick", at: ctx.word("join"), vol: 0.2 },
  ],
};
