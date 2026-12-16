// 16 · Zip the finished folder. Night. zip's own output on the finished files (lab step 9), then
// the one file that grew: the 180 bytes the title takes in that zip, one square each, out of the
// zip itself (lab/shown/label.json). Twenty are the title. The rest is zip's label: the name and
// the numbers in front of it, and once more in the list at the end.

import fs from "node:fs";
import { folderCss, folderHtml, withFolder, FILES } from "./_folder.mjs";
import { N, com, MB } from "./_numbers.mjs";

const read = (f) => fs.readFileSync(new URL(`../../lab/${f}`, import.meta.url), "utf8");
const LINES = read("out.txt").split("\n").filter((l) => l.startsWith("  adding: folder/"));
const LABEL = JSON.parse(read("shown/label.json"));
const X0 = 112, W = 1696, PER = 60, PX = W / PER, Y = 736, PY = 38;
const CX = 110, CW = 880, CY = 346, LH = 35;
const RX = 1060, RW = 748;

// letters where the label holds text: PK, the name, and zip's own marks
const texty = (b, from, name) => { const at = b.map((c) => String.fromCharCode(c)).join(""), n = at.indexOf(name); const keep = new Set([0, 1]); for (let i = 0; i < name.length; i++) keep.add(n + i); return keep; };
const NAME = "folder/title.txt";
// what each file has become, under its own tab
const NOW = {
  title: ["title.txt", `${LABEL.own.length}`, "bytes, as it was"],
  words: ["words.zip", com(N.words.zip), `from ${com(N.words.bytes)}`],
  cat: ["cat.jpg", com(N.cat.jpeg), `from ${com(N.cat.bytes)}`],
  film: ["film.mp4", `${MB(N.film.bytes)} MB`, `from ${(N.film.dots / 1e9).toFixed(1)} GB`],
  log: ["film.log.gz", com(N.log.hundred), `from ${com(N.log.bytes)}`],
};

