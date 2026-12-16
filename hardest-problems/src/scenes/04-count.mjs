// 04 · Count the ifs. Four real results, each on its proof and on an if (FIG. 3, the slab of
// frame 03 again). The ifs are counted. Then what "moves" means, on Hooley's slab: if the guess
// is proved the dashed column turns to stone; if it is disproved the slab loses its support.
import { slab, slabCss } from "./_slab.mjs";
import { typeCss } from "./_type.mjs";

const X = [120, 552, 984, 1416], Y = 298;
const PAPERS = [
  { who: "HOOLEY, 1967", title: "Primes like seven<br>never run out", size: 38, cond: "if the Riemann hypothesis holds" },
  { who: "POONEN, 2002", title: "Squarefree values of multivariable polynomials", cond: "if abc holds" },
  { who: "T. AND V. DOKCHITSER, 2008", title: "Elliptic curves with all quadratic twists of positive rank", cond: "if Birch and Swinnerton-Dyer holds" },
  { who: "ATSERIAS AND MÜLLER, 2019", title: "Automating Resolution is NP-Hard", size: 31, cond: "unless P = NP" },
];
export default {
  id: "04",
  css: `${typeCss("#s04")}${slabCss("#s04")}
#s04 .n { position: absolute; width: 34px; height: 34px; border: 7px solid var(--ink); border-radius: 50%; background: var(--bg); }
#s04 .how { left: 0; right: 0; top: 790px; text-align: center; font-size: 58px; }
#s04 .cap2 { left: 0; width: 620px; text-align: center; top: 224px; font-size: 52px; }
#s04 .out { position: absolute; width: 620px; text-align: center; top: 842px; font: italic var(--serif-w) 34px/1.2 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(3, "FOUR RESULTS, FOUR IFS")}
<div id="s04-row">${PAPERS.map((p, i) => slab(`s04-p${i}`, { ...p, x: X[i], y: Y })).join("")}
${X.map((x, i) => `<div class="n" id="s04-n${i}" style="left:${x + 292}px;top:${Y + 290}px"></div>`).join("")}<div class="dis how" id="s04-how">one if, one dot</div></div>
<div id="s04-two">
<div class="dis cap2" id="s04-c0" style="left:230px">If the guess is proved</div>
<div class="dis cap2" id="s04-c1" style="left:1070px">If it is disproved</div>
${slab("s04-yes", { ...PAPERS[0], cond: "", x: 290, y: 322, z: 1.28, solid: true, wide: true })}
${slab("s04-no", { ...PAPERS[0], cond: "", x: 1130, y: 322, z: 1.28, wide: true })}
<div class="out" id="s04-o0" style="left:230px">it stands, with no if</div>
<div class="out" id="s04-o1" style="left:1070px">it loses its support</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const pop = (els, at, dur = 0.35) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // Hooley's slab shrinks from where frame 03 left it
    tl.fromTo($("#s04-p0"), { x: 174, y: -49, scale: 1.846 }, { x: 0, y: 0, scale: 1, duration: 0.75, ease: "power3.inOut" }, S);
    k.draw($$("#s04-p0 svg path"), S, 0.04, 0);
    pop($$("#s04-p0 .iff, #s04-p0 .tx"), S, 0.04);
    // three more: "all the time"
    [S + 0.35, S + 0.95, w("do") - 0.15].forEach((at, i) => {
      const p = `#s04-p${i + 1}`;
      k.draw($$(`${p} .gd path, ${p} .cl path`), at, 0.5, 0.3);
      tl.fromTo($(`${p} .top`), { y: -34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "bounce.out" }, at + 0.2);
      k.draw($$(`${p} .top path`), at, 0.35, 0.1);
    });
    // the if goes in on "guess", its words on "write the if down"
    k.draw($$("#s04-p1 .cr path, #s04-p2 .cr path, #s04-p3 .cr path"), w("build"), 0.6, 0.5);
    k.pop($$("#s04-p1 .iff, #s04-p2 .iff, #s04-p3 .iff"), w("guess,") - 0.1, { from: 0.5, dur: 0.4, stagger: 0.12 });
    $$("#s04-row .cond").forEach((c, i) => tl.fromTo(c, { opacity: 0, clipPath: "inset(0 100% 0 0)" }, { opacity: 1, clipPath: "inset(0 0% 0 0)", duration: 0.45, ease: "power1.inOut" }, w("write") + i * 0.22));
    // count them
    k.pop($$("#s04-row .n"), w("count") - 0.05, { from: 0.4, dur: 0.4, stagger: 0.16 });
    k.rise($("#s04-how"), w("down."), { y: 14, dur: 0.4 });
    // what moves
    const c = w("Each") + 0.05;
    tl.fromTo($("#s04-row"), { opacity: 1, y: 0 }, { opacity: 0, y: -20, duration: 0.35, ease: "power1.in" }, c - 0.1);
    k.draw($$("#s04-two .gd path, #s04-two .cl path, #s04-two .top path, #s04-two .cr path"), c + 0.1, 0.45, 0.25);
    pop($$("#s04-two .tx, #s04-two .iff"), c + 0.3, 0.3);
    k.rise($$("#s04-c0, #s04-c1"), w("result") - 0.1, { y: 14, dur: 0.4, stagger: 0.18 });
    const m = w("moves");
    tl.fromTo($$("#s04-yes .cr, #s04-yes .iff"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, m);
    k.draw($$("#s04-yes .cs path"), m, 0.5, 0.2);
    pop([$("#s04-o0")], m + 0.35);
    const f = w("problem");
    tl.fromTo($$("#s04-no .cr, #s04-no .iff"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, f);
    tl.fromTo($("#s04-no .top"), { rotation: 0 }, { rotation: 43, duration: 0.85, ease: "bounce.out", immediateRender: false }, f + 0.1);
    tl.fromTo($("#s04-no .top"), { x: 0 }, { x: 39, duration: 0.31, ease: "power1.in", immediateRender: false }, f + 0.1); // it slips, and comes to rest on the edge of its column
    pop([$("#s04-o1")], w("falls.") - 0.05);
  },
  sfx(ctx) {
    const c = ctx.word("count") - 0.05;
    return [{ name: "pencil", at: ctx.seg.start + 0.4, vol: 0.12 }, ...[0, 1, 2, 3].map((i) => ({ name: "tick", at: c + i * 0.16, vol: 0.14 })), { name: "seal", at: ctx.word("moves") + 0.1, vol: 0.14 }];
  },
};
