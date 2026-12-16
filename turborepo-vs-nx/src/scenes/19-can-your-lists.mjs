import { kit } from "./_motion.mjs";
import { IDS, REACHED, mem, note, parts, stageCss, tag, town } from "./_stage.mjs";
const p = "s19";
// The half of the project that is Java here: the six houses on the right of the hill.
const JAVA = ["colors", "dates", "button", "calendar", "receipt", "delivery"];
// Every part's list, larger than life, pinned on its door.
const big = (id) => {
  const { door: [x, y, w, h] } = parts(id), cx = Math.round(x + w / 2), cy = Math.round(y + h * 0.5);
  return `<g class="bigl" id="${p}-L-${id}"><path class="pap" stroke-width="1.7" d="M${cx - 14},${cy - 19}h28v36h-28Z"/><path class="ln" stroke-width="2" d="M${cx - 9},${cy - 12}h18M${cx - 9},${cy - 5}h14M${cx - 9},${cy + 2}h18"/><path class="ln l4" id="${p}-l4-${id}" stroke-width="2" d="M${cx - 9},${cy + 9}h15"/><circle cx="${cx}" cy="${cy - 18}" r="2.4" stroke="none" style="fill: var(--ink)"/></g>`;
};
// One square is one npm package: 34 in a row. Filled: the tool. Outlined: what its plugin adds.
const squares = (n, all = n) => `<svg class="sq" viewBox="0 0 340 80">${Array.from({ length: all }, (_, i) => `<rect class="${i < n ? "on" : "more"}" x="${(i % 34) * 10}" y="${Math.floor(i / 34) * 10}" width="7.4" height="7.4"/>`).join("")}</svg>`;
// Both tools get the same card, the one of frame 05: the same size, type and rows.
const card = (id, x, name, when, n, count, sq, plus, end) => `<div class="tw" id="${p}-${id}" style="left:${x}px;height:434px"><div class="ring" id="${p}-${id}r"></div><div class="nm2">${name}</div><div class="hr" style="top:88px"></div>
<div class="if" id="${p}-${id}i" style="top:102px">${when}</div><div class="hr" style="top:178px"></div>
<div id="${p}-${id}n"><div class="cnt" style="top:190px">${count}</div>${sq}<div class="plus" style="top:340px">${plus}</div></div>
<div class="hr" style="top:368px"></div><div class="end" style="top:381px">${end}</div></div>`;
export default {
  id: "19",
  css: `${stageCss("#s19")}
#s19 .if { position: absolute; left: 25px; font: italic var(--serif-w) 26px/1.2 var(--serif); color: var(--ink); white-space: nowrap; }
#s19 .cnt { position: absolute; left: 24px; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s19 .sq { position: absolute; left: 24px; top: 248px; width: 340px; height: 80px; overflow: visible; } #s19 .sq .on { fill: var(--ink); } #s19 .sq .more { fill: none; stroke: var(--ink2); stroke-width: 1; }
#s19 .plus { position: absolute; left: 24px; font: 500 16px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s19 .end { position: absolute; left: 25px; font: italic var(--serif-w) 31px/1.15 var(--serif); color: var(--ink); white-space: nowrap; }
#s19 .ring { position: absolute; inset: -7px; border: 4px solid var(--link); border-radius: 15px; }
#s19 .ln { stroke: var(--ink2); }
#s19 .key { position: absolute; left: 120px; padding: 0 11px; height: 34px; border: 1.6px solid var(--ink); font: 500 23px/32px "JetBrains Mono", monospace; background: var(--surface); color: var(--ink); white-space: nowrap; } #s19 .key.java { background: var(--ink); color: var(--surface); }`,
  html(ctx) {
    return `${ctx.fig(15, "EXAMPLE: YOUR PROJECT")}<div class="ttl">Can your lists tell it all?</div>
${town(ctx, p, { smoke: REACHED, lit: REACHED, copies: true, pick: JAVA, flag: 21, over: IDS.map(big).join("") })}${tag(p, 121)}${mem(p, 6)}
<div class="key" id="s19-k1" style="top:282px">JavaScript</div><div class="key java" id="s19-k2" style="top:328px">Java</div>
${note(p, "n1", "NPM PACKAGES EACH TOOL INSTALLS,<br>COUNTED ON 16 DEC 2026")}${note(p, "n2", "JAVA IN TURBOREPO: ONLY WITH<br>A LIST WRITTEN BY HAND")}
${card("t", 1010, "Turborepo", "if your lists tell<br>the whole story", 2, "2 packages", squares(2), "", `<span id="s19-e1">small, </span><span id="s19-e2">quick, </span><span id="s19-e3">enough</span>`)}
${card("x", 1422, "Nx", `<span id="s19-w1">if nobody can keep them true,</span><br><span id="s19-w2">or half of it is Java</span>`, 91, "91 packages", squares(91, 270), "270 with its JavaScript plugin", `<span id="s19-e4">more to learn</span>`)}`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    const SIX = ["tax", "price", "product", "cart", "receipt", "shop"], ALL = ["tax", "money", "colors", "dates", "price", "button", "calendar", "product", "cart", "receipt", "delivery", "shop"];
    const JAVA = ["colors", "dates", "button", "calendar", "receipt", "delivery"];
    // morning: the work of the night is done
    SIX.forEach((id) => X.dark(id, S + 1.3, 0.7));
    X.smoke(SIX.map((id) => [id, S - 5, S + 0.9]));
    k.rise([X.id("t"), X.id("x")], S + 0.15, { y: 26, dur: 0.7 });
    const ring = (id, a, b) => { tl.fromTo(X.id(id), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, a); tl.fromTo(X.id(id), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, b); };
    // your lists tell the whole story
    const L = (id) => X.id("L-" + id);
    tl.fromTo(ALL.map(L), { scale: 0.5, opacity: 0, transformOrigin: "50% 12%" }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(2)", stagger: { amount: 0.5 } }, S + 0.5);
    const a = w("lists") - 0.1;
    k.rise(X.id("ti"), a - 0.1, { y: 12, dur: 0.5 }); ring("tr", a, w("nobody") - 0.35);
    tl.fromTo(ALL.map(L), { scale: 1 }, { scale: 1.32, duration: 0.2, ease: "power2.out", stagger: { amount: 0.55 }, immediateRender: false }, a);
    tl.fromTo(ALL.map(L), { scale: 1.32 }, { scale: 1, duration: 0.45, ease: "power2.inOut", stagger: { amount: 0.55 }, immediateRender: false }, a + 0.2);
    // how much each one brings, at the same moment
    const s = w("small") - 0.15;
    k.rise([X.id("tn"), X.id("xn")], s, { y: 14, dur: 0.5 }); X.note("n1", s, w("can't") - 0.45);
    k.fade(X.id("e1"), s, 0.25); k.fade(X.id("e2"), w("quick") - 0.1, 0.25); k.fade(X.id("e3"), w("enough") - 0.1, 0.25);
    // nobody can keep them true: lines go missing
    const n = w("nobody") - 0.1;
    k.rise(X.id("w1"), n, { y: 12, dur: 0.5 }); ring("xr", n, w("need", 1) + 0.6);
    ["price", "button", "cart", "delivery", "dates", "product"].forEach((id, i) => {
      tl.fromTo(L(id), { rotation: 0 }, { rotation: i % 2 ? -13 : 12, duration: 0.5, ease: "back.out(2.4)" }, n + 0.35 + i * 0.12);
      tl.fromTo(X.id("l4-" + id), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none" }, n + 0.45 + i * 0.12);
    });
    // half of it is Java: there is no such list
    const j = w("half") - 0.1;
    k.rise(X.id("w2"), j, { y: 12, dur: 0.5 });
    JAVA.forEach((id, i) => X.pick(id, j + 0.15 + i * 0.1)); k.rise([X.id("k1"), X.id("k2")], j, { y: 12, dur: 0.5 });
    const r = w("Java") - 0.05;
    tl.fromTo(JAVA.map(L), { y: 0 }, { y: 13, duration: 0.5, ease: "power2.in", stagger: { amount: 0.35 } }, r);
    tl.fromTo(JAVA.map(L), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", stagger: { amount: 0.35 }, immediateRender: false }, r + 0.2);
    X.note("n2", w("can't") - 0.05);
    k.fade(X.id("e4"), w("But") - 0.05, 0.3);
  }),
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("lists"), vol: 0.4 }, { name: "tick", at: ctx.word("half"), vol: 0.45 }];
  },
};
