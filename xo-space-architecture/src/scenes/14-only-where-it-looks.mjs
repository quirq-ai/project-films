// 14 · What it can't see. The agent is done and its window dark. A sign put in the window by hand
// leaves no line in the log, so no note. A light in a house outside the square: the lens never turns
// there. Then the article's own count as 178 dots, three rows: two of them are outside.
import { withKit } from "./_motion.mjs";
import { LOG, NIGHT, nightCss, stage } from "./_night.mjs";

// 178 runs in three rows of 60: 123 in folders nobody looks at, 55 where the watcher looks
const ALL = 178, OUT = 123, COLS = 60, P = 27, DX = 118 + 11, DY = 690;
const DOTS = Array.from({ length: ALL }, (_, i) => {
  const r = Math.floor(i / COLS), c = i % COLS, seen = r === 2 && c < ALL - OUT;
  return `<circle class="${seen ? "in" : "out"}" cx="${DX + c * P}" cy="${DY + r * 32}" r="9"/>`;
}).join("");
/** A loop drawn by hand round the house outside. */
const LOOP = Array.from({ length: 34 }, (_, i) => { const a = 2.4 + (i / 33) * Math.PI * 2.12, g = 1 + i * 0.002; return `${i ? "L" : "M"}${(318 + 79 * g * Math.cos(a)).toFixed(1)} ${(339 + 80 * g * Math.sin(a)).toFixed(1)}`; }).join("");

