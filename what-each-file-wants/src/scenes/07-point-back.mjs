// 07 · Every letter back. The first eight words of the film's own file, and the notes zip really
// wrote for them: lab/notes.py reads them out of words.zip (lab/shown/notes.json, lab step 1). A
// piece that came before is tinted, then fades into an arrow that points at the place it came
// from; what stays in ink is what zip had to write out. The bar falls as the letters go.

import fs from "node:fs";
import { folderCss, folderHtml, withFolder } from "./_folder.mjs";
import { N, com } from "./_numbers.mjs";

const LINES = JSON.parse(fs.readFileSync(new URL("../../lab/shown/notes.json", import.meta.url), "utf8")).filter((l) => l.line.length > 2).slice(0, 8);
const X = 122, Y = 350, ROW = 62, FS = 34.5, CW = FS * 0.6;
const BX = 1252, BW = 150, BY = 838, BH = 452, SC = BH / N.words.bytes;

const first = LINES[0].at;
const place = (p) => { for (let i = LINES.length - 1; i >= 0; i--) if (p >= LINES[i].at) return [i, p - LINES[i].at]; return null; };
const px = ([l, c]) => [X + (c + 0.5) * CW, Y + l * ROW + ROW / 2];

// each note, cut into its runs on the lines shown: [line, first letter, letters]
const NOTES = LINES.flatMap((l) => l.notes.map(([p, n, d]) => [p + l.at, n, d])).filter(([p, , d]) => p - d >= first).map(([p, n, d]) => {
  const runs = [];
  for (let i = p; i < p + n; i++) {
    const [l, c] = place(i);
    if (l >= LINES.length || c >= LINES[l].line.length) continue;
    const last = runs[runs.length - 1];
    if (last && last[0] === l && last[1] + last[2] === c) last[2]++; else runs.push([l, c, 1]);
  }
  return { runs, d };
}).filter((n) => n.runs.length && n.runs.every(([l]) => l < LINES.length));

const arrow = ({ runs, d }) => {
  const [l, c, n] = runs.reduce((a, b) => (b[2] > a[2] ? b : a));
  const mid = LINES[l].at + c + Math.floor((n - 1) / 2), to = place(mid - d);
  if (!to) return null;
  const [x1, y1] = px([l, c + (n - 1) / 2]), [x2, y2] = px(to), up = y2 + 17;
  if (to[0] === l) { // the same line: over the top of it
    const y = y1 - 18, dip = 2 * (6 + Math.abs(x2 - x1) * 0.034), g = (dx) => `${(x2 + dx).toFixed(1)} ${(y - 12).toFixed(1)}`;
    return { l, d: `M${x1.toFixed(1)} ${y.toFixed(1)}C${(x1 - 40).toFixed(1)} ${(y - dip * 0.7).toFixed(1)} ${(x2 + 40).toFixed(1)} ${(y - dip * 0.7).toFixed(1)} ${x2.toFixed(1)} ${y.toFixed(1)}M${g(4)}L${x2.toFixed(1)} ${y.toFixed(1)}L${(x2 + 13).toFixed(1)} ${(y - 2.5).toFixed(1)}` };
  }
  const bow = l - to[0] > 1 ? 46 + 16 * (l - to[0]) : 7, mx = (x1 + x2) / 2 + bow, my = (y1 + up) / 2;
  const a = Math.atan2(up - my, x2 - mx), h = (s) => `${(x2 - 11 * Math.cos(a + s)).toFixed(1)} ${(up - 11 * Math.sin(a + s)).toFixed(1)}`;
  return { l, d: `M${x1.toFixed(1)} ${(y1 - 2).toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${up.toFixed(1)}M${h(0.5)}L${x2.toFixed(1)} ${up.toFixed(1)}L${h(-0.5)}` };
};

