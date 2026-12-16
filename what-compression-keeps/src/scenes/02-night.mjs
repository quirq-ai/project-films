// 02 · One night at a lighthouse. Fig. 1. The tower cut open, wired to a recorder. The strip comes
// up out of it, a panel a minute, and the count beside it is its real length in letters. Each wire
// lights on its word, and so do its lines. Then the strip folds to the height that 6,948 is of
// 43,334, and opens again with every line in place.

import { P, minute, paperCss, strip, ov, motion } from "./_paper.mjs";
import { TOWER, REC, WIRES, spots } from "../../assets/plates/src/tower-geo.mjs";

const X = 760, n = 6, Y = REC.slot - n * P.h, spot = spots(TOWER);
const cup = (i) => `<g id="s02-u${i}"><path class="arm" d="M0 0H1"/><path class="cu" d="M0 -12A12 12 0 0 1 0 12Z"/></g>`;
// the lamp's rays, short strokes either side of the lens
const rays = [-1, 1].flatMap((d) => [-2, -1, 0, 1, 2].map((i) => {
  const a = i * 0.16, r0 = 74, r1 = i % 2 ? 150 : 190;
  return `M${(spot.lamp[0] + d * r0 * Math.cos(a)).toFixed(1)} ${(spot.lamp[1] + r0 * Math.sin(a)).toFixed(1)}L${(spot.lamp[0] + d * r1 * Math.cos(a)).toFixed(1)} ${(spot.lamp[1] + r1 * Math.sin(a)).toFixed(1)}`;
})).join("");

