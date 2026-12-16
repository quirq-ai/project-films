// 12 · We cut the line. What gh knows is one line on your screen; take the answer away and it
// knows nothing. Then the test: the sign changes, so nobody thinks this happened at GitHub. The
// page opens (1), the line is cut (2), the answer never gets out of the hall. At the left the
// failure, as gh printed it; at the right number 7, open (lab/out.txt, part 9).

import { worldCss, world, heronArt, wagon, notice, msg, step, EASEL, NOTICE } from "./_world.mjs";

export default {
  id: "12",
  css: `${worldCss("#s12", { show: ["place", "ghsign", "gitsign", "branch", "bufferr", "night", "standin"], hide: ["wire2"] })}
#s12 .card { top: 226px; font-size: 20px; line-height: 31px; padding: 14px 26px 16px; }
#s12 .card div { height: 31px; }
#s12 .knows { position: absolute; left: 120px; top: 226px; width: 560px; height: 127px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); }
#s12 .knows p { position: absolute; left: 26px; top: 22px; font: italic var(--serif-w) 30px/1 var(--serif); color: var(--ink2); }
#s12 .knows .sl { position: absolute; left: 24px; right: 24px; top: 68px; height: 40px; box-sizing: border-box; border: 2px dashed var(--link); border-radius: 5px; }
#s12 .knows code { position: absolute; left: 34px; top: 77px; font: 500 19.5px/22px "JetBrains Mono", monospace; color: var(--link); white-space: pre; }
#s12 .knows b { position: absolute; left: 0; right: 0; top: 70px; text-align: center; font: var(--display-w) 38px/36px var(--display); color: var(--link); }
#s12 .two { font: italic 400 29px/1 Newsreader, serif; }
`,
  html(ctx) {
    const cx = NOTICE.x + NOTICE.w / 2, p = `pathLength="100"`;
    const over = `${heronArt({ ...EASEL, id: "s12-art", bold: 1.45 })}<g transform="translate(1045 815)">${wagon("s12-wg")}</g>
<path id="s12-h1" d="M912 368Q966 385.500 1020 383.250" stroke-width="2.4"/><path id="s12-h2" d="M1128 358Q1074 380.500 1020 383.250" stroke-width="2.4"/>
${msg("s12-m0")}${msg("s12-m1")}${msg("s12-m2")}
<g id="s12-spark"><path class="a pen" ${p} stroke-width="3" d="M1020 366V346M1004 370L992 354M1036 370L1048 354"/></g>
<g id="s12-sc"><g id="s12-b1"><path class="s" stroke-width="2.4" d="M1014 434L1026 434L1023 356Q1017 362 1014 434Z"/><ellipse cx="1004" cy="472" rx="14" ry="20" stroke-width="4.5" transform="rotate(16 1004 472)"/><path stroke-width="5" d="M1019 432L1010 453"/></g><g id="s12-b2"><path class="s" stroke-width="2.4" d="M1026 434L1014 434L1017 356Q1023 362 1026 434Z"/><ellipse cx="1036" cy="472" rx="14" ry="20" stroke-width="4.5" transform="rotate(-16 1036 472)"/><path stroke-width="5" d="M1021 432L1030 453"/></g><circle class="s" cx="1020" cy="430" r="4.5"/></g>
${notice("s12-no0")}${notice("s12-no")}
${step("s12-n1", 1640, 424, 1)}<text class="li two" id="s12-t1" style="paint-order:stroke;stroke:var(--surface);stroke-width:10px;stroke-linejoin:round"><tspan x="1622" y="474">the page</tspan><tspan x="1622" y="506">opens</tspan></text>
${step("s12-n2", 954, 530, 2)}<text class="li two" id="s12-t2"><tspan x="982" y="540">the line</tspan><tspan x="982" y="572">is cut</tspan></text>
<rect class="a pen" ${p} id="s12-ring" x="${NOTICE.x - 12}" y="${NOTICE.y - 14}" width="${NOTICE.w + 24}" height="${NOTICE.h + 26}" rx="12" stroke-width="4.500"/>
<rect class="a pen" ${p} id="s12-sign" x="1338" y="291" width="264" height="70" rx="9" stroke-width="4"/>`;
    return `${ctx.fig(9, "OUR TEST: THE ANSWER GETS LOST")}
${world(ctx, "s12", over)}
<div class="knows" id="s12-k0"><p>What gh knows</p><div class="sl"></div><code id="s12-a">https://github.com/heron-club/birds/pull/7</code><b id="s12-q">?</b></div>
<div class="card" id="s12-k1"><div><span class="ps">$ </span>gh pr create</div><div class="q">...</div></div>
<div class="card" id="s12-k2"><div><span class="ps">$ </span>gh pr create</div><div class="q">...</div><div>pull request create failed: Post "https://api.github.com/graphql": EOF</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const off = (e, at, d = 0.25) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.counter(S + 0.01, "ANSWERS LOST", 0, 0.05);
    // what it hears back is all it knows
    k.rise($("#s12-k0"), S + 0.05, { y: 14, dur: 0.45 });
    tl.fromTo($("#s12-m0"), { strokeDashoffset: -1012 }, { strokeDashoffset: 170, duration: 1.5, ease: "power1.inOut" }, w("hears") - 1.0);
    k.fade($("#s12-a"), w("back") - 0.15, 0.15);
    off($("#s12-a"), w("lost") - 0.1, 0.3);
    k.fade($("#s12-q"), w("lost") + 0.15, 0.2);
    // our test: a stand-in, and a fresh start
    const a = w("built") - 0.25;
    off($("#s12-k0"), a, 0.2); off($("#s12-no0"), a, 0.3);
    tl.fromTo($(".K-place"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, a + 0.2);
    k.rise($("#s12-k1"), a + 0.2, { y: 12, dur: 0.4 });
    off($(".K-github"), w("stand-in") - 0.25, 0.15);
    tl.fromTo($(".K-standin"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, w("stand-in") - 0.1);
    k.draw([$("#s12-sign")], w("stand-in") - 0.05, 0.6, 0);
    off($("#s12-sign"), w("opened") - 0.2, 0.3);
    // it is asked, and the page opens
    const cut = w("line") + 0.02, ask = w("stand-in") + 0.2;
    tl.fromTo($("#s12-m1"), { strokeDashoffset: 170 }, { strokeDashoffset: -1012, duration: 1.05, ease: "power1.inOut" }, ask);
    const no = $("#s12-no"), up = ask + 1.0;
    tl.fromTo(no, { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none" }, up);
    tl.fromTo(no, { y: -34, rotation: -2.2, svgOrigin: "1437 398" }, { y: 0, rotation: 0, duration: 0.6, ease: "back.out(1.6)" }, up);
    off($(".K-place"), up + 0.1, 0.15);
    k.pop($("#s12-n1"), up + 0.15, { from: 0.4, dur: 0.45 }); k.rise($("#s12-t1"), up + 0.2, { y: 8, dur: 0.35 });
    // the answer sets out; the line is cut
    tl.fromTo($("#s12-m2"), { strokeDashoffset: -1012 }, { strokeDashoffset: -846, duration: cut - up - 0.2, ease: "power1.out" }, up + 0.2);
    const b1 = $("#s12-b1"), b2 = $("#s12-b2"), O = "1020 430";
    tl.fromTo($("#s12-sc"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, cut - 0.75);
    tl.fromTo($("#s12-sc"), { y: 26 }, { y: 0, duration: 0.45, ease: "power3.out" }, cut - 0.75);
    tl.fromTo(b1, { rotation: -20, svgOrigin: O }, { rotation: 0, duration: 0.12, ease: "power3.in" }, cut - 0.12);
    tl.fromTo(b2, { rotation: 20, svgOrigin: O }, { rotation: 0, duration: 0.12, ease: "power3.in" }, cut - 0.12);
    off($("#s12-sc"), cut + 0.85, 0.3);
    k.draw(Array.from(el.querySelectorAll("#s12-spark path")), cut, 0.16, 0, "power2.out");
    off($("#s12-spark"), cut + 0.3, 0.2);
    off($("#s12-m2"), cut + 0.05, 0.3);
    const h1 = $("#s12-h1"), h2 = $("#s12-h2"), o = { p: 0 };
    const arm = (e, x, y, len, dir, a0, p) => {
      const t = a0 + (4 * Math.PI / 180 - a0) * p, l = 0.16 * Math.sin(Math.PI * Math.min(1, p)) + 0.09 * (1 - p), m = t - l;
      e.setAttribute("d", `M${x} ${y}Q${(x + dir * len * 0.52 * Math.sin(m)).toFixed(1)} ${(y + len * 0.52 * Math.cos(m)).toFixed(1)} ${(x + dir * len * Math.sin(t)).toFixed(1)} ${(y + len * Math.cos(t)).toFixed(1)}`);
    };
    tl.fromTo(o, { p: 0 }, { p: 1, duration: 1.9, ease: "elastic.out(1, 0.42)", onUpdate: () => { arm(h1, 912, 368, 109, 1, 1.431, o.p); arm(h2, 1128, 358, 111, -1, 1.342, o.p); } }, cut);
    k.counter(cut, "ANSWERS LOST", 1, 0.2);
    k.pop($("#s12-n2"), cut + 0.12, { from: 0.4, dur: 0.45 }); k.rise($("#s12-t2"), cut + 0.18, { y: 8, dur: 0.35 });
    tl.fromTo($("#s12-n1"), { scale: 1, svgOrigin: "1640 424" }, { scale: 1.28, duration: 0.2, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, w("opened") - 0.05);
    // what gh says, and what is true
    off($("#s12-k1"), w("reported") - 0.1, 0.08);
    k.fade($("#s12-k2"), w("reported") - 0.12, 0.1);
    k.draw([$("#s12-ring")], w("page", 1) - 0.1, 0.8, 0);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("hears") - 0.6, vol: 0.12 },
      { name: "keys", at: ctx.word("stand-in") + 0.2, vol: 0.14 },
      { name: "seal", at: ctx.word("stand-in") + 1.25, vol: 0.2 },
      { name: "lock", at: ctx.word("line"), vol: 0.34 },
      { name: "tick", at: ctx.word("reported"), vol: 0.16 },
      { name: "pencil", at: ctx.word("page", 1) - 0.1, vol: 0.16 },
    ];
  },
};
