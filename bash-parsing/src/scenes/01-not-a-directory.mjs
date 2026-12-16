// 01 · Not a directory? One real session in a bash window: the line, Enter, the error. Under it what
// the line was for: a file, and the empty place where its dated copy should be. That place is filled
// in frame 18. The folder nobody mentioned is drawn in dashes. At the end the reading glass of the
// whole film comes down on the line, on $file.

import { smallCss, keyCss, key } from "./_bench.mjs";
import { termCss, termCard } from "./_term.mjs";
import { stageCss } from "./_stage.mjs";

const X = 250, Y = 168, F = 42, ADV = F * 0.6, PAD = 40, LH = 74;
const LINE = 'cp $file "$(date "+%d %b") $file" && echo saved';
const X0 = X + 2 + PAD + ADV * 2, MY = Y + 2 + 58 + 20 + LH * 1.5; // where the line begins, and its middle
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export default {
  id: "01",
  css: `${stageCss("#s01")}${smallCss("#s01")}${keyCss("#s01")}${termCss("#s01", { font: F, lh: LH, pad: 20, padX: PAD })}
#s01 .t { left: ${X}px; top: ${Y}px; width: 1420px; }
#s01 .run2 { left: 1054px; top: 504px; }
#s01 .plate-files .K { color: var(--ink); }
#s01 .plate-files .K-place { color: var(--link); }
#s01 .plate-files .K-folder { color: var(--link); }
#s01 .fcap { position: absolute; top: 816px; transform: translateX(-50%); font: 600 30px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s01 .fcap.pl { color: var(--link); }
#s01 .qm { position: absolute; left: 1386px; top: 694px; width: 80px; text-align: center; font: var(--display-w) 84px/1 var(--display); color: var(--link); }
#s01 .dir { position: absolute; left: 1426px; top: 812px; transform: translateX(-50%); font: italic var(--serif-w) 36px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s01 .g1 { position: absolute; left: 0; top: ${MY}px; width: 0; height: 0; }
#s01 .g1 .ln1 { position: absolute; left: -104px; top: -104px; width: 208px; height: 208px; border-radius: 50%; overflow: hidden; background: var(--surface); box-shadow: 0 26px 46px -16px rgba(28,27,24,.5); }
#s01 .g1 .tx { position: absolute; left: 0; top: 0; font: 600 ${F * 1.6}px/204px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--link); white-space: pre; }
#s01 .g1 svg { position: absolute; left: -100px; top: -100px; width: 260px; height: 260px; overflow: visible; fill: none; stroke-linecap: round; }`,
  html(ctx) {
    return `<div class="term t" id="s01-t">${termCard("s01", { note: "", lines: [["c", 'file="my notes.txt"'], ["c", LINE], ["o", "cp: 16 Dec my notes.txt is not a directory", "is not a directory"]] })}</div>
<div class="small run2" id="s01-run">BASH 3.2 AND 5.2, THE SAME RESULT, LOCAL RUN</div>
<div class="pw" id="s01-fi">${ctx.plate("files")}</div>
<svg class="ov"><path id="s01-ar" pathLength="100" stroke="var(--ink)" stroke-width="3" d="M546 712H800M786 700L800 712L786 724"/><path id="s01-x" pathLength="100" stroke="var(--ink)" stroke-width="6" d="M862 672L938 756M938 672L862 756"/><path id="s01-nu" pathLength="100" stroke="var(--link)" stroke-width="3" d="M342 858H558"/></svg>
<div class="fcap" id="s01-n1" style="left:450px">my notes.txt</div><div class="fcap pl" id="s01-n2" style="left:900px">16 Dec my notes.txt</div>
${key("s01-key", 1308, 640)}
<div class="qm" id="s01-qm">?</div><div class="dir" id="s01-dir">a directory is a folder</div>
<div class="g1" id="s01-g" data-layout-ignore><div class="ln1"><div class="tx" id="s01-tx">${esc(LINE)}</div></div><svg viewBox="-100 -100 260 260"><circle r="105" stroke="var(--link)" stroke-width="8"/><circle r="115" stroke="var(--link)" stroke-width="1.6"/><path d="M79 79L146 146" stroke="var(--link)" stroke-width="18"/><path d="M-76 -46A90 90 0 0 1 -32 -84" stroke="var(--ink)" stroke-width="2.4" opacity=".28"/></svg></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector("#s01-" + s), w = (x, n) => k.word(seg, x, n);
    const ADV = 42 * 0.6, X0 = 250 + 2 + 40 + ADV * 2, M = 1.6, R = 104;
    const K = (x) => $("fi").querySelector(".K-" + x);
    K("copy").style.display = "none"; // it is made in frame 18
    const off = (els, t, d = 0.25) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, t);
    tl.fromTo($("t"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, S);
    k.typeOn($("cmd1"), S + 0.15, 1.25);
    // what it is for: a dated copy, of a file called my notes
    k.draw(Array.from(K("place").querySelectorAll("path")), w("dated") - 0.15, 0.7, 0);
    tl.fromTo($("n2"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, w("dated") + 0.1);
    tl.fromTo([K("notes"), $("n1")], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.1 }, S + 0.15);
    k.draw([$("ar")], w("copy") - 0.1, 0.6, 0);
    k.draw([$("nu")], w("my") - 0.05, 0.5, 0);
    // Enter
    tl.fromTo($("key"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.4);
    tl.fromTo($("key-cap"), { y: 0 }, { y: 12, duration: 0.09, ease: "power2.in" }, w("Enter") - 0.02);
    tl.fromTo($("key-cap"), { y: 12 }, { y: 0, duration: 0.22, ease: "power2.out", immediateRender: false }, w("Enter") + 0.14);
    // it fails: not a directory
    const f = w("fails") - 0.04;
    tl.fromTo($("l2"), { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, f);
    k.draw([$("x")], f + 0.1, 0.35, 0.1);
    tl.fromTo($("run"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, f + 0.35);
    k.strike([$("u2-0")], w("not") - 0.05, 0.5);
    off([$("key")], w("directory") - 0.1);
    tl.fromTo($("dir"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, w("directory") + 0.25);
    // a folder nobody mentioned
    k.draw(Array.from(K("folder").querySelectorAll("path")), w("nobody") - 0.05, 1.0, 0.2);
    k.pop($("qm"), w("folder") - 0.05, { from: 0.5, dur: 0.45 });
    // what did your shell see?
    const at = (i) => X0 + ADV * i, mx = (g) => R - (g - X0) * M;
    const a = at(26), b = at(5.5), g = w("what") - 0.15;
    tl.fromTo($("g"), { opacity: 0, x: a, y: 190, scale: 0.9 }, { opacity: 1, x: a, y: 0, scale: 1, duration: 0.5, ease: "power3.out" }, g);
    tl.fromTo($("tx"), { x: mx(a) }, { x: mx(a), duration: 0.01 }, g);
    tl.fromTo($("g"), { x: a }, { x: b, duration: 0.75, ease: "power2.inOut", immediateRender: false }, w("shell") - 0.22);
    tl.fromTo($("tx"), { x: mx(a) }, { x: mx(b), duration: 0.75, ease: "power2.inOut", immediateRender: false }, w("shell") - 0.22);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.15, vol: 0.2 },
      { name: "keys", at: ctx.seg.start + 0.85, vol: 0.16 },
      { name: "pencil", at: ctx.word("dated") - 0.1, vol: 0.14 },
      { name: "lock", at: ctx.word("Enter") + 0.04, vol: 0.34 },
      { name: "seal", at: ctx.word("fails"), vol: 0.24 },
      { name: "pencil", at: ctx.word("nobody"), vol: 0.13 },
    ];
  },
};
