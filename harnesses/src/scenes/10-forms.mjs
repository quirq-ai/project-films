// 10 · Ten ways to ask. The same slip, as a form: each harness prints its own, and the model has to
// fill it in. The box for the old line is outlined, the box for the new line is filled (the film's
// two signs). Field names and tool names are from each program's source (FACTS.md, frame 10).
import { TEN } from "./_ten.mjs";
import { L, inkCss } from "./_mount.mjs";
import { slipPath } from "./_letter.mjs";

const COL = [120, 975], W = 825, Y0 = 212, PITCH = 121, H = 103, CX = 236;
const pos = (i) => [COL[Math.floor(i / 5)], Y0 + PITCH * (i % 5)];
// o: the old line, n: the new line, p: anything else, r: what the voice names
const FORMS = [
  ["no tool", [["p", "hello.py"], ["r w", "the whole new file, as text"]]],
  ["Edit", [["p", "file_path"], ["o", "old_string"], ["n", "new_string"]]],
  ["apply_patch", [["o", '- return "Hello, " + name'], ["n", '+ return f"Hello, {name}"']]],
  ["edit", [["p", "file_path"], ["o", "old_string"], ["n", "new_string"]]],
  ["replace", [["p", "file_path"], ["p", "instruction"], ["o", "old_string"], ["n", "new_string"]]],
  ["edit", [["p", "path"], ["o", "before"], ["n", "after"]]],
  ["bash", [["p", "command"], ["r", "sed -i 's/.../.../' hello.py ..."]]],
  ["edit", [["p", "path"], ["o", "oldString"], ["n", "newString"]]],
  ["edit", [["p", "path"], ["p", "edits"], ["o", "oldText"], ["n", "newText"]]],
  ["edit", [["p", "path"], ["o", "old_string"], ["n", "new_string"]]],
];

