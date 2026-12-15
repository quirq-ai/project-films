// 12 · Write beside, then rename. The second commit's branch move, frozen in the middle by git's
// own hook (lab/out.txt, step 2): main still holds the first commit while main.lock already holds
// the second. On "renames" the new file slides over and takes the name; the old one drops away.
// Below, what a reader gets: the old commit from the start, the new one from the rename on, and
// each is underlined as the voice says it. "Half" is struck: it never happens.

const A = { x: 150, y: 286 }, B = { x: 1010, y: 286 }, W = 760, H = 210;

export default {
  id: "12",
  css: `
#s12 .dir { position: absolute; left: 150px; top: 226px; font: 500 25px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); }
#s12 .shelf { position: absolute; left: 120px; top: ${A.y + H + 14}px; width: 1680px; height: 3px; background: var(--ink); transform-origin: 0 50%; }
#s12 .cd { position: absolute; width: ${W}px; height: ${H}px; background: var(--surface); border: 2.5px solid var(--ink); border-radius: 12px; box-shadow: 0 26px 54px -28px rgba(28,27,24,.42); }
#s12 .new { border-color: var(--link); }
#s12 .tabn { position: absolute; left: 26px; top: 24px; font: 600 32px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s12 .new .tabn { color: var(--link); }
#s12 .idn { position: absolute; left: 26px; top: 92px; font: 400 28px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s12 .msg { position: absolute; left: 26px; top: 142px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s12 .ar { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
#s12 .ar path, #s12 .ar ellipse, #s12 .ar circle { stroke-dasharray: 100 110; }
#s12 .ar .e { stroke: var(--ink); stroke-width: 2.6; }
#s12 .rnm { position: absolute; left: 1010px; top: 372px; width: 760px; text-align: center; font: italic var(--serif-w) 46px/1 var(--serif); color: var(--link); }
#s12 .rd { position: absolute; left: 318px; top: 590px; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); white-space: nowrap; }
#s12 .see { position: absolute; top: 640px; width: 450px; height: 200px; border-left: 3px solid var(--line); padding-left: 26px; }
#s12 .see .q { font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s12 .see .v { margin-top: 22px; font: 500 52px/1 "JetBrains Mono", monospace; letter-spacing: -1px; color: var(--ink); position: relative; display: inline-block; white-space: nowrap; }
#s12 .see .v u { position: absolute; left: -8px; right: -8px; top: 50%; height: 5px; background: var(--link); transform-origin: 0 50%; }
#s12 .see .v b { position: absolute; left: 0; right: 0; bottom: -9px; height: 4px; background: var(--link); transform-origin: 0 50%; }
#s12 .see .w { margin-top: 20px; font: italic var(--serif-w) 33px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    return `${ctx.fig(8, "LOCAL RUN · ONE BRANCH, CAUGHT IN THE ACT")}
<div class="dir" id="s12-dir">.git/refs/heads/</div><div class="shelf" id="s12-sh"></div>
<div class="cd old" id="s12-a" style="left:${A.x}px;top:${A.y}px"><div class="tabn">main</div><div class="idn">91c3c7abc2f8210a10a9cdd71bd3ac440ef60445</div><div class="msg">First commit</div></div>
<div class="rnm" id="s12-rn">renamed</div>
<div class="cd new" id="s12-b" style="left:${B.x}px;top:${B.y}px"><div class="tabn" id="s12-t1">main.lock</div><div class="tabn" id="s12-t2">main</div><div class="idn" id="s12-id" data-text="7d77d7357c1b90efc9aa92182def387b1f7aa46f">7d77d7357c1b90efc9aa92182def387b1f7aa46f</div><div class="msg" id="s12-m">Second commit</div></div>
<svg class="ar" viewBox="0 0 1920 1080">
  <path ${p} class="e" id="s12-e0" d="M148 690C186 640 254 640 292 690C254 740 186 740 148 690Z"/><circle ${p} class="e" id="s12-e1" cx="220" cy="690" r="22"/><circle ${p} class="e" id="s12-e2" cx="220" cy="690" r="8"/>
</svg>
<div class="rd" id="s12-rd">A READER OF main SEES</div>
<div class="see" id="s12-s0" style="left:340px"><div class="q">BEFORE THE RENAME</div><div class="v">91c3c7a<b id="s12-v0"></b></div><div class="w">the old commit</div></div>
<div class="see" id="s12-s1" style="left:850px"><div class="q">AFTER IT</div><div class="v">7d77d73<b id="s12-v1"></b></div><div class="w">the new one</div></div>
<div class="see" id="s12-s2" style="left:1360px"><div class="q">IN BETWEEN</div><div class="v">7d7<u id="s12-u"></u></div><div class="w" id="s12-nv">there is no in between</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.rise($("#s12-dir"), S + 0.1, { y: 10, dur: 0.4 });
    tl.fromTo($("#s12-sh"), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "expo.inOut" }, S + 0.05);
    k.rise($("#s12-a"), S + 0.12, { y: 20, dur: 0.5 });
    // a new copy beside the old one
    const c = w("writes", 1);
    tl.fromTo($("#s12-b"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, c - 0.1);
    k.typeOn($("#s12-id"), c + 0.25, 1.1);
    tl.fromTo($("#s12-m"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("old") - 0.1);
    // the rename: one move, one new name
    const r = w("renames") - 0.05;
    tl.fromTo($("#s12-b"), { x: 0 }, { x: -860, duration: 0.75, ease: "power3.inOut", immediateRender: false }, r);
    tl.fromTo($("#s12-a"), { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.94, duration: 0.45, ease: "power2.in", immediateRender: false }, r + 0.2);
    tl.fromTo($("#s12-t1"), { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, r + 0.5);
    tl.fromTo($("#s12-t2"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, r + 0.58);
    tl.fromTo($("#s12-rn"), { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, r + 0.6);
    k.counter(r, "OBJECTS", 8, 0.2);
    // the reader: the old commit for as long as main holds it, the new one from the rename on
    k.draw([$("#s12-e0"), $("#s12-e1"), $("#s12-e2")], S + 0.75, 0.5, 0.3);
    k.rise($("#s12-rd"), S + 0.85, { y: 8, dur: 0.4 });
    k.rise($("#s12-s0"), S + 1.05, { y: 16, dur: 0.45 });
    k.rise($("#s12-s1"), r + 0.7, { y: 16, dur: 0.45 });
    k.strike($("#s12-v0"), w("old", 1) - 0.1, 0.4, 0);
    k.strike($("#s12-v1"), w("new", 1) - 0.1, 0.4, 0);
    k.rise($("#s12-s2"), w("never", 1) - 0.25, { y: 16, dur: 0.45 });
    k.strike($("#s12-u"), w("half") - 0.1, 0.35, 0);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("writes", 1) + 0.25, vol: 0.2 },
      { name: "page", at: ctx.word("renames") - 0.05, vol: 0.24 },
      { name: "seal", at: ctx.word("renames") + 0.55, vol: 0.26 },
      { name: "tick", at: ctx.word("half"), vol: 0.16 },
    ];
  },
};
