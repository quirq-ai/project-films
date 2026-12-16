// 10 · Each one is a guess. The whole first chapter in one frame: the three compressions down the
// side, each with the guess it makes, and the files in hand across the top. Every pair has its
// measured result. Then the wrong guesses are crossed out, and what is left is the right one for
// each file. The film takes two at once: its own compression forgives dots and keeps changes.

import { folderCss, folderHtml, withFolder, FILES } from "./_folder.mjs";
import { GUESS, guessCss } from "./_guesses.mjs";
import { N } from "./_numbers.mjs";

const Y = [342, 512, 682], H = 162;
const ROWS = [
  { id: "r1", tool: "ZIP", draw: "again", say: ["letters that", "come again"], w: "letters", cells: [[N.words.times, "times smaller", 1], [N.cat.zip, "times smaller", 0], [N.film.zip, "times smaller", 0], [N.log.times, "times smaller", 1]] },
  { id: "r2", tool: "JPEG", draw: "eye", say: ["dots your", "eye forgives"], w: "dots", cells: [["9 in 10", "letters wrong", 0], [N.cat.times, "times smaller", 1], [N.film.wholeTimes, "times, this guess alone", 1], ["9 in 10", "letters wrong", 0]] },
  { id: "r3", tool: "H.264", draw: "frames", say: ["pictures that", "hardly change"], w: "pictures", cells: [["", "no pictures in it", 0], ["", "only one picture", 0], [N.film.times, "times, both guesses", 1], ["", "no pictures in it", 0]] },
];
const COLS = ["words", "cat", "film", "log"];

