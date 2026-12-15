// 04 · A name made from the contents. The name plate at 1:1 (FIG. 1): the README goes into the
// press on "turns", its forty digits print one by one on "forty-digit", the first two light up as
// its drawer on "stores". Below, the same name worked out twice in the lab (lab/out.txt, step 1):
// by Git, and by a plain SHA-1 tool given the same bytes.

const M = { x: 160, y: 108, w: 1600, h: 1000 };
const NAME = "ce013625030ba8dba906f756967f9e9ca394464a";

export default {
  id: "04",
  css: `
#s04 .pw { position: absolute; left: ${M.x}px; top: ${M.y}px; width: ${M.w}px; height: ${M.h}px; }
#s04 .plate-svg .K { color: var(--ink); }
#s04 .plate-svg .K text { fill: var(--ink); }
#s04 .plate-svg .K-drawer { color: var(--link); }
#s04 .plate-svg .K-drawer text { fill: var(--link); }
#s04 .plate-svg .K-rest { color: var(--ink2); }
#s04 .plate-svg .K-rest text { fill: var(--ink2); }
#s04 .proof { position: absolute; top: 730px; width: 786px; height: 138px; background: var(--surface); border: 2px solid var(--ink); border-radius: 12px; box-shadow: 0 30px 60px -30px rgba(28,27,24,.35); font: 400 23px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s04 .p1 { left: 120px; } #s04 .p2 { left: 1014px; }
#s04 .proof .c { position: absolute; left: 26px; top: 24px; white-space: pre; }
#s04 .proof .c i { font-style: normal; color: var(--link); }
#s04 .proof .o { position: absolute; left: 26px; top: 62px; white-space: pre; }
#s04 .proof .l { position: absolute; left: 26px; top: 102px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s04 .eq { position: absolute; left: 920px; top: 752px; width: 80px; text-align: center; font: var(--display-w) 96px/1 var(--display); color: var(--link); }
#s04 .n40 { position: absolute; left: 1380px; top: 226px; width: 420px; }
#s04 .n40 .b { font: var(--display-w) 170px/1.06 var(--display); margin-top: -14px; color: var(--ink); }
#s04 .n40 .u { position: absolute; left: 158px; top: 106px; font: 400 20px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s04 .n40 .t { margin-top: 2px; font: italic var(--serif-w) 31px/1.25 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(1, "LOCAL RUN · ONE FILE, STORED")}
<div class="pw" id="s04-pw">${ctx.plate("name")}</div>
<div class="n40" id="s04-n"><div class="b" id="s04-nb">40</div><div class="u">DIGITS</div><div class="t" data-layout-allow-overlap>whatever the size<br>of the file</div></div>
<div class="proof p1" id="s04-p1"><div class="c"><i>$</i> git hash-object README</div><div class="o">${NAME}</div><div class="l">ASKING GIT</div></div>
<div class="eq" id="s04-eq">=</div>
<div class="proof p2" id="s04-p2"><div class="c"><i>$</i> printf 'blob 6\\0hello\\n' | shasum</div><div class="o">${NAME}  -</div><div class="l">WITHOUT GIT, FROM THE SAME BYTES</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.drawPlate(svg, S, T, { lbl: 0.9, mainSpread: 0.2, detSpread: 0.22 });
    tl.fromTo($("#s04-pw"), { y: 10 }, { y: 0, duration: 1.2, ease: "expo.out" }, S);
    const g = (key) => svg.querySelector(".K-" + key);
    const strokes = (key) => Array.from(g(key).querySelectorAll("path,rect,circle,line"));
    const texts = (key) => Array.from(g(key).querySelectorAll("text"));
    tl.fromTo(texts("hello"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, w("hello") - 0.1);
    // the digits print
    const p0 = w("turns") + 0.35, p1 = w("name") + 0.1;
    tl.fromTo(texts("digits"), { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", stagger: (p1 - p0) / 40 }, p0);
    k.rise($("#s04-n"), w("forty-digit") - 0.1, { y: 16, dur: 0.6 });
    // the drawer, then the place in it
    k.draw(strokes("drawer"), w("stores") - 0.1, 0.5, 0.2);
    tl.fromTo(texts("drawer"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("stores") + 0.1);
    k.draw(strokes("rest"), w("under") - 0.1, 0.6, 0);
    tl.fromTo(texts("rest"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("under") + 0.15);
    k.counter(w("stores"), "OBJECTS", 1, 0.4);
    // the same name, twice
    k.rise($("#s04-p1"), w("Same") - 0.15, { y: 22, dur: 0.55 });
    k.rise($("#s04-p2"), w("same", 1) - 0.1, { y: 22, dur: 0.55 });
    k.pop($("#s04-eq"), w("every") - 0.1, { from: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("turns") + 0.35, vol: 0.2 },
      { name: "keys", at: ctx.word("forty-digit"), vol: 0.2 },
      { name: "seal", at: ctx.word("stores"), vol: 0.22 },
      { name: "tick", at: ctx.word("every"), vol: 0.18 },
    ];
  },
};
