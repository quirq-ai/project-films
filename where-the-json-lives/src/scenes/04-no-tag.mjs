// 04 Nobody knows the tag. The slip has no tag on it, and the drawers have only names. So the view
// pulls back from this corner to the whole wall, and every one of the 20,000 is opened, for eight.
import { D, HOME, front } from "../../assets/plates/src/close-geo.mjs";
import { FW, FX, FY, hanging, homeFront, slip, slipCss } from "./_close-wall.mjs";
import { at, base, own } from "./_mount.mjs";
import { TIMED, pins, roomCss, wall } from "./_room.mjs";

// Pulling back from the corner (33.5 times as large) to the wall at 1.25: one zoom about one point
// of the screen, so that drawer 1042 is the same drawer all the way (see wall-geo and close-geo).
export const Z = 1.25, TX = 25, TY = -4, K = D.k / Z, OX = 327.4, OY = 255.8;
const names = Array.from({ length: D.rows }, (_, r) => Array.from({ length: D.cols - 1 }, (_, c) => { const [x, y, w] = front(c, r); return `<path class="a dr" pathLength="100" d="M${x + w / 2 - 50} ${y + 48}H${x + w / 2 + 50}"/>`; }).join("")).join("");

export default {
  id: "04",
  css: `${base("#s04")}${slipCss("#s04")}${roomCss("#s04")}
#s04-a, #s04-b { transform-origin: ${OX}px ${OY}px; }
#s04-bi { transform-origin: 0 0; transform: translate(${TX}px, ${TY}px) scale(${Z}); }
#s04 .win { clip-path: inset(184px 47px 198px 47px); }
#s04 .K-counter, #s04 .K-counterx, #s04 .K-line { display: none; }
#s04 .K-in { opacity: 0; }`,
  html(ctx) {
    return `<div class="win"><div class="pw" id="s04-a">${own(ctx.plate("drawers"), "04a")}<svg class="over" viewBox="0 0 1920 1080">${hanging("s04")}${homeFront("s04")}<g id="s04-us" stroke-width="3">${names}</g></svg></div>
<div class="pw" id="s04-b"><div class="pw" id="s04-bi">${wall(ctx, "04")}${pins("s04")}</div></div></div>
${slip("s04-s", 1318, 214, 406, "WHAT DO YOU KNOW?", [["tag", "?"], ["what", "umbrella"], ["colour", "blue"]])}
${ctx.fig(1, `LOCAL RUN · PYTHON 3.13.0 · ${TIMED}`)}
<div class="lab" id="s04-got" ${at(147, 846)}>20,000 OPENED, TO FIND 8 BLUE UMBRELLAS</div>
<div class="note r" id="s04-ex" ${at(1072, 840, 700)}>Unless it keeps a list of its own. Then it is becoming a database.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => k.$(s, el), $$ = (s) => k.$$(s, el), w = (x, n) => k.word(seg, x, n), off = { immediateRender: false };
    const K = 26.8, knows = w("knows", 1), names = w("names"), so = w("so"), open = w("open");
    k.drawPlate($("#s04-a"), S - 0.5, 1.5, { lbl: 0.35, lblSpan: 0.3, mainSpread: 0.5, detSpread: 0.4 });
    k.fade($("#s04-a .K-names"), S + 0.05, 0.4);
    k.fade([$("#s04-umb"), $("#s04-tag"), $("#s04-fr")], S + 0.05, 0.4);
    k.fade($(".fig"), S + 0.1, 0.5);
    // the slip: what the owner can say
    k.rise($("#s04-s"), S + 0.25, { y: 26, dur: 0.5 });
    const write = (id, t, d) => tl.fromTo($(id), { clipPath: "inset(-10px 100% -10px 0)" }, { clipPath: "inset(-10px -10px -10px 0)", duration: d, ease: "power1.inOut" }, t);
    write("#s04-s-v1", w("umbrella") - 0.05, 0.55);
    write("#s04-s-v0", w("tag"), 0.25);
    write("#s04-s-v2", w("blue") - 0.05, 0.4);
    tl.fromTo($("#s04-tag"), { scale: 1 }, { scale: 1.12, duration: 0.3, ease: "power2.out", transformOrigin: "50% 0%", yoyo: true, repeat: 1, ...off }, w("its", 0));
    // a folder knows only the names
    tl.fromTo([$("#s04-a .L-main"), $("#s04-a .L-det"), $("#s04-umb"), $("#s04-tag"), $("#s04-a .K-hook")], { opacity: 1 }, { opacity: 0.26, duration: 0.5, ease: "none", ...off }, knows);
    tl.fromTo($$("#s04-fr > path"), { opacity: 1 }, { opacity: 0.26, duration: 0.5, ease: "none", ...off }, knows);
    k.draw($$("#s04-us path"), names - 0.25, 0.28, 0.8, "power2.out");
    // pulling back
    const z0 = so + 0.1, zd = open - z0 - 0.06;
    const sm = (p) => p * p * (3 - 2 * p), eB = (p) => (K - Math.pow(K, 1 - sm(p))) / (K - 1), eA = (p) => (1 - Math.pow(K, -sm(p))) / (1 - 1 / K);
    tl.fromTo($("#s04-s"), { opacity: 1, x: 0 }, { opacity: 0, x: 60, duration: 0.35, ease: "power2.in", ...off }, z0 - 0.15);
    tl.fromTo($("#s04-b"), { scale: K }, { scale: 1, duration: zd, ease: eB }, z0);
    tl.fromTo($("#s04-a"), { scale: 1 }, { scale: 1 / K, duration: zd, ease: eA }, z0);
    tl.fromTo($("#s04-b"), { opacity: 0 }, { opacity: 1, duration: zd * 0.2, ease: "none" }, z0 + zd * 0.3);
    tl.fromTo($("#s04-a"), { opacity: 1 }, { opacity: 0, duration: zd * 0.2, ease: "none", ...off }, z0 + zd * 0.38);
    // every drawer, in order of their tags, and the count on the same clock
    const D = 2.15, pinAt = [349, 1042, 1158, 9304, 9444, 16064, 16570, 17031];
    k.counter(S, "RECORDS READ", 0, 0.01);
    $$("#s04-b .K-open g").forEach((g, i) => {
      tl.fromTo(g.firstElementChild, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: D / 20, ease: "none" }, open + (i * D) / 20);
      k.counter(open + (i * D) / 20, "RECORDS READ", (i + 1) * 1000, D / 20);
    });
    pinAt.forEach((t, i) => { const p = $(`#s04-p${i}`), o = p.dataset.o; tl.fromTo(p, { scale: 0.3, opacity: 0, svgOrigin: o }, { scale: 1, opacity: 1, svgOrigin: o, duration: 0.45, ease: "back.out(1.7)" }, open + (D * t) / 20000 + (i === 1 || i === 2 ? 0.08 * i : 0)); });
    k.rise($("#s04-got"), w("twenty"), { y: 10, dur: 0.5 });
    k.rise($("#s04-ex"), w("open") + 0.2, { y: 10, dur: 0.5 });
  },
  sfx: (ctx) => [{ name: "pencil", at: ctx.word("umbrella"), vol: 0.2 }, { name: "pencil", at: ctx.word("blue"), vol: 0.2 }, { name: "whoosh", at: ctx.word("so") + 0.1, vol: 0.2 }, { name: "keys", at: ctx.word("open"), vol: 0.28 }, { name: "keys", at: ctx.word("open") + 1.1, vol: 0.24 }],
};
