// 18 · Nobody starts it for you. The lantern goes out on the first word and hangs dark over four
// files that stay. On the ledger's place lie the portal's own words, read from its source; the
// lantern is lit again on "by hand".
import { BOOK, MODEL, quay, stageCss } from "./_stage.mjs";
import { HOME, STOPS, lamp, lampCss, rail } from "./_lamp.mjs";

export default {
  id: "18",
  css: `${stageCss("#s18")}${lampCss("#s18")}
#s18 .page { position: absolute; left: ${BOOK.x}px; top: ${BOOK.y}px; width: ${BOOK.w}px; height: ${BOOK.h}px; background: var(--surface); }
#s18 .plate-ledger .L-det { display: none; }
#s18 .src { position: absolute; left: ${BOOK.x}px; white-space: nowrap; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink); }
#s18 .qt { position: absolute; font: var(--display-w) 58px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s18 .why { position: absolute; left: 1124px; font: italic var(--serif-w) 30px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s18 .ru { position: absolute; left: 1124px; width: 654px; height: 1.5px; background: var(--line); }
#s18 .fl { position: absolute; left: 1124px; top: 734px; font: 400 16px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s18 .sl0 { position: absolute; left: 1612px; top: 420px; width: 120px; height: 3px; background: var(--con); }
#s18 .stay { position: absolute; left: 470px; top: 486px; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    return `${ctx.fig(15, MODEL)}
<div class="ttl">Nobody starts it for you</div>
${quay(ctx, "s18", { has: "4 files + 8 links of 71 bytes" })}
${rail(ctx, "s18")}
<div class="stay" id="s18-stay">so the files stay</div>
<div class="src" id="s18-src" style="top:300px">THE PORTAL'S OWN WORDS, READ FROM ITS SOURCE</div>
<div class="page" id="s18-page"></div><div class="st" id="s18-book">${ctx.plate("ledger")}</div>
<div class="qt" id="s18-q0" style="left:1122px;top:372px">“Schedule to GC”</div><div class="sl0" id="s18-slot"></div>
<div class="qt" id="s18-q1" style="left:1600px;top:372px">“None”</div>
<div class="why" id="s18-w1" style="top:444px">a new Harbor has no schedule</div>
<div class="why" id="s18-w3" style="top:482px">until an administrator sets one,</div>
<div class="ru" id="s18-ru" style="top:536px"></div>
<div class="qt" id="s18-q2" style="left:1122px;top:566px">“GC NOW”</div>
<div class="why" id="s18-w2" style="top:638px">or runs it by hand, with this button</div>
<div class="fl" id="s18-fl">Harbor v2.16.0 · en-us-lang.json, lines 1224, 1237, 1238</div>
${lamp(ctx, "s18")}
<i id="s18-cue" hidden data-home="${HOME}" data-first="${STOPS[0]}"></i>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const lit = [$("#s18-glow"), $("#s18-lamp .K-flame")], home = Number($("#s18-cue").dataset.home);
    tl.fromTo($("#s18-lamp"), { x: home }, { x: home, duration: 0.01 }, S);
    k.rise($(".ttl"), S + 0.05, { y: 16, dur: 0.5 });
    k.fade($("#s18-page"), S, 0.3);
    k.drawPlate($("#s18-book"), S, 1.0, { mainSpread: 0.3 });
    k.fade([$("#s18-src"), $("#s18-fl")], S + 0.4, 0.4);
    tl.fromTo(lit, { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none" }, w("nobody") - 0.05);
    k.fade($("#s18-q0"), w("starts") + 0.4, 0.4);
    k.fade([$("#s18-slot"), $("#s18-ru")], w("starts") + 0.4, 0.4);
    tl.fromTo($("#s18-slot"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, w("no") - 0.15);
    k.rise($("#s18-q1"), w("no") - 0.1, { y: 12, dur: 0.4 });
    k.rise($("#s18-w1"), w("schedule"), { y: 8, dur: 0.4 });
    k.rise($("#s18-stay"), w("files") - 0.05, { y: 10, dur: 0.45 });
    k.rise($("#s18-w3"), w("administrator") - 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s18-q2"), w("runs") - 0.1, { y: 12, dur: 0.4 });
    k.rise($("#s18-w2"), w("by") - 0.1, { y: 8, dur: 0.35 });
    tl.fromTo(lit, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "none", immediateRender: false }, w("hand") - 0.05);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("nobody"), vol: 0.22 }, { name: "page", at: ctx.word("no") - 0.1, vol: 0.18 }, { name: "bell", at: ctx.word("hand"), vol: 0.16 }];
  },
};