export default {
  id: "14",
  css: `${nightCss("#s14")}
#s14 .nb .rw, #s14 .ff .rw { height: ${NIGHT.ROW * 6}px; overflow: hidden; }
#s14 .sign { position: absolute; left: 1112px; top: 500px; padding: 13px 22px 14px; background: var(--surface); border: 1.8px solid var(--ink); transform: rotate(-2deg); }
#s14 .sign i { display: block; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s14 .sign span { display: block; margin-bottom: 10px; font: 400 18px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s14 .over .ld { stroke: var(--ink2); stroke-width: 1.6; }
#s14 .oth { left: 112px; top: 306px; line-height: 1.15; color: var(--ink); text-align: right; width: 116px; font-size: 26px; }
#s14 .dots { position: absolute; inset: 0; width: 1920px; height: 1080px; }
#s14 .dots circle { stroke-width: 1.8; stroke-dasharray: none; }
#s14 .dots .out { stroke: var(--ink); fill: color-mix(in oklab, var(--ink) calc(var(--o, 0) * 100%), var(--bg)); }
#s14 .dots .in { stroke: color-mix(in oklab, var(--link) calc(var(--n, 0) * 100%), var(--ink)); fill: color-mix(in oklab, var(--link) calc(var(--n, 0) * 100%), var(--bg)); }
#s14 .key { position: absolute; top: 788px; display: flex; align-items: center; gap: 14px; font: 500 22px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s14 .key u { width: 18px; height: 18px; border-radius: 50%; background: var(--ink); text-decoration: none; }
#s14 .key.b { color: var(--link); }
#s14 .key.b u { background: var(--link); }`,
  html(ctx) {
    return `${ctx.fig(10, "LOCAL RUN, THEN THE ARTICLE'S COUNT")}
<div class="ttl" id="s14-ttl">It sees only where it looks</div>
${stage(ctx, "s14", { bells: false, next: true, more: `<path class="ld" id="s14-ld" pathLength="100" d="M1424 530C1440 530 1452 524 1468 512"/><path class="lp" id="s14-lp" pathLength="100" d="${LOOP}"/>` })}
<div class="sign" id="s14-sign"><span>sign.txt, BY HAND</span><i>Closed on Monday.</i></div>
<div class="say oth" id="s14-oth">some other<br>folder</div>
<svg class="dots" id="s14-dots" viewBox="0 0 1920 1080">${DOTS}</svg>
<div class="key" id="s14-k0" style="left:118px"><u></u>123 IN SOME OTHER FOLDER</div>
<div class="key b" id="s14-k1" style="left:610px"><u></u>55 WHERE THE WATCHER LOOKS</div>
<div class="sm" id="s14-src" style="left:118px;top:636px">MEASURED FOR THE ARTICLE, AUG 2026: 123 OF 178</div>
<div class="sm" id="s14-hlp" style="left:118px;top:838px">171 OF THE 178 WERE HELPERS OTHER AGENTS HAD STARTED</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const sq = $("#s14-sq"), hand = w("hand") - 0.35, line = w("log") - 0.1, start = w("Start"), agent = w("agent") - 0.1, count = w("count") - 0.45, two = w("two"), three = w("three");
    k.rise($("#s14-ttl"), S + 0.1, { y: 14, dur: 0.5 });
    H.run((t) => {
      H.look(sq, 126 + 360 * t, 1);
      sq.style.setProperty("--lit", (1 - H.s01(t, 0.1, 0.7)).toFixed(3));
      sq.style.setProperty("--away", H.s01(t, agent, agent + 0.3).toFixed(3));
    });
    // both papers move up a row: an empty one waits in each
    const rows = $$("#s14-log .r").concat($$("#s14-nb .r"));
    tl.fromTo(rows, { y: 0 }, { y: -G.ROW, duration: 0.5, ease: "power2.inOut" }, S + 0.5);
    tl.fromTo($("#s14-bmk"), { y: 5 * G.ROW }, { y: 4 * G.ROW, duration: 0.5, ease: "power2.inOut" }, S + 0.5);
    tl.set([$("#s14-e0"), $("#s14-e1")], { opacity: 0 }, S);
    // a sign in the window, written by hand
    tl.fromTo($("#s14-sign"), { opacity: 0, y: 14, rotation: -5 }, { opacity: 1, y: 0, rotation: -2, duration: 0.4, ease: "power3.out" }, S + hand);
    k.draw([$("#s14-ld")], S + hand + 0.3, 0.3, 0);
    H.to($("#s14-e0"), { opacity: 0 }, { opacity: 1 }, S + line, 0.3, "none");
    H.to($("#s14-e1"), { opacity: 0 }, { opacity: 1 }, S + line + 0.5, 0.3, "none");
    H.to([$("#s14-sign"), $("#s14-ld")], { opacity: 1 }, { opacity: 0 }, S + start + 0.1, 0.3, "none");
    // a light outside the square
    k.rise($("#s14-oth"), S + w("other") - 0.1, { y: 8, dur: 0.35 });
    k.draw([$("#s14-lp")], S + w("looks") - 0.1, 0.6, 0);
    // the article's count
    H.to([$("#s14-log"), $("#s14-nb"), $("#s14-bmk"), $("#s14-sq + .over .rib")], { opacity: 1 }, { opacity: 0 }, S + count, 0.35, "none");
    tl.fromTo($("#s14-dots"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.1, ease: "power1.inOut" }, S + count + 0.35);
    k.fade($("#s14-src"), S + count + 0.4, 0.4);
    k.fade($("#s14-hlp"), S + count + 1.4, 0.4);
    tl.fromTo($("#s14-dots"), { "--o": 0 }, { "--o": 1, duration: 0.5, ease: "power1.inOut" }, S + two - 0.15);
    k.rise($("#s14-k0"), S + two - 0.1, { y: 8, dur: 0.35 });
    tl.fromTo($("#s14-dots"), { "--n": 0 }, { "--n": 1, duration: 0.4, ease: "power1.inOut" }, S + three - 0.15);
    k.rise($("#s14-k1"), S + three - 0.1, { y: 8, dur: 0.35 });
  }, { ROW: NIGHT.ROW, LX: LOG.x }),
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("hand") - 0.35, vol: 0.2 }, { name: "tick", at: ctx.word("agent") - 0.1, vol: 0.2 }, { name: "tick", at: ctx.word("two") - 0.1, vol: 0.2 }, { name: "tick", at: ctx.word("three") - 0.1, vol: 0.2 }];
  },
};
