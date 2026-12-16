// 09 · Name a piece by what goes in. A shelf of finished pieces, filled by four machines, with one
// place empty: PDFium's. Then it makes room for one jar up close. Its label is written from what goes in, the command, the compiler and
// every file it reads, and the name is there while the jar is still empty (a toy browser's file,
// built on this Mac: lab/out.txt).

import { look } from "./_look.mjs";
import { BIG, MAKERS, MINE, SH, SHIFT, SPARE, TAG, maker, place } from "../../assets/plates/src/shelf-geo.mjs";

const [mx, my] = place(MINE);
// every jar sets out from the screen of the machine that made it, and the four take turns
const jars = Array.from({ length: SH.cols * SH.rows }, (_, n) => n).filter((n) => n !== SPARE && n !== MINE);
const from = jars.map((n) => { const [x, y] = place(n), m = MAKERS[maker(n)]; return [m.cx - SHIFT - x - SH.w / 2, m.cy - y - SH.h / 2].map(Math.round).join(","); });
const turn = jars.map((n, i) => [jars.slice(0, i).filter((o) => maker(o) === maker(n)).length * 4 + [0, 2, 3, 1].indexOf(maker(n)), i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);

export default {
  id: "09",
  css: `${look("#s09")}
#s09 .plate-svg .K-hole { color: var(--link); }
#s09 .hole-l { position: absolute; left: ${mx - 20}px; top: ${my + 55}px; width: 114px; text-align: center; font: var(--display-w) 23px/1 var(--display); color: var(--link); }
#s09 .r { position: absolute; left: ${TAG.x + 92}px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--muted); white-space: nowrap; }
#s09 .v { position: absolute; left: ${TAG.x + 92}px; font: 400 18px/25px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s09 .name { position: absolute; left: ${TAG.x + 166}px; top: 669px; font: 600 36px/38px "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
#s09 .nl { left: ${TAG.x + 26}px; top: 679px; color: var(--ink2); font-weight: 600; }
#s09 .ex { left: ${BIG.x + 154}px; width: ${BIG.w - 308}px; text-align: center; top: 786px; font-size: 17px; letter-spacing: 1.2px; line-height: 25px; }
`,
  html(ctx) {
    return `<div class="pl" id="s09-makers">${ctx.plate("makers")}</div>
<div class="pl" id="s09-shelf" data-x="${SHIFT}" data-from="${from.join(";")}" data-turn="${turn.join(",")}">${ctx.plate("shelf")}<div class="hole-l" id="s09-hl">PDFium</div></div>
<div class="pl" id="s09-jar">${ctx.plate("bigjar")}</div>
<div class="r" id="s09-r0" style="top:394px">THE COMMAND</div><div class="v" id="s09-v0" style="top:416px">clang++ -std=c++20 -O2 -I.
-DCOMPILER_REVISION="one" -c pages/pages_1.cc</div>
<div class="r" id="s09-r1" style="top:494px">THE COMPILER</div><div class="v" id="s09-v1" style="top:518px">Apple clang 17.0.0</div>
<div class="r" id="s09-r2" style="top:574px">EVERY FILE IT READS</div><div class="v" id="s09-v2" style="top:598px">3 of ours, 869 that came with the compiler</div>
<div class="r nl" id="s09-nl">ITS NAME</div><div class="name" id="s09-name">fea5f3f92973f2f2b5...</div>
<div class="sm ex" id="s09-ex">ONE FILE OF A TOY BROWSER,<br>COMPILED ON THIS MAC</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), g = (key) => $(".K-" + key);
    const show = (key, at, dur) => tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: dur ?? 0.2, ease: "none" }, at);
    const sh = $("#s09-shelf"), X = +sh.dataset.x;
    tl.fromTo(sh, { x: X }, { x: X, duration: 0.1 }, S);
    // the shelf, with the one place that is new, and a machine at every corner
    $$("#s09-makers .K").forEach((m, i) => {
      tl.fromTo(m, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, S + 0.1 + i * 0.12);
      k.draw(m, S + 0.1 + i * 0.12, 0.5, 0.5);
    });
    show("frame", S, 0.15);
    k.draw(g("frame"), S + 0.02, 0.6, 0.5);
    show("hole", S + 0.35);
    k.draw(g("hole"), S + 0.35, 0.6, 0.2);
    k.rise($("#s09-hl"), w("PDFium") - 0.15, { y: 8, dur: 0.4 });
    tl.fromTo(g("mine"), { opacity: 0 }, { opacity: 0, duration: 0.1 }, S);
    // everything else is there already
    const j = $$(".K-jars .j"), a = w("Nearly") - 0.2, b = w("machine") - 0.45, off = sh.dataset.from.split(";").map((p) => p.split(",").map(Number));
    sh.dataset.turn.split(",").map(Number).forEach((n, i, all) => {
      const at = a + ((b - a) * i) / (all.length - 1);
      tl.fromTo(j[n], { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at);
      tl.fromTo(j[n], { x: off[n][0], y: off[n][1], scale: 0.35, transformOrigin: "50% 50%" }, { x: 0, y: 0, scale: 1, duration: 0.6, ease: "power3.out" }, at);
    });
    // it makes room for one jar up close, empty, its label empty too
    const go = w("So") - 0.4, e = go + 0.62;
    tl.fromTo($("#s09-makers"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, go - 0.05);
    tl.fromTo(sh, { x: X }, { x: 0, duration: 0.9, ease: "power3.inOut", immediateRender: false }, go);
    show("glass", e, 0.25);
    k.draw(g("glass"), e, 0.8, 0.5);
    tl.fromTo(g("fill"), { opacity: 0 }, { opacity: 0, duration: 0.1 }, S);
    show("tag", w("finished") - 0.25);
    k.draw(g("tag"), w("finished") - 0.25, 0.6, 0.4);
    show("slot", w("name") - 0.1);
    k.rise($("#s09-nl"), w("name") - 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s09-ex"), w("made"), { y: 8, dur: 0.5 });
    // what goes in
    [["iCommand", "0", w("command") - 0.25], ["iCompiler", "1", w("compiler") - 0.25], ["iFiles", "2", w("every") - 0.4]].forEach(([key, n, at]) => {
      show(key, at);
      k.draw(g(key), at, 0.35, 0.2);
      k.rise($("#s09-r" + n), at, { y: 8, dur: 0.35 });
      tl.fromTo($("#s09-v" + n), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.55, ease: "power2.inOut" }, at + 0.15);
    });
    // and the name
    const n = w("file") - 0.1;
    tl.fromTo(g("slot"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, n);
    k.pop($("#s09-name"), n, { from: 1.25, dur: 0.35, ease: "power3.out" });
  },
  sfx(ctx) {
    return [{ name: "whoosh", at: ctx.word("So") - 0.3, vol: 0.14 }, { name: "tick", at: ctx.word("command"), vol: 0.14 }, { name: "tick", at: ctx.word("compiler"), vol: 0.14 }, { name: "tick", at: ctx.word("every") - 0.2, vol: 0.14 }, { name: "seal", at: ctx.word("file") + 0.02, vol: 0.24 }];
  },
};