export default {
  id: "10",
  css: `${inkCss("#s10")}
#s10 .slip { fill: var(--surface); stroke: var(--ink); stroke-width: 2.2; }
#s10 .nm { position: absolute; font: 600 24px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s10 .vr { position: absolute; font: 400 16px/1 "JetBrains Mono", monospace; color: var(--muted); white-space: nowrap; }
#s10 .tl { position: absolute; font: 600 28px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s10 .tl.none { font: italic var(--serif-w) 29px/1 var(--serif); color: var(--ink2); }
#s10 .tl u { position: absolute; left: 0; right: 0; bottom: -6px; height: 4px; border-radius: 2px; background: var(--link); transform-origin: 0 50%; }
#s10 .fs { position: absolute; display: flex; gap: 10px; align-items: center; font: 500 17.5px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; color: var(--ink2); }
#s10 .fs span { position: relative; display: block; padding: 7px 8px 8px; }
#s10 .fs .p:first-child { padding-left: 0; }
#s10 .fs em { position: absolute; inset: 0; border: 2px solid var(--ink); border-radius: 6px; box-sizing: border-box; }
#s10 .fs .r em { border-color: var(--link); border-width: 3px; border-radius: 16px; inset: -2px -4px; }
#s10 .fs .r:first-child { padding-left: 8px; }
#s10 .fs .w { font: italic var(--serif-w) 24px/18px var(--serif); padding: 6px 12px 9px; }
#s10 .fs .n b { position: absolute; inset: 0; padding: 7px 8px 8px; background: var(--ink); color: var(--surface); font-weight: 500; border-radius: 6px; }
#s10 .key { position: absolute; display: flex; gap: 12px; align-items: center; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; top: 846px; }
#s10 .key i { width: 34px; height: 20px; border: 2px solid var(--ink); border-radius: 5px; box-sizing: border-box; } #s10 .key i.f { background: var(--ink); }
`,
  html(ctx) {
    const e = ctx.esc;
    const slips = TEN.map((_, i) => { const [x, y] = pos(i); return `<path ${L} class="slip" id="s10-s${i}" d="${slipPath(x, y, W, H, 12)}"/>`; }).join("");
    const rows = TEN.map((h, i) => {
      const [x, y] = pos(i), [tool, fs] = FORMS[i];
      return `<div class="nm" id="s10-n${i}" style="left:${x + 28}px;top:${y + 26}px">${h.name}</div><div class="vr" id="s10-v${i}" style="left:${x + 28}px;top:${y + 60}px">${h.ver}</div>
<div class="tl${i ? "" : " none"}" id="s10-t${i}" style="left:${x + CX}px;top:${y + 16}px">${e(tool)}${i ? `<u id="s10-u${i}"></u>` : ""}</div>
<div class="fs" id="s10-f${i}" style="left:${x + CX}px;top:${y + 56}px">${fs.map(([k, t]) => `<span class="${k}">${e(t)}${k === "n" ? `<b>${e(t)}</b>` : k === "p" ? "" : "<em></em>"}</span>`).join("")}</div>`;
    }).join("\n");
    return `${ctx.fig(7, "THE FORM EACH ONE PRINTS FOR THE SAME CHANGE · SOURCES AND DOCS, DEC 2026")}
<svg class="ink" viewBox="0 0 1920 1080">${slips}</svg>
${rows}
<div class="key" id="s10-k1" style="left:122px"><i></i>THE OLD LINE</div><div class="key" id="s10-k2" style="left:364px"><i class="f"></i>THE NEW LINE</div>
<div class="small" id="s10-sm" style="left:975px;top:830px;white-space:pre">CLAUDE CODE AND CRUSH ARE ONE CAPITAL LETTER APART.
WITH ANOTHER MODEL, SOME PRINT ANOTHER FORM.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // ten forms, one for each harness
    for (let i = 0; i < 10; i++) {
      const t = S + 0.08 + i * 0.07;
      tl.fromTo($("#s10-s" + i), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t);
      k.draw([$("#s10-s" + i)], t, 0.6, 0);
      k.rise($("#s10-n" + i), t + 0.15, { y: 8, dur: 0.35 });
      k.fade($("#s10-v" + i), t + 0.3, 0.3);
      k.rise($("#s10-t" + i), w("harness") - 0.3 + i * 0.06, { y: 8, dur: 0.35 });
      k.fade($("#s10-f" + i), w("harness") + i * 0.06, 0.35);
    }
    // the old line and the new line
    const o = w("old") - 0.1, n = w("new") - 0.1;
    const olds = $$(".o em"), news = $$(".n b");
    olds.forEach((x, i) => tl.fromTo(x, { opacity: 0, scale: 1.14 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out" }, o + i * 0.05));
    news.forEach((x, i) => tl.fromTo(x, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.35, ease: "power3.out" }, n + i * 0.05));
    k.rise($("#s10-k1"), o, { y: 10, dur: 0.4 });
    k.rise($("#s10-k2"), n, { y: 10, dur: 0.4 });
    // a typed command; the whole file
    const ring = (q, t) => tl.fromTo(q, { opacity: 0, scale: 1.1 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" }, t);
    ring($("#s10-f6 .r em"), w("typed") - 0.1);
    ring($("#s10-f0 .r em"), w("whole") - 0.1);
    // no two alike
    const a = w("no") - 0.1;
    for (let i = 1; i < 10; i++) k.strike($("#s10-u" + i), a + i * 0.1, 0.35);
    k.fade($("#s10-sm"), w("spell") - 0.15, 0.5);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.12, vol: 0.2 },
      { name: "keys", at: ctx.word("harness"), vol: 0.16 },
      { name: "tick", at: ctx.word("old"), vol: 0.16 },
      { name: "tick", at: ctx.word("new"), vol: 0.2 },
      { name: "tick", at: ctx.word("command") - 0.3, vol: 0.18 },
      { name: "tick", at: ctx.word("whole"), vol: 0.18 },
    ];
  },
};
