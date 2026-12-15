// 19 · The way back. The lab throws its own merge away and gets it back (lab/out.txt, step 8).
// Left, the three commands with their output. Right, the last three commits: the `main` tag steps
// down on "points", the merge is ringed on "still" (17 objects, before and after), and the tag
// climbs back on "brings". Thirty days is the reflog's default for a commit no branch reaches.

import { termCss, termCard } from "./_term.mjs";

const C = { x: 120, y: 226, w: 1070 };
const LINES = [
  ["c", "git reset --hard HEAD~1"],
  ["o", "HEAD is now at db005cc Say it twice"],
  ["g", ""],
  ["c", "git reflog -3"],
  ["o2", "db005cc HEAD@{0}: reset: moving to HEAD~1"],
  ["o", "1ccbd0c HEAD@{1}: merge fix: Merge made by the 'ort' strategy."],
  ["o2", "db005cc HEAD@{2}: commit: Say it twice"],
  ["g", ""],
  ["c", "git reset --hard HEAD@{1}"],
  ["o", "HEAD is now at 1ccbd0c Merge fix"],
];
const NX = 1470, NY = [320, 510, 700]; // the merge, main's last commit, the shared one

export default {
  id: "19",
  css: `${termCss("#s19", { font: 26, lh: 43, pad: 22, padX: 32 })}
#s19 .a-term { left: ${C.x}px; top: ${C.y}px; width: ${C.w}px; }
#s19 .g { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#s19 .g path, #s19 .g circle, #s19 .g rect { stroke-dasharray: 100 110; }
#s19 .g .d { stroke: var(--ink2); stroke-width: 1.5; }
#s19 .g .a { stroke: var(--link); stroke-width: 3.6; }
#s19 .g text { stroke: none; fill: var(--link); font: 600 27px/1 "JetBrains Mono", monospace; letter-spacing: 1px; }
#s19 .nm { position: absolute; left: ${NX + 74}px; white-space: nowrap; }
#s19 .nm b { display: block; font: 600 29px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s19 .nm i { display: block; margin-top: 10px; font: italic var(--serif-w) 33px/1 var(--serif); color: var(--ink2); }
#s19 .still { position: absolute; left: ${NX + 74}px; top: ${NY[0] + 52}px; font: italic var(--serif-w) 36px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s19 .days { position: absolute; left: ${C.x}px; top: 742px; display: flex; align-items: baseline; gap: 20px; white-space: nowrap; }
#s19 .days .n { font: var(--display-w) 138px/0.86 var(--display); color: var(--ink); }
#s19 .days .u { font: 500 23px/1 "JetBrains Mono", monospace; letter-spacing: 6px; color: var(--ink2); }
#s19 .days .s { font: italic var(--serif-w) 36px/1 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    const card = termCard(ctx, "s19", { label: "LOCAL RUN · A MERGE THROWN AWAY, AND BROUGHT BACK", lines: LINES, under: { 5: "1ccbd0c" } });
    const node = (i) => `<circle ${p} class="n" cx="${NX}" cy="${NY[i]}" r="38"/><circle ${p} class="n d" cx="${NX}" cy="${NY[i]}" r="27"/>${i < 2 ? `<path ${p} class="n" d="M${NX} ${NY[i] + 44}V${NY[i + 1] - 46}M${NX - 10} ${NY[i + 1] - 62}L${NX} ${NY[i + 1] - 46}L${NX + 10} ${NY[i + 1] - 62}"/>` : ""}`;
    const name = (i, id, msg) => `<div class="nm" id="s19-n${i}" style="top:${NY[i] - 30}px"><b>${id}</b><i>${msg}</i></div>`;
    return `${ctx.fig(14, "NOTHING WAS DELETED")}
<div class="term a-term" id="s19-t">${card}</div>
<svg class="g" viewBox="0 0 1920 1080">${node(0)}${node(1)}${node(2)}
  <circle ${p} class="a" id="s19-ring" cx="${NX}" cy="${NY[0]}" r="54"/>
  <g id="s19-tag"><path ${p} class="a" d="M${NX - 196} ${NY[0] - 24}H${NX - 84}V${NY[0] + 24}H${NX - 196}ZM${NX - 84} ${NY[0]}H${NX - 60}"/><text x="${NX - 140}" y="${NY[0] + 9}" text-anchor="middle">main</text></g>
</svg>
${name(0, "1ccbd0c", "Merge fix")}${name(1, "db005cc", "Say it twice")}${name(2, "7d77d73", "Second commit")}
<div class="still" id="s19-still">still in the store</div>
<div class="days"><span class="n" id="s19-d">30</span><span class="u" id="s19-du">DAYS</span><span class="s" id="s19-ds">the reflog remembers a lost commit, by default</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const DY = 190; // one commit down: NY[1] - NY[0]
    const lines = (ids, at, st = 0.1) => tl.fromTo(ids.map((i) => $("#s19-l" + i)), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", stagger: st }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s19-t"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.03);
    k.draw(Array.from(el.querySelectorAll(".g .n")), S + 0.1, 0.5, 0.6);
    [0, 1, 2].forEach((i) => k.rise($("#s19-n" + i), S + 0.35 + i * 0.15, { y: 10, dur: 0.4 }));
    tl.fromTo($("#s19-tag"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.5);
    // the commands' own prompts appear with them
    const cmd = (i, at, dur) => { tl.fromTo($("#s19-l" + i), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, at - 0.1); k.typeOn($("#s19-c" + i), at, dur); };
    cmd(0, w("throw") - 0.1, 0.75);
    // the tag steps back; the commit stays where it is
    const b = w("points") - 0.05;
    lines([1], b - 0.1);
    tl.fromTo($("#s19-tag"), { y: 0 }, { y: DY, duration: 0.75, ease: "power3.inOut", immediateRender: false }, b);
    k.draw([$("#s19-ring")], w("still") - 0.15, 0.5, 0);
    // the old name makes room for what is now true of it
    tl.fromTo($("#s19-n0 i"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w("still") - 0.1);
    tl.fromTo($("#s19-still"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("still") + 0.1);
    k.pulseMeter(w("store") - 0.2, 1.8);
    cmd(3, w("log") - 0.15, 0.45);
    lines([4, 5, 6], w("log") + 0.4);
    k.strike($("#s19-u5"), w("name") - 0.1, 0.5, 0);
    tl.fromTo($("#s19-d"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, w("thirty") - 0.1);
    k.rise([$("#s19-du"), $("#s19-ds")], w("thirty") + 0.1, { y: 10, dur: 0.45, stagger: 0.12 });
    cmd(8, w("One") - 0.1, 0.7);
    const u = w("brings") - 0.05;
    lines([9], u + 0.05);
    tl.fromTo($("#s19-tag"), { y: DY }, { y: 0, duration: 0.75, ease: "power3.inOut", immediateRender: false }, u);
    tl.fromTo($("#s19-still"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, u + 0.35);
    tl.fromTo($("#s19-n0 i"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, u + 0.5);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("throw"), vol: 0.2 },
      { name: "page", at: ctx.word("points"), vol: 0.2 },
      { name: "seal", at: ctx.word("still"), vol: 0.18 },
      { name: "keys", at: ctx.word("One"), vol: 0.18 },
      { name: "seal", at: ctx.word("brings") + 0.6, vol: 0.26 },
    ];
  },
};
