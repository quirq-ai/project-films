// 06 · The old list never went away. The second edition opens beside the first: 22 spellings are cut to
// six, and where NO stood there is an empty place. The parser hears Norway. The first book stays open.

import { stage, stageCss, staged, pencil, line, DAY, ringPath } from "./_stage.mjs";
import { bookCss, entries, entryAt, BOOK, EDITION } from "./_desk.mjs";

const X2 = BOOK.x + EDITION;

export default {
  id: "06",
  css: `${stageCss("#s06")}${bookCss("#s06")}
#s06 .sp { position: absolute; top: 598px; font: 600 20px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s06 .ov .slot { stroke-width: 2.6; }
#s06 .ov .book { stroke-width: 5; }`,
  html(ctx) {
    const a = entryAt(1, 1, 2), b = entryAt(1, 1, 2, 1), digits = "12345678901234567", cafe = "cafe opens 7", dash = [];
    const [l, t, r, d] = [b.x - 8, b.y - 1, b.x + b.w + 8, b.y + b.h + 1];
    for (let x = l + 3; x < r - 4; x += 11) dash.push(`M${x} ${t}h6`, `M${x} ${d}h6`);
    for (let y = t + 4; y < d - 4; y += 11) dash.push(`M${l} ${y}v6`, `M${r} ${y}v6`);
    return `${ctx.fig(3, "THE SAME LIST, TWO EDITIONS")}
${stage(ctx, "s06", { states: ["yaml"], pages: [[["DK", "false", "SE"], digits, cafe], [["DK", "NO", "SE"], digits, cafe]], board: DAY("FALSE"), hot: [1] })}
<div class="yr" style="left:${BOOK.x}px">2005</div><div class="sp" id="s06-n1" style="left:246px">22 SPELLINGS</div><div class="small" id="s06-still" style="left:246px;top:626px">STILL THE DEFAULT IN PYYAML 6.0.5, 15 DEC 2026</div>
<div class="yr" id="s06-y2" style="left:${X2}px">2009</div><div class="sp" id="s06-n2" style="left:${X2 + 136}px">6 SPELLINGS</div>
<div class="pw">${ctx.plate("codebook")}</div>${entries("s06")}
<div class="pw" id="s06-bk2" style="left:${EDITION}px">${ctx.plate("codebook")}</div>${entries("s06", 1)}
<svg class="ov"><path d="${ringPath(a, 8, 2)}" style="stroke-dasharray:none"/><path id="s06-u" pathLength="100" d="M110 655H228"/>
<path class="slot" id="s06-slot" pathLength="100" d="${dash.join("")}"/>
<path class="book" id="s06-ring" pathLength="100" d="${ringPath({ x: BOOK.x, y: BOOK.top + 4, w: BOOK.w, h: BOOK.b - BOOK.top - 4 }, 7, 7, 14)}"/></svg>${pencil("s06")}`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, $$, w } = G;
    G.fig();
    G.in("n1", S + 0.15);
    // that list is from 2005
    G.draw("u", w("2005") - 0.05, 0.4);
    // four years later
    k.drawPlate(own("bk2"), w("Four") - 0.35, 1.2);
    G.in("y2", w("later") - 0.15);
    const all = $$(".en").filter((e) => e.id.startsWith("s06-2")), kept = all.filter((e) => e.classList.contains("kept")), cut = all.filter((e) => !e.classList.contains("kept"));
    tl.fromTo(all, { opacity: 0 }, { opacity: 0.45, duration: 0.3, ease: "none", stagger: 0.012 }, w("later") + 0.1);
    G.in("bh10", w("later") + 0.1);
    G.in("bh11", w("later") + 0.2);
    // it was cut to true and false
    tl.fromTo(cut, { opacity: 0.45, x: 0 }, { opacity: 0, x: 16, duration: 0.28, ease: "power1.in", stagger: 0.022, immediateRender: false }, w("cut") - 0.02);
    const side = (s) => kept.filter((e) => e.id.startsWith("s06-2" + s));
    tl.fromTo(side("yes"), { opacity: 0.45 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.06, immediateRender: false }, w("true") - 0.06);
    tl.fromTo(side("no"), { opacity: 0.45 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.06, immediateRender: false }, w("false") - 0.06);
    G.in("n2", w("false") + 0.1);
    // and NO became an ordinary word
    G.draw("slot", w("NO") - 0.05, 0.4);
    G.turnPage(w("became"), 0.4);
    G.write("c1", w("ordinary") + 0.05, 0.3);
    G.rest(w("ordinary") + 0.5);
    G.flap(1, "NO    ON TIME", w("ordinary") + 0.3, { hot: false });
    // but the old list never went away
    G.in("still", w("But") - 0.35, { dur: 0.35 });
    G.draw("ring", w("never") - 0.08, 0.8);
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("Four") - 0.3, vol: 0.26 },
      { name: "keys", at: ctx.word("cut"), vol: 0.16 },
      { name: "page", at: ctx.word("became") + 0.05, vol: 0.2 },
      { name: "keys", at: ctx.word("ordinary") + 0.3, vol: 0.18 },
      { name: "tick", at: ctx.word("never"), vol: 0.26 },
    ];
  },
};
