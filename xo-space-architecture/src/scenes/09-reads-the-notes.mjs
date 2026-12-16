// 09 · The screen is drawn from the notes. Left: the agent in its shop, and the watcher's notes under
// it. Right: the real page. Nothing goes from the page to the agent. Three notes are tied to the rows
// they make. Then two lists side by side: what runs on a computer, and who is at work in the projects.
// Last, a line we wrote in the notes ourselves turns up on the page, for a file that never was.
import { withKit } from "./_motion.mjs";
import { clip, list, listCss, notes, paperCss, PROGRAMS } from "./_papers.mjs";
import { NOTES } from "./_lines.mjs";

const NB = { x: 118, y: 608, w: 642, h: 244 };
const PG = { x: 846, y: 274, w: 956, h: 606, s: 1.55, sx: 236, sy: 394 };
const row = (i) => NB.y + 46 + i * 38 + 20; // the middle of a note, on the screen
const onPage = (y) => PG.y + (y - PG.sy) * PG.s; // a height on the page, on the screen
const DOT = PG.x + (258 - PG.sx) * PG.s;
/** A wire from a note to the row it makes: along, up or down in a lane of its own, and along. */
const wire = (a, lane, b, r = 14) => { const d = b > a ? 1 : -1, x0 = NB.x + NB.w; return `M${x0} ${a}H${lane - r}Q${lane} ${a} ${lane} ${a + d * r}V${b - d * r}Q${lane} ${b} ${lane + r} ${b}H${DOT}`; };
const WIRES = [[0, 784, 721], [1, 803, 623], [3, 822, 426]].map(([i, lane, y]) => wire(row(i), lane, onPage(y)));
// where the page's rows begin when the list of who is at work stands above them, closed and then open
const BAR = 42, SHUT = 82, OPEN = 130, GAP = 14, LOW = [SHUT, OPEN].map((h) => PG.y + BAR + h + GAP), END = PG.y + PG.h;
const FORGED = wire(row(4), 803, LOW[1] + (426 - PG.sy) * PG.s);
const note = (n) => `<i>${n.t}</i><b>${n.type}</b><span>${n.path}</span>`;

