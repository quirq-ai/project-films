// 16 · What a count cannot see. An open book (FIG. 13). The left page fills with 1,405 dots, the
// count so far, and the count ends at the gutter. Then the same page fills with a checked proof.
// The right page is for people: Clay's words of 4 December and three written accounts.
import { typeCss } from "./_type.mjs";

const acc = [["27 NOV", "B. Liu, a complete written account"], ["2 DEC", "O. Holtz, The Riemann Hypothesis for humans"], ["5 DEC", "W. D. Banks, an expository account"]];
export default {
  id: "16",
  css: `${typeCss("#s16")}
#s16 .bk { position: absolute; left: 240px; top: 114px; width: 1440px; height: 900px; }
#s16 .bk svg { width: 100%; height: 100%; overflow: visible; }
#s16 .K-cover, #s16 .K-pages { color: color-mix(in oklab, var(--ink) 84%, var(--bg)); }
#s16 .K-stack, #s16 .K-shade { color: color-mix(in oklab, var(--ink2) 66%, var(--bg)); }
#s16 .K-dots, #s16 .K-proof, #s16 .K-pencil, #s16 .K-pencild { color: var(--ink); }
#s16 .K-proof { color: var(--ink2); }
#s16 .K-doti { color: var(--bg); }
#s16 .K-dots path, #s16 .K-doti path { stroke-dasharray: none; }
#s16 .K-ticks { color: var(--link); }
#s16 .h { top: 232px; text-align: center; font-size: 47px; }
#s16 .h.l { left: 326px; width: 600px; }
#s16 .h.r { left: 994px; width: 600px; }
#s16 .h.w { color: var(--muted); }
#s16 .lim { stroke: var(--link); stroke-width: 4; }
#s16 .not { left: 1084px; width: 420px; top: 290px; text-align: center; }
#s16 .q { left: 1046px; top: 326px; font-size: 34px; line-height: 1.3; color: var(--ink); }
#s16 .who { left: 1048px; top: 468px; }
#s16 .ac3 { left: 1040px; font-size: 24px; }
#s16 .ac3 span { display: inline-block; width: 80px; font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 1px; font-style: normal; color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(13, "WHAT A COUNT SEES, AND WHAT IT DOES NOT")}
<div class="bk">${ctx.plate("book")}</div>
<svg class="ov" viewBox="0 0 1920 1080"><path class="lim" id="s16-lim" pathLength="100" d="M960 247V836"/></svg>
<div class="dis h l w" id="s16-w1" data-layout-allow-overlap>what waits for an answer</div>
<div class="dis h r w" id="s16-w2" data-layout-allow-overlap>what a proof teaches</div>
<div class="dis h l" id="s16-h1" data-layout-allow-overlap>what waits for an answer</div>
<div class="dis h r" id="s16-h2" data-layout-allow-overlap>what a proof teaches</div>
<div class="lab sm not" id="s16-not">NOT COUNTED</div>
<div class="dis h l" id="s16-h3">the Riemann proof: checked</div>
<div class="dis h r ac" id="s16-h4">why it's true</div>
<div class="it q" id="s16-q">“The journey … to … rigorous<br>human understanding will<br>undoubtedly be arduous.”</div>
<div class="lab sm who" id="s16-who">CLAY MATHEMATICS INSTITUTE, 4 DEC 2026</div>
${acc.map(([d, t], i) => `<div class="it ac3" id="s16-a${i}" style="top:${534 + i * 44}px"><span>${d}</span>${t}</div>`).join("")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s)), w = (x, n) => k.word(seg, x, n);
    const pop = (els, at, dur = 0.35) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    const off = (els, at, dur = 0.25) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.draw($$(".K-pages path, .K-pages line"), S + 0.02, 0.45, 0.1);
    k.draw($$(".K-cover path"), S + 0.04, 0.5, 0.1);
    pop($$(".K-stack, .K-shade"), S + 0.3, 0.6);
    // the count fills its page, and ends at the gutter
    const a = S + 0.35, z = w("limit.") + 0.1, d = $$(".K-dots path"), i = $$(".K-doti path"), gap = (z - a - 0.12) / (d.length - 1);
    tl.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: gap }, a);
    tl.fromTo(i, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: gap }, a);
    k.draw([$("#s16-lim")], w("limit.") - 0.05, 0.4, 0);
    // the titles wait in grey and take ink on their words
    pop($$("#s16-w1, #s16-w2"), S + 0.3, 0.4);
    [["1", w("waits") - 0.05], ["2", w("what", 1) - 0.05]].forEach(([n, at]) => { pop($("#s16-h" + n), at, 0.2); off($("#s16-w" + n), at + 0.15, 0.2); });
    pop($("#s16-not"), w("proof"));
    // the proof, line by line
    const r = w("Riemann") - 0.1, c = w("checked,") + 0.35, p = $$(".K-proof path"), t = $$(".K-ticks path");
    off([...d, ...i], r - 0.15, 0.2);
    off($("#s16-h1"), r - 0.15, 0.2);
    k.rise($("#s16-h3"), r, { y: 12, dur: 0.4 });
    tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", stagger: (c - r - 0.4) / (p.length - 1) }, r);
    tl.fromTo(t, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", stagger: (c - r - 0.4) / (t.length - 1) }, r + 0.3);
    // the other page
    const b = w("but") - 0.1;
    k.rise($("#s16-q"), w("proof", 1), { y: 12, dur: 0.45 });
    pop($("#s16-who"), w("proof", 1) + 0.3);
    pop($$(".K-pencild"), w("people"), 0.3);
    k.draw($$(".K-pencil path, .K-pencil line"), w("people") - 0.05, 0.5, 0.1);
    [0, 1, 2].forEach((n) => pop($(`#s16-a${n}`), b + 0.3 + n * 0.22));
    off($("#s16-h2"), w("why") - 0.2, 0.15);
    off($("#s16-lim"), w("why") - 0.1, 0.4);
    k.rise($("#s16-h4"), w("why") - 0.08, { y: 12, dur: 0.4 });
  },
  sfx(ctx) {
    const r = ctx.word("Riemann"), a = ctx.seg.start + 0.4;
    return [...Array.from({ length: 9 }, (_, i) => ({ name: "tick", at: a + i * 0.13, vol: 0.045 })), { name: "keys", at: r, vol: 0.08 }, { name: "seal", at: ctx.word("checked,"), vol: 0.16 }, { name: "pencil", at: ctx.word("learning"), vol: 0.16 }];
  },
};