export default {
  id: "16",
  css: `${folderCss("#s16")}
#s16 .term { position: absolute; left: ${CX}px; top: ${CY}px; width: ${CW}px; height: ${50 + LH * LINES.length + 20}px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); overflow: hidden; }
#s16 .cmd { height: 50px; display: flex; align-items: center; padding: 0 26px; border-bottom: 1.6px solid var(--line); font: 500 26px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; } #s16 .cmd i { color: var(--link); font-style: normal; margin-right: 14px; }
#s16 .ol { position: relative; height: ${LH}px; padding: 0 26px 0 12px; font: 400 27px/${LH}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); white-space: pre; } #s16 .out { padding-top: 9px; }
#s16 .ol b { position: absolute; font-weight: 600; color: var(--link); } #s16 .ol s { text-decoration: none; }
#s16 .ol .me { position: absolute; left: 14px; right: 14px; top: 2px; bottom: 2px; border-radius: 5px; background: color-mix(in oklab, var(--link) 22%, transparent); }
#s16 .rs { position: absolute; left: ${RX}px; top: ${CY + 2}px; display: flex; align-items: baseline; gap: 18px; white-space: nowrap; } #s16 .rs b { font: var(--display-w) 118px/1 var(--display); color: var(--ink); } #s16 .rs i { font: italic var(--serif-w) 36px/1 var(--serif); color: var(--ink2); }
#s16 .bar { position: absolute; left: ${RX}px; height: 24px; transform-origin: 0 50%; } #s16 .lb { position: absolute; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); white-space: nowrap; }
#s16 .now { position: absolute; top: 668px; white-space: nowrap; border-top: 1.8px solid color-mix(in oklab, var(--ink) 45%, var(--bg)); padding-top: 18px; }
#s16 .now u { display: block; text-decoration: none; font: 500 19px/1 "JetBrains Mono", monospace; color: var(--ink2); }
#s16 .now b { display: block; margin-top: 16px; font: var(--display-w) 64px/1 var(--display); color: var(--ink); }
#s16 .now i { display: block; margin-top: 10px; font: italic var(--serif-w) 30px/1 var(--serif); color: var(--ink2); }
#s16 .nine { position: absolute; left: ${X0}px; top: 641px; display: flex; align-items: baseline; gap: 16px; white-space: nowrap; } #s16 .nine b { font: var(--display-w) 76px/1 var(--display); color: var(--ink); } #s16 .nine b.a { color: var(--link); } #s16 .nine i { font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); }
#s16 .by { position: absolute; width: ${(PX - 3.2).toFixed(2)}px; height: 31px; box-sizing: border-box; border: 1.6px solid color-mix(in oklab, var(--ink) 42%, var(--bg)); border-radius: 3px; font: 500 20px/28px "JetBrains Mono", monospace; text-align: center; color: var(--ink); }
#s16 .by.t { border-color: var(--link); background: var(--link); color: var(--bg); font-weight: 700; } #s16 .by span { display: block; }
#s16 .by .hl { position: absolute; inset: -1.6px; border: 1.8px solid var(--link); border-radius: 3px; background: color-mix(in oklab, var(--link) 24%, transparent); }
`,
  html(ctx) {
    const line = (l, i) => { const at = l.indexOf("("), p = l.slice(0, at), r = l.slice(at), t = l.includes("title.txt"); return `<div class="ol" id="s16-o${i}">${t ? '<span class="me" id="s16-me"></span>' : ""}${ctx.esc(p)}<s data-layout-allow-overlap>${ctx.esc(r)}</s><b style="left:${(12 + at * 16.2).toFixed(1)}px">${ctx.esc(r)}</b></div>`; };
    const sq = (b, from, kind) => { const keep = kind === "own" ? null : texty(b, from, NAME); return b.map((c, i) => { const n = from + i, x = X0 + (n % PER) * PX, y = Y + Math.floor(n / PER) * PY, ch = kind === "own" ? (c === 32 ? "" : String.fromCharCode(c)) : keep.has(i) ? String.fromCharCode(c) : ""; return `<div class="by ${kind === "own" ? "t" : "g"}" data-d="${Math.abs(n - 83.5)}" style="left:${x.toFixed(2)}px;top:${y}px">${ch && kind !== "own" ? `<span class="hl"></span>` : ""}${ctx.esc(ch)}</div>`; }).join(""); };
    const a = LABEL.front.length, b = LABEL.own.length, all = a + b + LABEL.back.length;
    const w2 = (RW * N.folder.after) / N.folder.before;
    return `${ctx.fig(11, "THE FINISHED FILES, ZIPPED ONCE MORE")}${folderHtml("16", { on: [] })}
<div class="term" id="s16-term"><div class="cmd"><i>$</i><span id="s16-cmd" data-text="zip -r folder.zip folder">zip -r folder.zip folder</span></div><div class="out">${LINES.map(line).join("")}</div></div>
<div class="rs" id="s16-rs"><b>${N.folder.percent.toFixed(1)}%</b><i>smaller, all of it</i></div>
<div class="bar" id="s16-b1" style="top:492px;width:${RW}px;background:var(--ink)"></div><div class="bar" id="s16-b2" style="top:552px;width:${w2.toFixed(1)}px;background:var(--link)"></div>
<div class="lb" id="s16-l1" style="left:${RX}px;top:524px">THE FOLDER, ${com(N.folder.before)} BYTES</div><div class="lb" id="s16-l2" style="left:${RX}px;top:584px">ZIPPED, ${com(N.folder.after)}. ${N.cut}</div>
${Object.entries(NOW).map(([f, [name, now, was]]) => `<div class="now" id="s16-now-${f}" style="left:${FILES[f].x + 10}px;width:${FILES[f].w - 20}px"><u>${name}</u><b>${now}</b><i>${was}</i></div>`).join("")}
<div class="nine" id="s16-n0"><b class="a">${b}</b><i>letters</i></div>
<div class="nine" id="s16-n1" style="left:${X0 + 208}px"><i>take</i><b id="s16-all">${all}</b><i>bytes in the zip: nine times bigger</i></div>
<div id="s16-sq">${sq(LABEL.front, 0, "label")}${sq(LABEL.own, a, "own")}${sq(LABEL.back, a + b, "label")}</div>
<div class="lb" id="s16-c1" style="right:${1920 - X0 - W}px;top:706px">THE LABEL: ${a} BYTES IN FRONT, WITH ITS NAME, DATE AND SIZE</div>
<div class="lb" id="s16-c2" style="right:${1920 - X0 - W}px;top:862px">AND ${LABEL.back.length} MORE IN THE LIST AT THE END, WITH THE SAME AGAIN</div>`;
  },
  motion: withFolder("16", function (tl, S, T, k, seg, el, F) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const show = (e, at, dur = 0.3) => tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    const grow = (e, at, dur) => tl.fromTo(e, { scaleX: 0 }, { scaleX: 1, duration: dur, ease: "power2.inOut" }, at);
    F.dots();
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // each file has what it wants
    ["words", "cat", "film", "log"].forEach((f, i) => F.on(f, w("Now") + i * 0.3));
    ["title", "words", "cat", "film", "log"].forEach((f, i) => k.rise($(`#s16-now-${f}`), i ? w("Now") + (i - 1) * 0.3 : S + 0.3, { y: 12, dur: 0.4 }));
    tl.fromTo($$(".now"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("smallest") - 0.45);
    tl.fromTo($("#s16-term"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.15);
    const quiet = $$(".by.g"), title = $$(".by.t");
    tl.fromTo([...quiet, ...title], { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    grow($("#s16-b1"), S + 0.5, 0.8);
    show($("#s16-l1"), S + 1.0);
    // zip the whole folder
    k.typeOn($("#s16-cmd"), w("Zip") - 0.2, 0.95);
    $$(".ol").forEach((l, i) => show(l, w("folder") + 0.25 + i * 0.1, 0.12));
    // almost nothing
    tl.fromTo($$(".ol b"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.09 }, w("nothing") - 0.25);
    k.rise($("#s16-rs"), w("nothing") - 0.1, { y: 14, dur: 0.45 });
    grow($("#s16-b2"), w("nothing") - 0.1, 0.8);
    show($("#s16-l2"), w("shrinks") + 0.1);
    // the guessing is done: what each was given
    $$(".hw").slice(1).forEach((h, i) => { tl.fromTo(h, { scale: 1 }, { scale: 1.16, duration: 0.2, ease: "power2.out", immediateRender: false }, w("guessing") + i * 0.1); tl.fromTo(h, { scale: 1.16 }, { scale: 1, duration: 0.4, ease: "power2.inOut", immediateRender: false }, w("guessing") + i * 0.1 + 0.3); });
    // the smallest file
    F.off(["words", "cat", "film", "log"], w("smallest") - 0.2);
    F.on("title", w("smallest") - 0.1);
    show($("#s16-me"), w("smallest"), 0.3);
    tl.fromTo(title, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out", stagger: 0.03, immediateRender: false }, w("title") - 0.35);
    k.rise($("#s16-n0"), w("title") - 0.15, { y: 10, dur: 0.4 });
    // nine times
    const c = w("comes") - 0.05;
    quiet.forEach((q) => tl.fromTo(q, { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none", immediateRender: false }, c + Number(q.dataset.d) * 0.0135));
    show($("#s16-n1"), c + 0.1, 0.25);
    k.countUp($("#s16-all"), c + 0.1, 1.3, 20, Number($("#s16-all").textContent));
    // a label on everything
    tl.fromTo($$(".by .hl"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.022 }, w("label") - 0.3);
    show($("#s16-c1"), w("puts") - 0.1, 0.3);
    show($("#s16-c2"), w("label") + 0.15, 0.3);
    F.fill("title", w("everything") + 0.1);
  }),
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("Zip") - 0.1, vol: 0.26 },
      { name: "tick", at: ctx.word("nothing"), vol: 0.16 },
      { name: "tick", at: ctx.word("title") - 0.2, vol: 0.18 },
      { name: "keys", at: ctx.word("comes"), vol: 0.2 },
      { name: "seal", at: ctx.word("label"), vol: 0.2 },
      { name: "pencil", at: ctx.word("everything") + 0.1, vol: 0.16 },
    ];
  },
};
