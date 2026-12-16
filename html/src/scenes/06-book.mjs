// 06 · So browser makers wrote a rule book. The book plate, open at its title: what it is for, who
// began it and who keeps it now. The right page is section 13.2 of the HTML Standard, what a browser
// does, with one entry for a right tag and one for a wrong one. The second is really there: an end
// tag called sarcasm, "Take a deep breath" (source, line 150746). The left page turns in 22.

import { BOOK, LEFT, RIGHT, bookCss } from "./_mount.mjs";

export default {
  id: "06",
  css: `
${bookCss("#s06")}
#s06 .html { font: var(--display-w) 196px/.86 var(--display); letter-spacing: -0.01em; }
#s06 .lang { font: italic var(--serif-w) 40px/1 var(--serif); color: var(--ink2); }
#s06 .who { font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s06 .names { font: var(--display-w) 40px/1 var(--display); }
#s06 .url { font: 500 24px/1 "JetBrains Mono", monospace; color: var(--link); }
#s06 .k { font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--link); }
#s06 .tag { font: 600 44px/1 "JetBrains Mono", monospace; letter-spacing: -.5px; }
#s06 .do { font: italic var(--serif-w) 35px/1 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    const L = LEFT.x, R = RIGHT.x, p = `pathLength="100"`;
    const lines = [466, 500, 474, 432].map((w, i) => `<path ${p} d="M${R} ${694 + i * 20}h${w - 16}"/>`).join("");
    return `${ctx.fig(ctx.seg.fig, "THE HTML STANDARD")}
<div class="pw" id="s06-pw">${ctx.plate("book")}</div>
<div class="pg html" id="s06-h" style="left:${L - 6}px;top:266px" data-layout-allow-overlap>HTML</div>
<div class="pg lang" id="s06-l" style="left:${L}px;top:440px" data-layout-allow-overlap>the language of web pages</div>
<div class="rl" id="s06-r" style="left:${L}px;top:506px;width:${LEFT.w - 10}px"></div>
<div class="pg who" id="s06-w1" style="left:${L}px;top:540px">BEGUN IN 2004 BY</div><div class="pg names" id="s06-n1" style="left:${L}px;top:566px">Apple, Mozilla, Opera</div>
<div class="pg who" id="s06-w2" style="left:${L}px;top:634px">KEPT TODAY BY</div><div class="pg names" id="s06-n2" style="left:${L}px;top:660px">Apple, Google, Mozilla, Microsoft</div>
<div class="pg url" id="s06-u" style="left:${L}px;top:728px">html.spec.whatwg.org</div>
<div class="pg sec" id="s06-s" style="left:${R}px;top:262px">SECTION 13.2</div><div class="pg ttl" id="s06-t" style="left:${R}px;top:296px">What a browser does</div>
<div class="rl" id="s06-r2" style="left:${R}px;top:376px;width:${RIGHT.w - 10}px"></div>
<div class="pg k" id="s06-k1" style="left:${R}px;top:406px">RIGHT</div><div class="pg tag" id="s06-g1" style="left:${R}px;top:436px">&lt;p&gt;</div><div class="pg do" id="s06-d1" style="left:${R + 122}px;top:440px">start a paragraph</div>
<div class="pg k" id="s06-k2" style="left:${R}px;top:526px">WRONG</div><div class="pg tag" id="s06-g2" style="left:${R}px;top:556px">&lt;/sarcasm&gt;</div><div class="pg do" id="s06-d2" style="left:${R}px;top:616px">“Take a deep breath”, then carry on</div>
<svg class="wr" viewBox="0 0 1920 1080">${lines}</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.drawPlate($("#s06-pw"), S - 0.25, T, { mainSpread: 0.1, detSpread: 0.12, acc: w("book") - 0.1 });
    tl.fromTo($("#s06-pw .L-acc"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, w("book") - 0.1);
    // who wrote it
    const m = w("make") - 0.1;
    k.rise([$("#s06-w1"), $("#s06-n1")], m, { y: 12, dur: 0.5, stagger: 0.1 });
    k.rise([$("#s06-w2"), $("#s06-n2")], m + 0.45, { y: 12, dur: 0.5, stagger: 0.1 });
    // for what
    k.rise($("#s06-h"), w("HTML") - 0.12, { y: 34, dur: 0.6 });
    k.rise($("#s06-l"), w("language") - 0.15, { y: 14, dur: 0.5 });
    k.strike($("#s06-r"), w("web"), 0.6);
    k.rise($("#s06-u"), w("pages") + 0.1, { y: 10, dur: 0.45 });
    // what it says
    const t = w("says") - 0.15;
    k.rise([$("#s06-s"), $("#s06-t")], t, { y: 16, dur: 0.5, stagger: 0.1 });
    k.strike($("#s06-r2"), t + 0.25, 0.6);
    k.draw(Array.from(el.querySelectorAll(".wr path")), w("any") - 0.2, 0.5, 0.5);
    k.rise([$("#s06-k1"), $("#s06-g1"), $("#s06-d1")], w("right") - 0.2, { y: 12, dur: 0.4, stagger: 0.06 });
    k.rise([$("#s06-k2"), $("#s06-g2"), $("#s06-d2")], w("wrong") - 0.25, { y: 12, dur: 0.4, stagger: 0.06 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("says") - 0.15, vol: 0.16 },
      { name: "tick", at: ctx.word("right"), vol: 0.14 },
      { name: "tick", at: ctx.word("wrong"), vol: 0.18 },
    ];
  },
};