export default {
  id: "02",
  css: `${paperCss("#s02")}
#s02 .plate-svg .K { color: var(--ink2); }
#s02 .wire { stroke: var(--link); stroke-width: 3.4; stroke-dasharray: 100 110; }
#s02 .key { fill: var(--link); stroke: none; opacity: 0; }
#s02 .glow { fill: var(--link); stroke: none; }
#s02 .rays { stroke: var(--link); stroke-width: 2.6; }
#s02 .cups { stroke-width: 2; } #s02 .cu { fill: var(--surface); }
#s02 .ov text.it { font-size: 38px; }
#s02 .band { fill: var(--link); stroke: none; }
#s02 .num { position: absolute; left: 1312px; top: 352px; font: var(--display-w) 178px/1 var(--display); color: var(--ink); letter-spacing: -0.01em; white-space: nowrap; font-variant-numeric: tabular-nums; }
#s02 .nm { position: absolute; left: 1320px; top: 300px; font: 500 31px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s02 .nm.k { color: var(--link); }
#s02 .un { position: absolute; left: 1320px; top: 540px; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s02 .say { position: absolute; left: 1318px; top: 604px; font: italic var(--serif-w) 45px/1.1 var(--serif); white-space: nowrap; color: var(--link); }
#s02 .say.b { top: 668px; display: flex; align-items: center; gap: 16px; }
#s02 .say.b svg { width: 34px; height: 34px; fill: none; stroke: var(--link); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
#s02 .say.b path { stroke-dasharray: 100 110; }
`,
  html(ctx) {
    const panels = [minute("16:00"), minute("16:01"), { more: "2,865 lines" }, minute("07:57"), minute("07:58"), minute("07:59")];
    const wire = (c) => `<path class="wire" pathLength="100" id="s02-w-${c}" d="${WIRES[c]}"/>`;
    return `${ctx.fig(1, "A MADE-UP NIGHT, REALLY ZIPPED")}
<div class="pw" id="s02-pw">${ctx.plate("tower")}
${ov(`<defs><clipPath id="s02-cp"><rect x="690" y="-40" width="470" height="${REC.slot + 40}"/></clipPath></defs>
${wire("lamp")}${wire("wind")}${wire("door")}
<g id="s02-lit"><circle class="glow" cx="${spot.lamp[0]}" cy="${spot.lamp[1]}" r="9"/><path class="rays" d="${rays}"/></g>
<g class="cups" transform="translate(${spot.cups[0].toFixed(1)} ${spot.cups[1].toFixed(1)})">${[0, 1, 2].map(cup).join("")}</g>
${REC.keys.map(([a, b], i) => `<circle class="key" id="s02-k${i}" cx="${a}" cy="${b}" r="11"/>`).join("")}
<path d="M${REC.clock[0]} ${REC.clock[1]}V${REC.clock[1] - 19}M${REC.clock[0]} ${REC.clock[1]}l10.4 6" stroke-width="2.2"/>
<g clip-path="url(#s02-cp)">${strip({ id: "s02-st", x: X, y: Y, panels })}
<rect class="band" id="s02-band" x="${X}" y="${Y}" width="${P.w}" height="46" opacity="0"/></g>
<text class="it k" id="s02-t-lamp" x="${spot.lamp[0] - 246}" y="${spot.lamp[1] - 84}">the lamp</text>
<text class="it k" id="s02-t-wind" x="${spot.cups[0] + 70}" y="${spot.cups[1] + 10}">the wind</text>
<text class="it k" id="s02-t-door" x="${spot.door[0] - 196}" y="${spot.door[1] - 22}">the door</text>`)}</div>
<div class="nm" id="s02-log" data-layout-allow-overlap>night.log</div><div class="nm k" id="s02-zip" data-layout-allow-overlap>night.zip</div>
<div class="num" id="s02-num" data-layout-allow-overlap>0</div><div class="un" id="s02-one" data-layout-allow-overlap>LETTERS, ONE BYTE EACH</div><div class="un" id="s02-by" data-layout-allow-overlap>BYTES</div>
<div class="say" id="s02-six">6.24 times smaller</div>
<div class="say b" id="s02-all"><svg viewBox="0 0 34 34"><path pathLength="100" id="s02-ck" d="M5 18l8 9L29 7"/></svg><span>every letter is back</span></div>`;
  },
  motion: motion(function ($, w) {
    const at = (x, n) => w(x, n) - S, st = $("#s02-st"), num = $("#s02-num"), H = 648;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.drawPlate($(".plate-svg"), S - 0.25, 3.2, { lbl: 0.9, mainSpread: 0.3, detSpread: 0.3 });
    tl.fromTo($("#s02-pw"), { scale: 1.015, transformOrigin: "50% 60%" }, { scale: 1, duration: 2.6, ease: "power2.out" }, S);
    k.rise([num], S + 0.2, { y: 14, dur: 0.5 });
    // the things, their wires and their lines, each on its word
    const things = [["lamp", at("lamp") - 0.12], ["wind", at("wind") - 0.12], ["door", at("door") - 0.12]];
    things.forEach(([c, t], i) => {
      k.draw([$("#s02-w-" + c)], S + t, 0.5, 0, "power2.inOut");
      k.rise($("#s02-t-" + c), S + t - 0.05, { y: 10, dur: 0.4 });
      tl.fromTo($("#s02-k" + i), { opacity: 0 }, { opacity: 0.9, duration: 0.12, ease: "none" }, S + t + 0.42);
    });
    const lines = [0, 1, 2].map((c) => [0, 1, 3, 4, 5].map((p) => $("#s02-st-p" + p + "l" + c)));
    const zip = at("Zip"), open = at("Unzip"), full = at("door") + 0.45;
    // written so far: a minute a step, then the rest of the night in a rush
    const step = [0.35, 1.25, 2.15, 3.0, 3.9, 4.8], size = [45, 90, 43334 - 45 * 3, 43334 - 90, 43334 - 45, 43334];
    clock((t) => {
      let up = 12 / 108, N = 0;
      step.forEach((a, i) => { for (let j = 0; j < 3; j++) up += (i || j ? 1 : 0.67) * ramp(t, a + j * 0.2, a + j * 0.2 + 0.16) / 3; });
      up = Math.min(6, up);
      $("#s02-st-m").setAttribute("transform", `translate(0 ${(H - up * 108).toFixed(2)})`);
      step.forEach((a, i) => { if (t > a) N += ((size[i] - (i ? size[i - 1] : 0)) * ramp(t, a, a + (i === 2 ? 0.8 : 0.5))); });
      const p = Math.max(0, ramp(t, zip + 0.2, zip + 1.35) - (t > open ? back(t, open + 0.15, open + 1.3, 0.9) : 0));
      const q = ramp(t, zip + 0.2, zip + 1.35) - ramp(t, open + 0.15, open + 1.2);
      lay(st, t > open + 1.3 ? 0 : p);
      num.textContent = Math.round(N - (43334 - 6948) * q).toLocaleString("en-US");
      // the name and the unit change with the file: one goes, then the other comes
      const log = ramp(t, 0.2, 0.6) * (1 - ramp(t, zip + 0.2, zip + 0.35)) + ramp(t, open + 0.4, open + 0.55);
      const z = ramp(t, zip + 0.35, zip + 0.5) * (1 - ramp(t, open + 0.25, open + 0.4));
      for (const id of ["#s02-log", "#s02-one"]) $(id).style.opacity = log.toFixed(3);
      for (const id of ["#s02-zip", "#s02-by"]) $(id).style.opacity = z.toFixed(3);
      // a line lights on the word for its thing, and lets go as the strip folds
      lines.forEach((set, c) => {
        const on = t > things[c][1] + 0.3 && t < zip + 0.8;
        set.forEach((e) => e.classList.toggle("on", on));
      });
      // the sweep that finds every letter back
      const b = ramp(t, at("every", 1), at("back") + 0.1), band = $("#s02-band");
      band.setAttribute("transform", `translate(0 ${(b * (H - 46)).toFixed(1)})`);
      band.style.opacity = (0.2 * ramp(b, 0, 0.08) * (1 - ramp(b, 0.9, 1))).toFixed(3);
      // the wind cups turn all the while
      [0, 1, 2].forEach((i) => {
        const a = t * 4.4 + (i * 2 * Math.PI) / 3, x = 42 * Math.cos(a), g = $("#s02-u" + i), [arm, cu] = g.children;
        arm.setAttribute("d", `M0 0H${x.toFixed(2)}`);
        cu.setAttribute("transform", `translate(${x.toFixed(2)} 0) scale(${(Math.sin(a) < 0 ? -1 : 1) * Math.max(0.16, Math.abs(Math.sin(a))).toFixed(3)} 1)`);
      });
    });
    tl.fromTo($("#s02-lit"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, S + things[0][1]);
    k.rise($("#s02-six"), w("six") - 0.12, { y: 12, dur: 0.45 });
    tl.to($("#s02-six"), { opacity: 0.3, duration: 0.4, ease: "none" }, w("every", 1) - 0.15);
    k.rise($("#s02-all"), w("every", 1) - 0.1, { y: 12, dur: 0.45 });
    k.draw([$("#s02-ck")], w("back") - 0.1, 0.35, 0, "power2.out");
  }),
  sfx(ctx) {
    const at = ctx.seg.start;
    return [
      ...[0.35, 1.25, 2.15, 3.0, 3.9, 4.8].map((t) => ({ name: "tick", at: at + t, vol: 0.1 })),
      { name: "page", at: ctx.word("Zip") + 0.2, vol: 0.3 },
      { name: "page", at: ctx.word("Unzip") + 0.15, vol: 0.3 },
      { name: "seal", at: ctx.word("back") - 0.05, vol: 0.2 },
    ];
  },
};
