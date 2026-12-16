// The job slip: one paper that grows, always in the same place (frames 12, 13, 14 and 17). Its
// first half holds the job and what done means. Its second half folds out below: the owner, and
// what the job is worth. A dip pen writes on it, so its words are in the written face.

import { ink } from "./_shop.mjs";
import { bez, hatch, ell } from "../../assets/plates/src/engrave.mjs";
import { keyboard, mouse } from "../../assets/plates/src/things.mjs";

export const SLIP = { x: 130, y: 206, w: 520, fold: 372, h: 646 };
export const ROWY = [156, 226, 296]; // the three lines, from the slip's top
export const slipCss = (sc) => `
${sc} .slip { position: absolute; left: ${SLIP.x}px; top: ${SLIP.y}px; width: ${SLIP.w}px; height: ${SLIP.h}px; }
${sc} .half { position: absolute; left: 0; width: 100%; box-sizing: border-box; background: var(--surface); border: 2.4px solid var(--ink); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 30px 60px -32px rgba(28,27,24,.38); }
${sc} .h1 { top: 0; height: ${SLIP.fold}px; border-radius: 8px 8px 4px 4px; }
${sc} .h2 { top: ${SLIP.fold - 2}px; height: ${SLIP.h - SLIP.fold + 2}px; border-top: 2px dashed var(--ink2); border-radius: 4px 4px 8px 8px; }
${sc} .half .tg { position: absolute; left: 30px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .half .jb { position: absolute; left: 29px; top: 50px; font: var(--display-w) 50px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .half .ru { position: absolute; left: 30px; right: 30px; height: 1.6px; background: var(--con); }
${sc} .dm { color: var(--link) !important; }
${sc} .bx { position: absolute; left: 30px; width: 42px; height: 42px; box-sizing: border-box; border: 3px solid var(--link); border-radius: 6px; background: var(--bg); }
${sc} .wr { position: absolute; left: 92px; font: italic var(--serif-w) 43px/1.1 var(--serif); color: var(--ink); white-space: nowrap; }
${sc} .half .ow { position: absolute; left: 30px; top: 48px; font: italic var(--serif-w) 56px/1.1 var(--serif); color: var(--ink); white-space: nowrap; }
${sc} .half .wo { position: absolute; left: 30px; top: 158px; font: var(--display-w) 92px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .half .eg { position: absolute; left: 232px; top: 184px; padding: 9px 12px 8px; border: 2px solid var(--muted); border-radius: 6px; font: 600 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
${sc} .half .on { position: absolute; left: 233px; top: 216px; font: 500 16.5px/1.3 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--muted); white-space: nowrap; }
${sc} .half .eg { top: 172px; }
${sc} .mini { position: absolute; left: 0; top: 0; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
${sc} .mini path { stroke-dasharray: 100 110; }
${sc} .pen { position: absolute; left: 0; top: 0; width: 10px; height: 10px; overflow: visible; fill: none; stroke: var(--ink); stroke-linecap: round; stroke-linejoin: round; }
${sc} .pen .bd { fill: var(--surface); stroke: none; }`;

const LINES = ["keyboard back", "mouse back", "nothing else"];
/** The first half. Its words have ids p-r0 to p-r2, its boxes p-b0 to p-b2. */
export const slipTop = (p) => `<div class="half h1" id="${p}-h1"><div class="tg" style="top:24px">SHOP JOB 14</div><div class="jb">Send back the gaming gear</div><div class="ru" style="top:116px"></div><div class="tg dm" style="top:130px">DONE MEANS</div>
${LINES.map((t, i) => `<div class="bx" id="${p}-b${i}" style="top:${ROWY[i] + 3}px"></div><div class="wr" id="${p}-r${i}" style="top:${ROWY[i]}px">${t}</div>`).join("")}
<svg class="mini" width="10" height="10"><g id="${p}-g0">${ink((s) => keyboard(s, "a", 438, ROWY[0] + 46, 0.6)).replace(/stroke-width="[\d.]+"/g, 'stroke-width="1.5"')}</g><g id="${p}-g1">${ink((s) => mouse(s, "a", 438, ROWY[1] + 54, 0.42)).replace(/stroke-width="[\d.]+"/g, 'stroke-width="1.5"')}</g></svg></div>`;
/** The second half: the owner and the worth. */
export const slipEnd = (p) => `<div class="half h2" id="${p}-h2"><div class="tg" style="top:22px">OWNER</div><div class="ow" id="${p}-ow">the shop</div><div class="ru" style="top:112px"></div><div class="tg" style="top:132px">WORTH</div><div class="wo" id="${p}-wo" data-layout-allow-overlap>$4.00</div><div class="eg" id="${p}-eg">EXAMPLE</div><div class="on" id="${p}-on">WRITTEN ONCE FOR<br>EACH KIND OF JOB</div></div>`;

