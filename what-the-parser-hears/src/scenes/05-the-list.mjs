// 05 · The list that NO is on. The same word lands beside the parser's list, 22 ways to say yes and no.
// NO is one of them, and a program's word for no is false: the note is written, and the board turns.

import { stage, stageCss, staged, pencil, line, BLANK, ringPath } from "./_stage.mjs";
import { bookCss, entries, entryAt, tag, tagCss, BOOK } from "./_desk.mjs";

export default {
  id: "05",
  css: `${stageCss("#s05")}${bookCss("#s05")}${tagCss("#s05")}
#s05 .wait path { stroke: var(--con); stroke-width: 2; }
#s05 .ch { position: absolute; white-space: nowrap; }
#s05 .c1 { left: 1180px; top: 746px; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--ink); }
#s05 .c2 { left: 1568px; top: 724px; font: 700 70px/1 "JetBrains Mono", monospace; letter-spacing: -2px; color: var(--link); }
#s05 .cl { left: 1570px; top: 806px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); }`,
  html(ctx) {
    const no = entryAt(1, 1, 2);
    return `${ctx.fig(2, "THE PARSER'S LIST, FIRST EDITION")}
${stage(ctx, "s05", { states: ["yaml"], pages: [[["DK", "?|false", "SE"], "12345678901234567", "cafe opens 7"]], board: [line("DK", "ON TIME"), BLANK, BLANK, BLANK] })}
<div class="yr" id="s05-yr" style="left:${BOOK.x}px">2005</div><div class="small" id="s05-py" style="left:${BOOK.x + 160}px;top:614px">PYTHON'S LIST LEAVES OUT y AND n</div>
<div class="pw" id="s05-bk">${ctx.plate("codebook")}</div>${entries("s05")}
<svg class="ov"><path id="s05-ring" pathLength="100" d="${ringPath(no, 8, 2)}"/><g class="wait"><path id="s05-e1" pathLength="100" d="M1180 806H1462"/><path id="s05-e2" pathLength="100" d="M1566 796H1790"/></g><path id="s05-a1" pathLength="100" d="M1114 768H1162M1150 757L1162 768L1150 779"/><path id="s05-a2" pathLength="100" d="M1480 768H1544M1532 757L1544 768L1532 779"/></svg>
<div class="ch c1" id="s05-c1">a way to say no</div><div class="ch c2" id="s05-c2">false</div><div class="ch cl" id="s05-cl">A PROGRAM'S NO</div>
${tag("s05-tag", true)}${pencil("s05")}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, $$, w } = G;
    G.fig();
    k.drawPlate(own("bk"), S + 0.02, 1.5);
    G.show("yr", S + 0.35, 0.4);
    G.draw([own("e1"), own("e2")], S + 0.4, 0.5, 0.2);
    // the word comes down beside the book: it is looked at letter by letter
    tl.fromTo(own("tag"), { x: 1550, y: 682 }, { x: 1034, y: 768, duration: 0.7, ease: "power3.inOut" }, S + 0.05);
    k.strike([own("tag-u0"), own("tag-u1")], w("spelling") - 0.1, 0.3, 0.28);
    // a list of ways to say yes and no
    const es = $$(".en").sort((p, q) => parseFloat(p.style.top) - parseFloat(q.style.top) || parseFloat(p.style.left) - parseFloat(q.style.left));
    tl.fromTo(es, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", stagger: 0.075 }, w("list") - 0.35);
    G.in("bh00", w("ways") - 0.2);
    G.in("bh01", w("ways") + 0.1);
    G.show("py", w("say") + 0.1, 0.4);
    // and NO is on it
    G.draw("ring", w("no", 1) - 0.08, 0.5);
    G.draw("a1", w("on") + 0.1, 0.3);
    G.in("c1", w("it", 2) - 0.05);
    // a program's word for no is false
    G.draw("a2", w("word") - 0.1, 0.35);
    G.in("cl", w("for") - 0.1);
    G.in("c2", w("false") - 0.06, { y: 20, dur: 0.4 });
    const f = w("false");
    G.fade("p0-c1", f - 0.1, 0, 1, 0.12);
    tl.fromTo(own("p0-c1b"), { opacity: 0 }, { opacity: 1, duration: 0.01, ease: "none" }, f + 0.02);
    G.write("c1b", f + 0.05, 0.3);
    G.flap(1, "FALSE ON TIME", f + 0.25, { hot: true });
    G.write("c2", f + 0.5, 0.16);
    G.flap(2, "SE    ON TIME", f + 0.55, { min: 3, span: 4 });
    G.write("a", f + 0.78, 0.32);
    G.write("f", f + 1.2, 0.22);
    G.flap(3, "CAFE  OPENS AT 7", f + 0.7, { min: 3, span: 4 });
    G.rest(f + 1.45, 0.25);
  }),
  sfx(ctx) {
    const f = ctx.word("false");
    return [
      { name: "keys", at: ctx.word("list"), vol: 0.14 },
      { name: "tick", at: ctx.word("no", 1), vol: 0.26 },
      { name: "pencil", at: f + 0.05, vol: 0.2 },
      { name: "keys", at: f + 0.4, vol: 0.2 },
      { name: "keys", at: f + 1.1, vol: 0.14 },
    ];
  },
};