export default {
  id: "10",
  css: `${folderCss("#s10")}${guessCss("#s10")}
#s10 .ce { position: absolute; height: ${H}px; box-sizing: border-box; border: 1.6px solid color-mix(in oklab, var(--ink) 26%, var(--bg)); border-radius: 5px; background: color-mix(in oklab, var(--surface) 66%, transparent); }
#s10 .hd { position: absolute; left: 110px; width: 520px; height: ${H}px; border-top: 1.6px solid color-mix(in oklab, var(--ink) 40%, var(--bg)); }
#s10 .hd.l { border-bottom: 1.6px solid color-mix(in oklab, var(--ink) 40%, var(--bg)); }
#s10 .tl { position: absolute; left: 232px; top: 16px; display: flex; align-items: baseline; gap: 13px; white-space: nowrap; }
#s10 .tl b { font: 600 20px/1 "JetBrains Mono", monospace; letter-spacing: 2.6px; color: var(--ink); } #s10 .tl i { font: italic var(--serif-w) 30px/1 var(--serif); color: var(--link); }
#s10 .sy { position: absolute; left: 230px; top: 56px; font: var(--display-w) 47px/1.02 var(--display); color: var(--ink); white-space: nowrap; }
#s10 .hd .gs { left: 10px; top: 14px; }
#s10 .hd .qm { position: absolute; left: 72px; top: 24px; font: var(--display-w) 110px/1 var(--display); color: color-mix(in oklab, var(--ink) 30%, var(--bg)); }
#s10 .v { position: absolute; text-align: center; white-space: nowrap; }
#s10 .v b { display: block; font: var(--display-w) 84px/1 var(--display); color: var(--ink); } #s10 .v i { display: block; margin-top: 6px; font: italic var(--serif-w) 28px/1 var(--serif); color: var(--ink2); }
#s10 .v.t i { margin-top: 48px; font-size: 32px; }
#s10 .ok { position: absolute; box-sizing: border-box; border: 4px solid var(--link); border-radius: 7px; background: color-mix(in oklab, var(--link) 13%, transparent); }
#s10 .xs { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 3.4; stroke-linecap: round; } #s10 .xs path { stroke-dasharray: 100 110; }
#s10 .sm { position: absolute; left: 112px; top: 861px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const box = (f) => `left:${FILES[f].x}px;width:${FILES[f].w}px`;
    const heads = ROWS.map((r, i) => `<div class="hd${i === 2 ? " l" : ""}" id="s10-${r.id}" style="top:${Y[i]}px"><svg class="gs" viewBox="0 0 190 140">${GUESS[r.draw]}</svg><span class="qm">?</span><div class="tl"><b>${r.tool}</b><i>guesses</i></div><div class="sy">${r.say.join("<br>")}</div></div>`).join("\n");
    const cells = ROWS.map((r, i) => COLS.map((f) => `<div class="ce" style="${box(f)};top:${Y[i]}px"></div>`).join("")).join("\n");
    const vals = ROWS.map((r, i) => r.cells.map(([b, t, ok], j) => `<div class="v${b === "" ? " t" : ""} ${ok ? "yes" : "no"} ${r.id}" style="${box(COLS[j])};top:${Y[i] + 20}px">${b === "" ? "" : `<b>${b}</b>`}<i data-layout-allow-overlap>${t}</i></div>`).join("")).join("\n");
    const x = (f, i) => { const { x: a, w } = FILES[f], y = Y[i]; return `<path pathLength="100" d="M${a + 18} ${y + H - 20}C${(a + w * 0.36).toFixed(0)} ${y + H * 0.64} ${(a + w * 0.64).toFixed(0)} ${y + H * 0.4} ${a + w - 18} ${y + 18}"/>`; };
    const wrong = [["cat", 0], ["film", 0], ["words", 1], ["log", 1], ["words", 2], ["cat", 2], ["log", 2]];
    const ok = (f, i, to = i) => `<div class="ok" style="${box(f)};top:${Y[i]}px;height:${Y[to] + H - Y[i]}px"></div>`;
    return `${ctx.fig(7, "THREE GUESSES, TRIED ON FOUR FILES")}${folderHtml("10", { on: COLS })}
${cells}
${ok("words", 0)}${ok("cat", 1)}${ok("film", 1, 2)}${ok("log", 0)}
${heads}
${vals}
<svg class="xs" viewBox="0 0 1920 1080">${wrong.map(([f, i]) => x(f, i)).join("")}</svg>
<div class="sm" id="s10-sm">AGAINST THE FILE WRITTEN OUT IN FULL. FILM AND LOG: ${N.cut}</div>`;
  },
  motion: withFolder("10", function (tl, S, T, k, seg, el, F) {
    const $$ = (s, e = el) => Array.from(e.querySelectorAll(s)), $ = (s, e = el) => e.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const show = (e, at, dur = 0.3) => tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    F.dots();
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // every pair has an empty place
    tl.fromTo($$(".ce"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.02 }, S);
    show($$(".hd"), S, 0.2);
    // every compression is a guess
    $$(".hd").forEach((h, i) => {
      k.rise($(".tl b", h), w("compression") - 0.35 + i * 0.16, { y: 8, dur: 0.35 });
      show($(".tl i", h), w("guess") - 0.15 + i * 0.14, 0.25);
      k.pop($(".qm", h), w("guess") + i * 0.14, { from: 0.6, dur: 0.35 });
    });
    // at what the file is: the guess, and what it gives on each file
    [["r1", w("letters")], ["r2", w("dots")], ["r3", w("pictures")]].forEach(([id, at]) => {
      const h = $(`#s10-${id}`), all = $$("path,rect,circle:not(.f):not(.fa)", $(".gs", h));
      tl.fromTo($(".qm", h), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, at - 0.25);
      k.draw(all, at - 0.2, 0.45, 0.6);
      const soft = $$("text,.f,.fa", $(".gs", h));
      if (soft.length) tl.fromTo(soft, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.02 }, at + 0.1);
      const pg = $$(".pg", h);
      if (pg.length) tl.fromTo(pg, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.2, ease: "none" }, at - 0.1);
      k.rise($(".sy", h), at - 0.1, { y: 12, dur: 0.45 });
      k.rise($$(`.v.${id}`), at + 0.35, { y: 12, dur: 0.4, stagger: 0.18 });
    });
    show($("#s10-sm"), w("pictures") + 0.6, 0.35);
    // the best is the one that guesses right
    const b = w("best") - 0.1;
    $$(".xs path").forEach((x, i) => k.draw([x], b + i * 0.13, 0.4, 0));
    tl.fromTo($$(".v.no"), { opacity: 1 }, { opacity: 0.42, duration: 0.4, ease: "none", stagger: 0.1, immediateRender: false }, b + 0.15);
    tl.fromTo($$(".ok"), { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out", stagger: 0.18 }, w("guesses") - 0.05);
  }),
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("letters") - 0.15, vol: 0.14 },
      { name: "pencil", at: ctx.word("dots") - 0.15, vol: 0.14 },
      { name: "pencil", at: ctx.word("pictures") - 0.15, vol: 0.14 },
      { name: "tick", at: ctx.word("best"), vol: 0.16 },
      { name: "seal", at: ctx.word("guesses"), vol: 0.22 },
    ];
  },
};