// The pen, its point at (0, 0). Steel nib, ferrule, holder.
const penInk = (s) => {
  const a = (-52 * Math.PI) / 180, c = Math.cos(a), n = Math.sin(a), t = (pts) => pts.map(([u, v]) => [u * c - v * n, u * n + v * c]);
  const holder = [...bez([84, -9], [150, -17], [270, -15], [352, -4]), ...bez([352, -4], [358, -2], [358, 2], [352, 4]), ...bez([352, 4], [270, 15], [150, 17], [84, 9])];
  const nib = [...bez([0, 0], [22, -5], [40, -13], [62, -9]), [62, 9], ...bez([62, 9], [40, 13], [22, 5], [0, 0])];
  s.face(t(nib)); s.stroke("a", t(nib), true, 2);
  s.stroke("a", t([[3, 0], [40, 0]]), false, 1.2); s.stroke("a", t(ell(44, 0, 4, 3)), false, 1.2);
  s.face(t(holder)); s.stroke("a", t(holder), true, 2.4);
  s.add("a", hatch(t([[96, 4], [200, 9], [340, 3], [340, -1], [200, 3], [96, 1]]), 4, 38), 0.9);
  const fe = [[60, -10], [86, -10], [86, 10], [60, 10]];
  s.face(t(fe)); s.stroke("a", t(fe), true, 2); s.add("a", [t([[67, -10], [67, 10]]), t([[78, -10], [78, 10]])], 1.2);
  s.outline = [t(nib), t(holder), t(fe)];
};
export const pen = (id) => { const o = {}; const m = ink((s) => { penInk(s); o.p = s.outline; }); return `<svg class="pen" id="${id}" viewBox="0 0 10 10">${o.p.map((q) => `<path class="bd" d="M${q.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join("L")}Z"/>`).join("")}${m}</svg>`; };

/** In the page: words appear under the pen, left to right. Each of `jobs` is {el, at, dur}; the pen
 *  comes in before the first one and leaves after the last. Coordinates are on the slip. */
export function writeWith(tl, pen, jobs, k) {
  const pos = (j) => { let x = 0, y = 0, e = j.el; while (e && !e.classList.contains("scene-in")) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return { x, y: y + j.el.offsetHeight * 0.72, w: j.el.offsetWidth }; };
  const P = jobs.map(pos), first = jobs[0], last = jobs[jobs.length - 1];
  tl.fromTo(pen, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, first.at - 0.35);
  tl.fromTo(pen, { x: P[0].x + 120, y: P[0].y - 90 }, { x: P[0].x, y: P[0].y, duration: 0.35, ease: "power2.out" }, first.at - 0.35);
  jobs.forEach((j, i) => {
    tl.fromTo(j.el, { clipPath: "inset(-20% 102% -20% -2%)" }, { clipPath: "inset(-20% -4% -20% -2%)", duration: j.dur, ease: "none" }, j.at);
    tl.fromTo(pen, { x: P[i].x }, { x: P[i].x + P[i].w, duration: j.dur, ease: "none", immediateRender: false }, j.at);
    const n = Math.max(2, Math.round(j.dur / 0.09));
    for (let q = 0; q < n; q++) tl.fromTo(pen, { y: P[i].y + (q % 2 ? -13 : 0) }, { y: P[i].y + (q % 2 ? 0 : -13), duration: j.dur / n, ease: "sine.inOut", immediateRender: false }, j.at + (q * j.dur) / n);
    const nx = jobs[i + 1];
    if (nx) tl.fromTo(pen, { x: P[i].x + P[i].w, y: P[i].y }, { x: P[i + 1].x, y: P[i + 1].y, duration: Math.min(0.3, nx.at - j.at - j.dur), ease: "power2.inOut", immediateRender: false }, nx.at - Math.min(0.3, nx.at - j.at - j.dur));
  });
  const L = P[P.length - 1], e = last.at + last.dur;
  tl.fromTo(pen, { x: L.x + L.w, y: L.y }, { x: L.x + L.w + 130, y: L.y - 80, duration: 0.4, ease: "power2.in", immediateRender: false }, e + 0.05);
  tl.fromTo(pen, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, e + 0.25);
}
