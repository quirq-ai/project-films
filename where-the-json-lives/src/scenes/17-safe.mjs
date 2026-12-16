// 17 Papers in a fireproof safe. Back at our own counter. The code says that its author gives up the
// copyright; everyone who wrote a part of it signed the release; the papers go into the safe. The
// three texts are quoted from SQLite's own pages and source (FACTS.md, frame 17). The signatures
// are scribbles, not anybody's.
import { at, base } from "./_mount.mjs";
import { grille, nightCss } from "./_night.mjs";
import { nameplate, roomCss, wall } from "./_room.mjs";
import { safeBody, safeCss, safeDoor, safeInner } from "./_safe.mjs";

const CODE = ["/*", "** 2001 September 15", "**", "** The author disclaims copyright to this source code.  In place of", "** a legal notice, here is a blessing:", "**", "**    May you do good and not evil.", "**    May you find forgiveness for yourself and forgive others.", "**    May you share freely, never taking more than you give."];
const PX = 180, PY = 232, PW = 880, PH = 420;
const over = (inner) => `<svg class="over" viewBox="0 0 1920 1080">${inner}</svg>`;
const SIG = "M0 10C10 -22 22 -26 18 -4C15 14 4 20 8 4C14 -16 34 -12 30 2C28 12 40 8 46 -2C52 -12 58 -8 54 2C52 10 64 8 70 -2C76 -14 84 -24 80 -4C78 8 88 8 96 -2C104 -12 110 -6 104 4C120 8 150 -6 196 -2M62 -16L92 -20";
export default {
  id: "17",
  css: `${base("#s17")}${roomCss("#s17")}${nightCss("#s17")}${safeCss("#s17")}
#s17 .K-open, #s17 .K-line { display: none; }
#s17 #s17-room { opacity: .5; }
#s17 #s17-c { left: 142px; top: 232px; width: 884px; height: 356px; }
#s17 .cl { position: absolute; left: 26px; white-space: pre; font: 400 20.5px/35px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); }
#s17 #s17-cu { position: absolute; left: 63px; top: 151px; width: 627px; height: 3px; background: var(--ink); transform-origin: 0 50%; }
#s17 #s17-pc { position: absolute; inset: 0; clip-path: inset(0 0 390px 0); }
#s17 #s17-ps { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: ${PX}px ${PY}px; }
#s17 .rel { left: ${PX}px; top: ${PY}px; width: ${PW}px; height: ${PH}px; }
#s17 .rel .h { position: absolute; left: 44px; top: 30px; font: 500 17px/1.5 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--muted); white-space: nowrap; }
#s17 .rel .t { position: absolute; left: 44px; top: 76px; font: var(--serif-w) 41px/1.34 var(--serif); color: var(--ink); white-space: nowrap; }
#s17 .rel .t i { font-style: normal; position: relative; } #s17 #s17-pu { position: absolute; left: 0; right: 0; bottom: 1px; height: 3px; background: var(--ink); transform-origin: 0 50%; }
#s17 .rel .f { position: absolute; top: 356px; font: 400 23px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s17 .rel .ln { position: absolute; top: 380px; height: 1.6px; background: var(--ink2); }
#s17 #s17-m b { font-weight: inherit; font-style: normal; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--muted); display: block; margin-top: 9px; }`,
  html(ctx) {
    const sheet = (i) => `<div class="paper rel" id="s17-r${i}">${i ? "" : `<div class="h">COPYRIGHT RELEASE FOR CONTRIBUTIONS TO SQLITE</div><div class="t">“<i>I dedicate to the public domain<span id="s17-pu"></span></i> any and all<br>copyright interest in the SQLite software”</div>`}<div class="f" style="left:44px">Signature:</div><div class="ln" style="left:150px;width:290px"></div><div class="f" style="left:486px">Date:</div><div class="ln" style="left:546px;width:208px"></div></div>`;
    return `<div class="pw" id="s17-room">${wall(ctx, "17")}${over(grille("s17"))}</div>
${nameplate("s17", "SQLite", "A DATABASE, IN ONE FILE")}
<div id="s17-code"><div class="tab" ${at(142, 196)}>src/main.c, in SQLite</div><div class="paper" id="s17-c">${CODE.map((t, i) => `<div class="cl" style="top:${18 + i * 35}px">${t.replace("/*", "&#47;*")}</div>`).join("")}<div id="s17-cu"></div></div></div>
${over(safeBody("s17-sb"))}
<div id="s17-pc"><div id="s17-ps">${sheet(2)}${sheet(1)}${sheet(0)}<svg class="over" viewBox="0 0 1920 1080"><path class="dr" id="s17-sig" pathLength="100" stroke-width="3" d="${SIG}" transform="translate(${PX + 196} ${PY + 366}) scale(1.05)"/></svg></div></div>
${over(safeInner("s17-si") + safeDoor("s17-sd"))}
<div class="own"><div class="q" id="s17-own">Owned by nobody</div><div class="sm" id="s17-m">“originals of those signed affidavits<br>are stored in a firesafe”<b>SQLITE.ORG/COPYRIGHT.HTML</b></div></div>
${ctx.fig(12, "FROM THE SOURCE · SQLITE 3.47.0, AND SQLITE.ORG · THE SIGNATURE IS A DRAWING")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => k.$(s, el), w = (x, n) => k.word(seg, x, n), off = { immediateRender: false };
    const nob = w("nobody"), lite = w("SQLite's"), ever = w("everyone"), sig = w("signed"), give = w("giving"), away = w("away"), pap = w("papers"), safe = w("safe");
    k.fade($(".fig"), S + 0.1, 0.5);
    const hinge = "1648 462", swing = safe - 0.6;
    tl.fromTo($("#s17-sd"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    tl.fromTo($("#s17-si"), { scaleX: -0.36, svgOrigin: hinge }, { scaleX: -0.36, svgOrigin: hinge, duration: 0.01 }, S);
    k.rise($("#s17-own"), nob - 0.1, { y: 20, dur: 0.5 });
    k.rise($("#s17-code"), S + 0.2, { y: 34, dur: 0.6 });
    tl.fromTo($("#s17-cu"), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power1.inOut" }, lite - 0.1);
    // everyone who wrote it, a paper each
    tl.fromTo($("#s17-code"), { opacity: 1 }, { opacity: 0.45, duration: 0.5, ease: "none", ...off }, ever - 0.1);
    for (const [i, x, y, r] of [[2, 26, -20, 2.2], [1, 13, -10, 1.1], [0, 0, 0, 0]]) tl.fromTo($(`#s17-r${i}`), { x: x - 40, y: y + 490, rotation: r - 3 }, { x, y, rotation: r, duration: 0.7, ease: "power3.out" }, ever - 0.2 + (2 - i) * 0.16);
    k.draw([$("#s17-sig")], sig - 0.05, 0.75, 0, "power1.inOut");
    tl.fromTo($("#s17-pu"), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power1.inOut" }, give);
    k.fade($("#s17-m"), away, 0.45);
    // into the safe, and shut
    tl.fromTo($("#s17-ps"), { x: 0, y: 0, scale: 1 }, { x: 1173, y: 170, scale: 0.27, duration: 0.95, ease: "power3.inOut" }, pap - 0.1);
    tl.fromTo($("#s17-code"), { opacity: 0.45 }, { opacity: 1, duration: 0.5, ease: "none", ...off }, pap + 0.5);
    tl.fromTo($("#s17-si"), { scaleX: -0.36, svgOrigin: hinge }, { scaleX: -0.01, svgOrigin: hinge, duration: 0.32, ease: "power2.in", ...off }, swing);
    tl.fromTo($("#s17-si"), { opacity: 1 }, { opacity: 0, duration: 0.01, ...off }, swing + 0.32);
    tl.fromTo($("#s17-sd"), { opacity: 0 }, { opacity: 1, duration: 0.01, ...off }, swing + 0.32);
    tl.fromTo($("#s17-sd"), { scaleX: 0.01, svgOrigin: hinge }, { scaleX: 1, svgOrigin: hinge, duration: 0.28, ease: "sine.out", ...off }, swing + 0.32);
    tl.fromTo($("#s17-sdw"), { rotation: 0, svgOrigin: "1508 462" }, { rotation: 216, svgOrigin: "1508 462", duration: 0.75, ease: "power2.inOut" }, safe + 0.1);
  },
  sfx: (ctx) => [{ name: "page", at: ctx.word("everyone") - 0.1, vol: 0.2 }, { name: "pencil", at: ctx.word("signed"), vol: 0.28 }, { name: "whoosh", at: ctx.word("papers"), vol: 0.14 }, { name: "lock", at: ctx.word("safe") + 0.04, vol: 0.4 }],
};