export default {
  id: "09",
  css: `${paperCss("#s09")}${listCss("#s09")}
#s09 svg .in { fill: color-mix(in oklab, var(--ink) 5%, var(--bg)); }
#s09 svg .f { fill: color-mix(in oklab, var(--ink) 3%, var(--bg)); }
#s09 svg .s { fill: color-mix(in oklab, var(--ink) 13%, var(--bg)); }
#s09 svg .r { fill: color-mix(in oklab, var(--ink) 8%, var(--bg)); }
#s09 svg .g { fill: color-mix(in oklab, var(--ink) 9%, var(--bg)); }
#s09 svg .k { fill: color-mix(in oklab, var(--ink) 24%, var(--bg)); }
#s09 svg .t { fill: color-mix(in oklab, var(--ink) 30%, var(--bg)); }
#s09 svg .p { fill: var(--surface); }
#s09 .ttl { position: absolute; left: 118px; top: 194px; font: var(--display-w) 56px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s09 .sm { position: absolute; font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s09 .say { position: absolute; font: italic var(--serif-w) 31px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s09 .shop { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 127px 284px; transform: translate(-9px, 4px) scale(0.53); }
#s09 .shop svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#s09 .nb .r i { font-style: normal; color: var(--ink2); font-weight: 400; }
#s09 .nb .r b { font-weight: 500; width: 190px; }
#s09 .nb .r { --m: 0; background: color-mix(in oklab, var(--link) calc(var(--m) * 17%), transparent); }
#s09 #s09-nb-r4 { color: var(--ink); }
#s09 .wires { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
#s09 .wires path { fill: none; stroke: var(--link); stroke-width: 2.6; stroke-dasharray: 100 110; stroke-linecap: round; }
#s09 .wires .no { stroke: var(--ink2); stroke-width: 2; }
#s09 .wires circle { fill: var(--surface); stroke: var(--link); stroke-width: 2.6; }
#s09 .files { position: absolute; left: 512px; top: 330px; width: 248px; }
#s09 .files div { height: 46px; border-bottom: 1.6px solid var(--con); font: 500 23px/46px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s09 .files .hd { font-size: 18px; font-weight: 400; letter-spacing: 1px; color: var(--ink2); height: 34px; line-height: 30px; }
#s09 .files .gap { border-bottom-style: dashed; border-bottom-color: var(--ink2); }
#s09 .tp { position: absolute; left: ${PG.x}px; top: ${PG.y}px; width: ${PG.w}px; }
#s09 .tp .rl { left: 0; top: 0; width: 100%; height: ${BAR}px; }
#s09 .cl .mk.ink { background: color-mix(in oklab, var(--ink) 10%, transparent); border-left-color: var(--ink); }
#s09 .wires .we { stroke: var(--ink); }
#s09 .wires circle.we { stroke: var(--ink); }`,
  html(ctx) {
    return `${ctx.fig(6, "LOCAL RUN")}
<div class="ttl" id="s09-ttl">The screen reads the notes</div>
<div class="shop" id="s09-shop">${ctx.plate("inside").replace(/<g class="K K-front"[\s\S]*?\n<\/g>/, "")}</div>
<div class="say" style="left:512px;top:330px" id="s09-ag">the agent,<br>at work</div>
<div class="say" style="left:512px;top:486px" id="s09-no">never asked</div>
${list("s09-os", { x: 118, y: 290, w: 642, h: 236, head: "YOUR COMPUTER: WHAT'S RUNNING · EXAMPLE", rows: PROGRAMS })}
<div class="files" id="s09-files"><div class="hd">IN THE FOLDER</div><div>menu.html</div><div>style.css</div><div class="gap"></div></div>
${notes("s09-nb", { ...NB, head: "THE WATCHER'S NOTES", rows: [...NOTES.slice(0, 4).map(note), `<i>05:00:29</i><b>file.created</b><span>never-existed.html</span>`] })}
<div class="sm" style="left:${PG.x}px;top:244px" id="s09-pl">THE SCREEN: THE APP'S ACTIVITY PAGE</div>
<div class="sm" style="right:118px;top:244px" id="s09-pe">IT LOOKS AGAIN EVERY 30 SECONDS</div>
<div class="tp" id="s09-tp"><div class="rl"><div class="rh">YOUR PROJECTS: WHO'S AT WORK</div></div>
${clip(ctx, "s09-top", { x: 0, y: BAR, w: PG.w, h: SHUT, s: PG.s, sx: PG.sx, sy: 297, src: ["again-day-open", "again-day"], inner: `<div class="mk" id="s09-kt" style="left:245px;top:354px;width:220px;height:25px"></div>` })}</div>
${clip(ctx, "s09-pg", { ...PG, src: ["again-forged", "again-day"], inner: `<div class="mk" id="s09-k0" style="left:268px;top:708px;width:174px;height:26px"></div><div class="mk" id="s09-k1" style="left:268px;top:609px;width:152px;height:50px"></div><div class="mk" id="s09-k3" style="left:268px;top:412px;width:144px;height:50px"></div><div class="mk ink" id="s09-kf" style="left:268px;top:412px;width:152px;height:50px"></div>` })}
<svg class="wires" viewBox="0 0 1920 1080"><path class="no" id="s09-ask" pathLength="100" d="M${PG.x - 8} 452H452"/><g id="s09-x"><path class="no" pathLength="100" d="M626 434L662 470"/><path class="no" pathLength="100" d="M662 434L626 470"/></g>${WIRES.map((d, i) => `<path id="s09-w${i}" pathLength="100" d="${d}"/>`).join("")}${[721, 623, 426].map((y, i) => `<circle id="s09-c${i}" cx="${DOT.toFixed(1)}" cy="${onPage(y).toFixed(1)}" r="8"/>`).join("")}<path class="we" id="s09-wf" pathLength="100" d="${FORGED}"/><circle class="we" id="s09-cf" cx="${DOT.toFixed(1)}" cy="${(LOW[1] + (426 - PG.sy) * PG.s).toFixed(1)}" r="8"/></svg>
<div class="sm" id="s09-we" style="left:166px;top:${NB.y + NB.h + 10}px;color:var(--ink);font-weight:500">WE WROTE THIS LINE OURSELVES</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const ask = w("asks") - 0.25, rd = w("reads") - 0.1, co = w("computer") - 0.15, pr = w("projects") - 0.4, too = w("too") - 0.15, us = w("own") + 0.25;
    const wash = (i, at, v) => H.to($("#s09-nb-r" + i), { "--m": v ? 0 : 1 }, { "--m": v }, S + at, 0.25, "none");
    const gone = (els, at, dur) => H.to(els, { opacity: 1 }, { opacity: 0 }, S + at, dur || 0.25, "none");
    k.rise($("#s09-ttl"), S + 0.1, { y: 14, dur: 0.5 });
    // the agent in its shop, the notes, the page
    const shop = $("#s09-shop"), pg = $("#s09-pg");
    tl.fromTo(shop, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.1);
    k.draw($$("#s09-shop .K-shell path, #s09-shop .K-room path, #s09-shop .K-paper path"), S + 0.1, 0.8, 0.5);
    k.rise($("#s09-ag"), S + 0.6, { y: 10, dur: 0.4 });
    tl.fromTo($("#s09-nb"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.15);
    tl.fromTo([pg, $("#s09-pl")], { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, S + 0.35);
    [0, 1, 2, 3].forEach((i) => { wash(i, w("all") - 0.1 + i * 0.1, 1); wash(i, 2.15, 0); });
    // the agent is never asked
    k.draw([$("#s09-ask")], S + ask, 0.6, 0);
    k.draw($$("#s09-x path"), S + w("anything") - 0.1, 0.2, 0.4);
    k.rise($("#s09-no"), S + w("anything") - 0.05, { y: 8, dur: 0.35 });
    gone([$("#s09-ask"), $("#s09-x"), $("#s09-no")], rd + 1.4);
    H.to([shop, $("#s09-ag")], { opacity: 1 }, { opacity: 0.4 }, S + rd, 0.5, "none");
    k.fade($("#s09-pe"), S + rd + 0.1, 0.4);
    // each note makes a row
    [["started", 0, 0], ["made", 1, 1], ["changed", 3, 2]].forEach((a) => {
      const at = w(a[0]) - 0.2;
      wash(a[1], at, 1);
      k.draw([$("#s09-w" + a[2])], S + at, 0.5, 0);
      k.pop($("#s09-c" + a[2]), S + at + 0.4, { from: 0.3, dur: 0.3 });
      tl.fromTo($("#s09-k" + a[1]), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, S + at + 0.4);
    });
    // a computer's list, and the projects' own
    H.to([shop, $("#s09-ag")], { opacity: 0.4 }, { opacity: 0 }, S + co - 0.2, 0.25, "none");
    k.rise($("#s09-os"), S + co, { y: 16, dur: 0.45 });
    H.wipe($$("#s09-os .rr > *"), S + w("list") - 0.1, 0.35, 0.07);
    gone([0, 1, 2].flatMap((i) => [$("#s09-w" + i), $("#s09-c" + i)]).concat([0, 1, 3].map((i) => $("#s09-k" + i))), pr - 0.3);
    [0, 1, 3].forEach((i) => wash(i, pr - 0.3, 0));
    tl.fromTo($("#s09-tp"), { opacity: 0, y: -46 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + pr);
    H.to(pg, { top: G.TOP, height: G.END - G.TOP }, { top: G.LOW[0], height: G.END - G.LOW[0] }, S + pr, 0.5, "power3.inOut");
    H.to(pg, { top: G.LOW[0], height: G.END - G.LOW[0] }, { top: G.LOW[1], height: G.END - G.LOW[1] }, S + too, 0.35, "power2.out");
    tl.fromTo($("#s09-top"), { height: G.SHUT }, { height: G.OPEN, duration: 0.35, ease: "power2.out" }, S + too);
    tl.fromTo($("#s09-top-p1"), { opacity: 1 }, { opacity: 0, duration: 0.06, ease: "none" }, S + too);
    tl.fromTo($("#s09-kt"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + too + 0.4);
    // a line of our own, for a file that never was
    gone([$("#s09-os")], us, 0.25);
    gone([$("#s09-kt")], us, 0.25);
    H.to(shop, { opacity: 0 }, { opacity: 1 }, S + us + 0.1, 0.35, "none");
    k.rise($("#s09-files"), S + us + 0.15, { y: 10, dur: 0.4 });
    H.wipe($$("#s09-nb-r4 > *"), S + us + 0.35, 0.3, 0.2);
    k.rise($("#s09-we"), S + us + 0.5, { y: 8, dur: 0.35 });
    const dn = us + 1.05;
    k.draw([$("#s09-wf")], S + dn, 0.4, 0);
    k.pop($("#s09-cf"), S + dn + 0.75, { from: 0.3, dur: 0.3 });
    tl.fromTo($("#s09-pg-p0"), { y: -75 }, { y: 0, duration: 0.45, ease: "power2.inOut" }, S + dn + 0.3);
    tl.fromTo($("#s09-pg-p1"), { opacity: 1 }, { opacity: 0, duration: 0.06, ease: "none" }, S + dn + 0.28);
    tl.fromTo($("#s09-kf"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, S + dn + 0.75);
  }, { TOP: PG.y, END, LOW, SHUT, OPEN }),
  sfx(ctx) {
    return [...["started", "made", "changed"].map((x) => ({ name: "tick", at: ctx.word(x) - 0.1, vol: 0.18 })), { name: "page", at: ctx.word("projects") - 0.4, vol: 0.16 }, { name: "keys", at: ctx.word("own") + 0.6, vol: 0.2 }, { name: "tick", at: ctx.word("own") + 2.0, vol: 0.2 }];
  },
};