export default {
  id: "07",
  css: `${folderCss("#s07")}
#s07 .js { position: absolute; left: ${X}px; height: ${ROW}px; font: 400 ${FS}px/${ROW}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s07 .js b { font-weight: 400; }
#s07 .tn { position: absolute; height: 42px; border-radius: 5px; background: color-mix(in oklab, var(--link) 17%, transparent); }
#s07 .ar { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.7; stroke-linecap: round; stroke-linejoin: round; }
#s07 .ar path { stroke-dasharray: 100 110; }
#s07 .bar { position: absolute; left: ${BX}px; width: ${BW}px; top: ${BY - BH}px; height: ${BH}px; transform-origin: 50% 100%; background: var(--link); }
#s07 .sc { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2; }
#s07 .sc path { stroke-dasharray: 100 110; }
#s07 .was { position: absolute; left: ${BX}px; width: ${BW}px; top: ${BY - BH}px; height: ${BH}px; box-sizing: border-box; border: 2px dashed color-mix(in oklab, var(--link) 60%, var(--bg)); border-bottom: 0; }
#s07 .lv { position: absolute; left: ${BX + BW + 22}px; top: ${BY - BH - 30}px; display: flex; align-items: baseline; gap: 14px; white-space: nowrap; }
#s07 .lv b { font: var(--display-w) 72px/1 var(--display); color: var(--ink); } #s07 .lv i { font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); }
#s07 .five { position: absolute; left: ${BX + BW + 22}px; top: 404px; font: var(--display-w) 176px/0.9 var(--display); color: var(--ink); white-space: nowrap; }
#s07 .ft { position: absolute; left: ${BX + BW + 218}px; top: 446px; font: var(--display-w) 50px/1.02 var(--display); color: var(--ink); white-space: nowrap; }
#s07 .sm { position: absolute; font: 500 15px/1.5 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); white-space: nowrap; }
#s07 .nl { position: absolute; left: ${BX + BW + 24}px; top: 582px; font: italic var(--serif-w) 38px/1 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const e = ctx.esc, p = `pathLength="100"`;
    const runs = NOTES.flatMap((n, i) => n.runs.map((r) => [...r, i]));
    const rows = LINES.map((l, i) => {
      const mine = runs.filter((r) => r[0] === i).sort((a, b) => a[1] - b[1]);
      let out = "", at = 0;
      for (const [, c, n] of mine) { out += `<b>${e(l.line.slice(at, c))}</b><b class="g">${e(l.line.slice(c, c + n))}</b>`; at = c + n; }
      return `<div class="js" id="s07-r${i}" style="top:${Y + i * ROW}px">${out}<b>${e(l.line.slice(at))}</b></div>`;
    }).join("\n");
    const tints = runs.map(([l, c, n]) => `<div class="tn" data-l="${l}" style="left:${(X + c * CW).toFixed(1)}px;top:${Y + l * ROW + 10}px;width:${(n * CW - 2).toFixed(1)}px"></div>`).join("");
    const arrows = NOTES.map(arrow).filter(Boolean);
    return `${ctx.fig(4, "THE FILE'S FIRST LINES, AND THE NOTES ZIP WROTE FOR THEM")}${folderHtml("07", { on: ["words"] })}
<div id="s07-tints">${tints}</div>
${rows}
<svg class="ar" viewBox="0 0 1920 1080">${arrows.map((a) => `<path ${p} data-l="${a.l}" d="${a.d}"/>`).join("")}</svg>
<svg class="sc" viewBox="0 0 1920 1080"><path ${p} d="M${BX - 22} ${BY}H${BX + BW + 20}"/></svg>
<div class="was" id="s07-was"></div>
<div class="bar" id="s07-bar"></div>
<div class="lv" id="s07-lv"><b id="s07-n">${com(N.words.zip)}</b><i>bytes</i></div>
<div class="five" id="s07-five">${N.words.times}</div><div class="ft" id="s07-ft">times<br>smaller</div>
<div class="nl" id="s07-nl" data-layout-allow-overlap>nothing lost</div>
<div class="sm" id="s07-s1" style="left:${BX + BW + 26}px;top:634px">UNZIPPED, ALL ${com(N.words.bytes)}<br>LETTERS ARE BACK</div>
<div class="sm" id="s07-s2" style="left:${X}px;top:860px">OTHER PROGRAMS REACH ${N.words.others} TIMES, ALSO WITH NOTHING LOST</div>`;
  },
  motion: withFolder("07", function (tl, S, T, k, seg, el, F) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const show = (e, at, dur = 0.3) => tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    F.dots();
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // every letter of it
    $$(".js").forEach((r, i) => tl.fromTo(r, { opacity: 0, clipPath: "inset(0 100% 0 0)" }, { opacity: 1, clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "power1.out" }, S + 0.08 + i * 0.12));
    k.draw($$(".sc path"), S + 0.2, 0.6, 0.2);
    tl.fromTo($("#s07-bar"), { opacity: 0, scaleY: 0 }, { opacity: 1, scaleY: 1, duration: 0.9, ease: "power3.out" }, S + 0.25);
    show($("#s07-lv"), S + 0.7);
    show($("#s07-was"), S + 1.2, 0.3);
    F.fill("words", w("every") - 0.05);
    // the same letters come again
    const tints = $$("#s07-tints .tn"), a = w("same") - 0.1;
    tints.forEach((t) => tl.fromTo(t, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, a + Number(t.dataset.l) * 0.17));
    // point back, and let them go
    const b = w("point") - 0.1, step = 0.24;
    $$(".ar path").forEach((x) => k.draw([x], b + (Number(x.dataset.l) - 1) * step, 0.4, 0));
    $$(".js").forEach((r, i) => { const g = Array.from(r.querySelectorAll(".g")); if (g.length) tl.fromTo(g, { opacity: 1 }, { opacity: 0.16, duration: 0.45, ease: "none", immediateRender: false }, b + Math.max(0, i - 1) * step + 0.1); });
    tints.forEach((t) => tl.fromTo(t, { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "none", immediateRender: false }, b + Math.max(0, Number(t.dataset.l) - 1) * step + 0.1));
    const full = 23231, zip = 4507, fall = { duration: 2.3, ease: "power2.out", immediateRender: false };
    tl.fromTo($("#s07-bar"), { scaleY: 1 }, { scaleY: zip / full, ...fall }, b);
    tl.fromTo($("#s07-lv"), { y: 0 }, { y: 452 * (1 - zip / full), ...fall }, b);
    k.countUp($("#s07-n"), b, 2.3, full, zip);
    k.rise($("#s07-five"), w("five") - 0.12, { y: 20, dur: 0.5 });
    k.rise($("#s07-ft"), w("times") - 0.12, { y: 14, dur: 0.45 });
    k.rise($("#s07-nl"), w("and") - 0.2, { y: 12, dur: 0.45 });
    show($("#s07-s1"), w("smaller") - 0.15, 0.3);
    show($("#s07-s2"), w("zip") + 0.1, 0.4);
  }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.1, vol: 0.16 },
      { name: "pencil", at: ctx.word("every"), vol: 0.16 },
      { name: "pencil", at: ctx.word("point"), vol: 0.18 },
      { name: "seal", at: ctx.word("five"), vol: 0.2 },
    ];
  },
};
