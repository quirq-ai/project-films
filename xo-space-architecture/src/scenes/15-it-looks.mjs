// 15 · Day again, and the whole way in one picture: the tea shop, its log, the watcher's look, the
// note, the screen. Nobody in it says anything to anybody. The lens turns at its true pace. The film's
// question stands large once more, and its answer takes its place.
import { closeCss, closeHtml } from "./_close.mjs";
import { CUT, NOTES } from "./_lines.mjs";
import { withKit } from "./_motion.mjs";
import { clip, cutLine, listCss, log, notes, paperCss } from "./_papers.mjs";
import { small, square, squareCss } from "./_square.mjs";

const K = 0.66, X0 = 326.4, Y0 = 12;
const TOP = 488, HEAD = 38, ROW = 40, MID = TOP + HEAD + ROW / 2; // both papers, and the middle of their one line
const NB = { x: 208, y: TOP, w: 600, h: HEAD + ROW + 4 }, LOG = { x: 1112, y: TOP, w: 600, h: HEAD + ROW + 4 };
const SC = { x: 118, y: 196, w: 286, h: 190, s: 1.15, sx: 236, sy: 394 };
const last = NOTES[NOTES.length - 1];

export default {
  id: "15",
  css: `${squareCss("#s15")}${paperCss("#s15")}${listCss("#s15")}${closeCss("#s15")}
#s15 .nb .rw, #s15 .ff .rw { top: ${HEAD}px; }
#s15 .ph { top: 12px; }
#s15 .nb .r, #s15 .ff .r { height: ${ROW}px; box-sizing: border-box; }
#s15 .nb .r i, #s15 .ff .r i { font-style: normal; color: var(--ink2); font-weight: 400; }
#s15 .ff .r { font-size: 18px; gap: 12px; padding-left: 13px; background: none; }
#s15 .ff::before, #s15 .ff::after { background-size: 28px 41px; background-position: 0 1px; }
#s15 .way { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
#s15 .way path { fill: none; stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s15 .way .rib { fill: var(--surface); stroke: var(--ink); stroke-width: 1.6; stroke-dasharray: none; }
#s15 .big { position: absolute; left: 0; right: 0; top: 588px; text-align: center; font: var(--display-w) 78px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s15 .big span { display: inline-block; }
#s15 .big span + span { margin-left: 22px; color: var(--link); }
#s15 .lab { position: absolute; font: italic var(--serif-w) 29px/1 var(--serif); color: var(--ink2); white-space: nowrap; }`,
  html(ctx) {
    return `${square(ctx, "s15-sq", { style: `${small(K, X0, Y0)};--lit:0` })}
<svg class="way" viewBox="0 0 1920 1080"><path class="rib" d="M1431 431C1431 456 1424 468 1424 489H1456C1456 466 1448 458 1448 437Z"/></svg>
${log("s15-log", { ...LOG, head: "THE AGENT'S LOG, CUT", rows: [cutLine({ t: CUT.n5.t, cut: [CUT.n5.cut[0], CUT.n5.cut[1].replace("/tea-shop/", "")] })] })}
${notes("s15-nb", { ...NB, head: "THE WATCHER'S NOTES", rows: [`<i>${last.t}</i><b>${last.type}</b><span>${last.path}</span>`] })}
${clip(ctx, "s15-pg", { ...SC, src: "activity-night-linen", inner: `<div class="mk" id="s15-k" style="left:268px;top:412px;width:146px;height:50px"></div>` })}
<div class="lab" id="s15-ls" style="left:118px;top:158px">the screen</div>
<svg class="way" viewBox="0 0 1920 1080"><path id="s15-a" pathLength="100" d="M${LOG.x - 2} ${MID}H${1062}"/><path id="s15-b" pathLength="100" d="M858 ${MID}H${NB.x + NB.w + 2}"/><path id="s15-c" pathLength="100" d="M300 ${TOP - 2}V${SC.y + SC.h + 12}M288 ${SC.y + SC.h + 26}L300 ${SC.y + SC.h + 12}L312 ${SC.y + SC.h + 26}"/></svg>
<div class="lab" id="s15-lw" style="left:0;right:0;top:${MID - 15}px;text-align:center;color:var(--link)">the watcher</div>
<div class="big" id="s15-q" data-layout-allow-overlap>How does the screen know?</div>
<div class="big" id="s15-big"><span id="s15-b1">Nobody told it.</span> <span id="s15-b2">It looks.</span></div>
${closeHtml("s15")}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const sq = $("#s15-sq"), end = seg.voStart + seg.vo.duration, see = w("looks") - 0.15, wr = w("writes") - 0.15, out = w("sees") - 0.25;
    tl.fromTo(sq, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.05);
    // round and round, once a second: it passes the tea shop on "looks"
    H.run((t) => H.look(sq, 308.8 + 360 * (t - see - 0.2), H.s01(t, 0.2, 0.6)));
    tl.fromTo([$("#s15-pg"), $("#s15-ls")], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.3);
    tl.fromTo([$("#s15-log"), $("#s15-nb")], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.45);
    tl.fromTo($(".rib"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.75);
    H.wipe($$("#s15-log .r > *"), S + 0.85, 0.35, 0.15);
    k.rise($("#s15-q"), S + 0.3, { y: 20, dur: 0.5 });
    H.to($("#s15-q"), { opacity: 1 }, { opacity: 0 }, S + w("Nobody") - 0.38, 0.25, "none");
    k.pulseMeter(S + w("Nobody") - 0.1, 2.2);
    k.rise($("#s15-b1"), S + w("Nobody") - 0.1, { y: 20, dur: 0.6 });
    k.rise($("#s15-lw"), S + w("watcher") - 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s15-b2"), S + w("looks") - 0.1, { y: 20, dur: 0.6 });
    // what it sees goes into the notes, and from there to the screen
    k.draw([$("#s15-a")], S + w("once") + 0.1, 0.35, 0);
    k.draw([$("#s15-b")], S + wr, 0.3, 0);
    H.wipe($$("#s15-nb .r > *"), S + wr + 0.25, 0.3, 0.12);
    k.draw([$("#s15-c")], S + out, 0.5, 0);
    tl.fromTo($("#s15-k"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + out + 0.45);
    k.rise($("#s15-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s15-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s15-credit"), end + 0.8, { y: 12, dur: 0.8 });
  }),
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("writes") - 0.1, vol: 0.2 }, { name: "seal", at: ctx.word("sees") + 0.2, vol: 0.22 }];
  },
};
