// 09 · Bridges gather ifs. The whole map, then the camera crosses three bridges (FIG. 7), and at
// each end stands the thing the voice names: a torus and its equation; that curve and the
// triangle of area 7 it counts; the sevenths and the one ring of digits they share.
import { mapCss, mapHtml, view, withMap } from "./_map.mjs";
import { typeCss } from "./_type.mjs";

export default {
  id: "09",
  css: `${mapCss("#s09")}${typeCss("#s09")}
#s09 .plate-banks .K { color: var(--ink); }
#s09 .plate-banks .K-places { color: var(--ink2); }
#s09 .plate-banks .K-torusd, #s09 .plate-banks .K-axes, #s09 .plate-banks .K-triangled { color: var(--ink2); }
#s09 .plate-banks .K-loops, #s09 .plate-banks .K-curve, #s09 .plate-banks .K-equation, #s09 .plate-banks .K-area, #s09 .plate-banks .K-ring { color: var(--link); }
#s09 .plate-banks .K-places text, #s09 .plate-banks .K-sides text, #s09 .plate-banks .K-area text { stroke: var(--bg); stroke-width: 6px; stroke-linejoin: round; paint-order: stroke; stroke-dasharray: none; }
#s09 .plate-banks .K-ex { color: var(--ink2); }
#s09 .tot { left: 120px; top: 771px; font-size: 46px; }
`,
  html(ctx) {
    const views = { full: view(800, 467, 960, 534, 1), a: view(470, 212, 960, 530, 2.6), b: view(440, 466, 960, 530, 2.6), c: view(1090, 258, 960, 530, 2.35) };
    const names = { hodge: { at: [0, 104], size: 24, count: [0, 78] }, bsd: { at: [0, -60], size: 21, count: [0, -82] }, langlands: { at: [0, -58], size: 24, count: [0, -82] } };
    return `${mapHtml(ctx, "09", { views, names, over: ctx.plate("banks"), dots: ["collatz", "twin", "ns", "ym", "hodge", "bsd", "langlands"] })}
${ctx.fig(7, "THREE BRIDGES AND WHAT THEY TIE")}
<div class="dis tot" id="s09-tot">11 + 27 + 32 = <span class="ac">70</span></div>`;
  },
  motion: withMap(function (tl, S, T, k, seg, el, M) {
    const { $, $$, v } = M, w = (x, n) => k.word(seg, x, n), B = (n) => $$(`.plate-banks .K-${n} path, .plate-banks .K-${n} ellipse, .plate-banks .K-${n} line, .plate-banks .K-${n} circle`);
    const pop = (els, at, dur = 0.35, from = 0, to = 1) => tl.fromTo(els, { opacity: from }, { opacity: to, duration: dur, ease: "none", immediateRender: from === 0 }, at);
    const old = $$(".K-names text"), low = $$(".K-places text");
    tl.fromTo($(".mapw"), { ...v.full }, { ...v.full, duration: 0.01 }, S);
    M.show(S, 0.3);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    ["hodge", "bsd", "langlands", "abc"].forEach((m, i) => M.beat(m, w("bridge") - 0.1 + i * 0.14, 1.8));
    // shapes to equations
    const a = w("parts") - 0.1;
    M.view(v.full, v.a, a, 1.5, "power2.inOut");
    pop([old[2], old[3], old[12]], a + 0.6, 0.3, 1, 0);
    pop([low[0], low[1]], a + 0.9, 0.3);
    k.draw(B("torus"), w("ties") - 0.1, 0.6, 0.3);
    k.draw(B("torusd"), w("shapes") - 0.2, 0.5, 0.2);
    k.draw(B("loops"), w("shapes"), 0.6, 0.3);
    pop($(".K-equation"), w("equations,") - 0.05, 0.4);
    M.land("hodge", w("equations,") + 0.1, 0.7);
    M.name("hodge", w("equations,") + 0.15);
    k.counter(w("equations,") + 0.1, "IFS COUNTED", 48, 0.6);
    // curves to counting
    const b = w("one", 1) - 0.35;
    M.view(v.a, v.b, b, 1.05, "power2.inOut");
    const hodge = $$(".N-hodge, .C-hodge"), bsd = [...$$(".N-bsd, .C-bsd"), $(".K-sides"), $(".K-area"), $(".K-triangle"), $(".K-triangled"), $(".K-equation"), low[1]];
    pop(hodge, b + 0.15, 0.3, 1, 0); // what the camera leaves behind would stand cut at the edge
    pop([old[4]], b + 0.2, 0.3, 1, 0);
    pop([$(".M-riemann")], b + 0.1, 0.25, 1, 0); // it would stand alone at the edge
    pop([low[2]], b + 0.4, 0.3);
    k.draw(B("axes"), b + 0.5, 0.4, 0.1);
    k.draw(B("curve"), w("curves") - 0.2, 0.7, 0.3);
    k.draw(B("triangle"), w("counting,") - 0.15, 0.45, 0);
    k.draw(B("triangled"), w("counting,") + 0.1, 0.4, 0.1);
    pop([$(".K-sides"), $(".K-area")], w("counting,") + 0.1, 0.3);
    M.land("bsd", w("counting,"), 0.75);
    M.name("bsd", w("counting,") + 0.05);
    k.counter(w("counting,"), "IFS COUNTED", 75, 0.6);
    // numbers to symmetry
    const c = w("one", 2) - 0.2;
    M.view(v.b, v.c, c, 1.15, "power2.inOut");
    tl.fromTo(bsd, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, c + 0.15);
    pop([old[1]], c + 0.2, 0.3, 1, 0);
    pop([low[3]], c + 0.4, 0.3);
    pop($$(".K-sevenths text")[0], w("numbers") - 0.25, 0.3);
    k.draw(B("ring"), w("numbers"), 0.55, 0.2);
    pop($$(".K-ring text"), w("numbers") + 0.2, 0.3);
    pop($(".K-hand"), w("numbers") + 0.2, 0.3);
    pop($(".K-ex"), w("numbers") - 0.25, 0.3);
    const spin = $(".K-ring .spin"), t = w("symmetry.");
    tl.fromTo(spin, { rotation: 0, svgOrigin: "0 0" }, { rotation: -60, svgOrigin: "0 0", duration: 0.35, ease: "back.out(1.6)" }, t - 0.25);
    tl.fromTo(spin, { rotation: -60, svgOrigin: "0 0" }, { rotation: -120, svgOrigin: "0 0", duration: 0.35, ease: "back.out(1.6)", immediateRender: false }, t + 0.25);
    pop($$(".K-sevenths text")[1], t - 0.2, 0.25);
    pop($$(".K-sevenths text")[2], t + 0.3, 0.25);
    M.land("langlands", t, 0.8);
    M.name("langlands", t + 0.05);
    k.counter(t, "IFS COUNTED", 107, 0.6);
    // all three at once
    const z = w("Here") - 0.1;
    M.view(v.c, v.full, z, 1.35, "power2.inOut");
    tl.fromTo($(".M-riemann"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", immediateRender: false }, z + 0.35);
    tl.fromTo([...hodge, ...bsd, old[12]], { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "none", immediateRender: false }, z + 0.7);
    tl.fromTo($(".K-ex"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, z + 0.45); // too small to read from here
    k.rise($("#s09-tot"), w("come") - 0.1, { y: 12, dur: 0.5 });
    ["hodge", "bsd", "langlands"].forEach((m, i) => M.beat(m, w("dozens.") + i * 0.12, 1.8));
  }),
  sfx(ctx) {
    return [{ name: "whoosh", at: ctx.word("parts"), vol: 0.1 }, { name: "pencil", at: ctx.word("shapes"), vol: 0.1 }, { name: "pencil", at: ctx.word("curves"), vol: 0.1 }, { name: "tick", at: ctx.word("symmetry.") - 0.2, vol: 0.14 }, { name: "tick", at: ctx.word("symmetry.") + 0.3, vol: 0.14 }, { name: "whoosh", at: ctx.word("Here"), vol: 0.1 }];
  },
};
