// 07 · You can't edit the past. The lab's history made twice (lab/out.txt, step 3): once as it
// was, once with one letter of the first README changed. Each name is made from what is under
// it, so the change climbs: the file, its list, the first commit, and the second commit, whose own
// files did not change at all. Old names are struck, the new ones are typed.

const ROWS = [
  ["README", "the first file", "ce01362", "e965047"],
  ["LIST", "the folder it is in", "9b32d5e", "d807caa"],
  ["FIRST COMMIT", "names the list", "91c3c7a", "ef75755"],
  ["SECOND COMMIT", "names the commit before it", "7d77d73", "2886507"],
];
const Y0 = 290, RH = 142;

export default {
  id: "07",
  css: `
#s07 .hd { position: absolute; top: 224px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); white-space: nowrap; }
#s07 .rw { position: absolute; left: 232px; width: 1576px; height: ${RH - 22}px; border-bottom: 2px solid var(--line); }
#s07 .rw .a { position: absolute; left: 0; top: 20px; font: 600 24px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); white-space: nowrap; }
#s07 .rw .b { position: absolute; left: 0; top: 60px; font: italic var(--serif-w) 31px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s07 .rw .o, #s07 .rw .n { position: absolute; top: 24px; font: 500 64px/1 "JetBrains Mono", monospace; letter-spacing: -1px; white-space: pre; }
#s07 .rw .o { left: 540px; color: var(--ink); }
#s07 .rw .o u { position: absolute; left: -8px; right: -8px; top: 50%; height: 5px; background: var(--link); transform-origin: 0 50%; }
#s07 .rw .n { left: 1096px; color: var(--link); }
#s07 .hello { position: absolute; left: 372px; top: 8px; font: var(--display-w) 46px/1 var(--display); white-space: nowrap; color: var(--ink); }
#s07 .chain { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#s07 .chain path, #s07 .chain circle { stroke-dasharray: 100 110; }
#s07 .chain .x { stroke: var(--link); stroke-width: 4; }
#s07 .w1, #s07 .w2 { position: absolute; left: 232px; top: 350px; height: 44px; font: italic var(--serif-w) 31px/1.3 var(--serif); color: var(--ink2); white-space: nowrap; }
#s07 .w2 { color: var(--link); }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    const cy = (i) => Y0 + i * RH + 56;
    const rows = ROWS.map(([a, b, o, n], i) => `<div class="rw" id="s07-r${i}" style="top:${Y0 + i * RH}px"><div class="a">${a}</div>${i ? `<div class="b">${b}</div>` : ""}<div class="o" id="s07-o${i}">${o}<u id="s07-u${i}"></u></div><div class="n" id="s07-n${i}" data-text="${n}">${n}</div></div>`).join("");
    const chain = ROWS.map((_, i) => `<circle ${p} class="c" cx="158" cy="${cy(i)}" r="15"/>${i ? `<path ${p} class="c" d="M158 ${cy(i) - 20}V${cy(i - 1) + 24}M149 ${cy(i - 1) + 36}L158 ${cy(i - 1) + 22}L167 ${cy(i - 1) + 36}"/>` : ""}`).join("");
    const back = `<path ${p} class="x" id="s07-back" d="M158 ${cy(3) - 20}V${cy(2) + 24}M147 ${cy(2) + 38}L158 ${cy(2) + 22}L169 ${cy(2) + 38}"/>`;
    const hot = ROWS.map((_, i) => `<circle ${p} class="x" id="s07-x${i}" cx="158" cy="${cy(i)}" r="24"/>`).join("");
    return `${ctx.fig(4, "LOCAL RUN · THE SAME TWO COMMITS, MADE TWICE")}
<div class="hd" id="s07-h1" style="left:772px">THE PAST</div><div class="hd" id="s07-h2" style="left:1328px">ITS REPLACEMENT</div>
<svg class="chain" viewBox="0 0 1920 1080">${chain}${back}${hot}</svg>
${rows}
<div class="w1" id="s07-w1">it says hello</div><div class="w2" id="s07-w2">it says Hello</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.rise($("#s07-h1"), S + 0.2, { y: 8, dur: 0.4 });
    k.draw(Array.from(el.querySelectorAll(".chain .c")), S + 0.05, 0.4, 0.9, "power2.out");
    k.rise([0, 1, 2, 3].map((i) => $("#s07-r" + i)), S + 0.08, { y: 16, dur: 0.5, stagger: 0.2 });
    tl.fromTo($("#s07-w1"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.3);
    // each commit names the one before it
    k.draw([$("#s07-back")], w("names") - 0.1, 0.6, 0);
    // one letter
    const c = w("letter") - 0.05;
    tl.fromTo($("#s07-w1"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, c);
    tl.fromTo($("#s07-w2"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, c + 0.08);
    k.rise($("#s07-h2"), w("file") - 0.2, { y: 8, dur: 0.4 });
    // the change climbs
    const at = [w("file") - 0.1, w("every") - 0.1, w("commit", 1) + 0.15, w("after") + 0.45];
    at.forEach((t, i) => {
      k.draw([$("#s07-x" + i)], t - 0.05, 0.4, 0, "power2.out");
      k.strike($("#s07-u" + i), t, 0.4, 0);
      tl.fromTo($("#s07-o" + i), { opacity: 1 }, { opacity: 0.42, duration: 0.4, ease: "none", immediateRender: false }, t + 0.1);
      k.typeOn($("#s07-n" + i), t + 0.25, 0.4);
    });
    tl.fromTo([0, 1, 2, 3].map((i) => $("#s07-n" + i)), { scale: 1, transformOrigin: "0% 50%" }, { scale: 1.05, duration: 0.35, ease: "power2.out", stagger: 0.06, yoyo: true, repeat: 1, immediateRender: false }, w("replace") - 0.1);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("letter"), vol: 0.14 },
      { name: "tick", at: ctx.word("file"), vol: 0.16 },
      { name: "tick", at: ctx.word("every"), vol: 0.16 },
      { name: "tick", at: ctx.word("commit", 1) + 0.2, vol: 0.16 },
      { name: "tick", at: ctx.word("after") + 0.5, vol: 0.16 },
    ];
  },
};
