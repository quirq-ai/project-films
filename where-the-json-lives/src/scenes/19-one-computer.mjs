// 19 One computer, one change at a time. The view draws back: the office has been on one computer all
// along, and changes to it go through the turnstile of 12 one by one. Then many computers ask for the
// same drawers; the drawers move to a server, under another program's name, and the three questions
// are put to that one too (lab/out-server.txt, and PostgreSQL's own FAQ).
import { disp, mono } from "../../assets/plates/src/ink.mjs";
import { at, base } from "./_mount.mjs";
import { nameplate, roomCss, wall } from "./_room.mjs";
import { SV, asking, computer, farCounter, farWall, server, townCss } from "./_town.mjs";
import { cabinet, rotor } from "./_turnstile.mjs";

const over = (inner, id = "") => `<svg class="over"${id ? ` id="${id}"` : ""} viewBox="0 0 1920 1080">${inner}</svg>`;
// the big computer, with the whole room on its screen at .56
const BIG = { x: 120, y: 222, w: 1044, h: 478, bz: 21, chin: 35, foot: 78 }, GROUND = 778;
// the row of small ones
const CX = [260, 610, 960, 1310, 1660], ROW = 530, SM = { w: 280, h: 128, bz: 6, chin: 10, foot: 21, W: 2 };
const scr = (cx) => [cx - 134, ROW + 6, 268, 112];
const QX = 1504, STEP = 108, SLIPS = ["1043", "349", "9304", "1158", "16064"];
const port = (i) => 760 + i * 100;
const QA = [["What will you ask?", "It needs the same list", "TRIED HERE, IN POSTGRESQL 15.3"], ["What can't you lose?", "2,000 of 2,000 changes kept", "TRIED HERE, TOLD ONLY WHAT TO CHANGE"], ["Who can take it away?", "No company controls it", "WIKI.POSTGRESQL.ORG, FAQ"]];
export default {
  id: "19",
  css: `${base("#s19")}${roomCss("#s19")}${townCss("#s19")}
#s19 .K-open, #s19 .K-line { display: none; }
#s19 #s19-cam, #s19 #s19-room { transform-origin: 0 0; }
#s19 #s19-room { transform: translate(103.8px, 154.5px) scale(.56); }
#s19 .qa { position: absolute; top: 726px; width: 540px; height: 150px; border-top: 1.8px solid var(--ink2); }
#s19 .qa .q { position: absolute; left: 0; top: 15px; font: italic var(--serif-w) 28px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s19 .qa .an { position: absolute; left: 0; top: 54px; font: var(--display-w) 48px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s19 .qa .ev { position: absolute; left: 0; top: 116px; font: 500 16px/1.4 "JetBrains Mono", monospace; letter-spacing: 1.2px; color: var(--muted); white-space: nowrap; }
#s19 .note b { font-weight: inherit; color: var(--ink); } #s19 .lab.s { font-size: 16px; letter-spacing: 1.6px; }`,
  html(ctx) {
    const [wx, wy, ww, wh] = SV.wall, [sx, sy, sw] = scr(960);
    return `<div class="win">
${over(`<path id="s19-g0" class="lt" stroke-width="1.6" d="M110 ${GROUND}H1810"/><path id="s19-g1" class="lt" stroke-width="1.6" d="M110 ${ROW + SM.h + SM.foot + 1}H1810"/>`)}
<div class="pw" id="s19-cam">${over(computer({ ...BIG, name: "ONE COMPUTER" }), "s19-case")}<div class="pw" id="s19-room">${wall(ctx, "19")}${nameplate("s19", "SQLite", "A DATABASE, IN ONE FILE")}</div></div>
<svg class="over" id="s19-q" viewBox="0 0 1920 1080"><defs><clipPath id="s19-qc"><rect x="1342.6" y="600" width="600" height="200"/></clipPath></defs><g transform="translate(670.6 220.8) scale(.7)">${cabinet("s19", "SQLite")}</g><g clip-path="url(#s19-qc)">${SLIPS.map((t, i) => `<g id="s19-sl${i}"><rect class="sf" x="${QX + i * STEP}" y="705.6" width="96" height="44" rx="5" stroke-width="2"/>${mono(QX + i * STEP + 48, 734.6, t, { a: "middle", size: 21, weight: 600 })}</g>`).join("")}</g><g transform="translate(670.6 220.8) scale(.7)">${rotor("s19")}</g></svg>
<div class="ttl" id="s19-a0" style="left:1206px;top:262px;font-size:96px">One computer,</div>
<div class="ttl" id="s19-a1" style="left:1206px;top:370px;font-size:96px;line-height:106px">one change<br>at a time</div>
<div class="note" id="s19-a2" ${at(1210, 606)}>Many can read it at once. Only changes wait.</div>
${over(`${CX.map((c, i) => (i === 2 ? "" : `<path class="d2" id="s19-d${i}" stroke-width="2" stroke-dasharray="3 9" d="M${c} ${ROW - 6}C${c} ${ROW - 64} 960 ${ROW - 64} 960 ${ROW - 6}"/>`)).join("")}${CX.map((c, i) => `<path class="dr" pathLength="100" id="s19-w${i}" stroke-width="2.2" d="M${c} ${ROW - 2}C${c} ${ROW - 66} ${port(i)} ${ROW - 62} ${port(i)} ${SV.y + SV.h + 2}"/>`).join("")}${CX.map((c, i) => `<g id="s19-c${i}">${computer({ x: c - SM.w / 2, y: ROW, ...SM })}${i === 2 ? `<g id="s19-fc">${farCounter(sx + 8, sy + 86, sw - 16, 24)}</g><g id="s19-as">${asking(...scr(c))}</g>` : asking(...scr(c))}</g>`).join("")}${[0, 1, 2].map((i) => `<circle class="al" id="s19-p${i}" cx="960" cy="${ROW - 4}" r="7.5"/>`).join("")}<g id="s19-pl"><path class="d2" stroke-width="2.2" stroke-dasharray="3 9" d="M${SV.x} ${SV.y}H${SV.x + SV.w}V${SV.y + SV.h}H${SV.x}Z"/></g><g id="s19-pq">${disp(SV.x + SV.w / 2, SV.y + SV.h / 2 + 46, "?", { a: "middle", size: 150, cls: "ta" }).replace("<text", "<text data-layout-allow-overlap")}</g><g id="s19-sv">${server("PostgreSQL", "A DATABASE ON A SERVER")}</g><g id="s19-fw">${farWall(wx, wy, ww, wh)}</g>`)}
<div id="s19-n0"><div class="note" ${at(120, 222)}>“Is the data separated from the<br>application by a network?”<br><b>“choose client/server”</b></div><div class="lab s" ${at(120, 340)}>SQLITE.ORG/WHENTOUSE.HTML</div></div>
<div class="note" id="s19-n1" ${at(1340, 240)}>One program on a server can keep<br>its own SQLite, and answer for all.</div>
${QA.map(([q, a, e], i) => `<div class="qa" id="s19-x${i}" style="left:${120 + i * 575}px"><div class="q">${q}</div><div class="an">${a}</div><div class="ev">${e}</div></div>`).join("")}</div>
${ctx.fig(14, "LOCAL RUN · POSTGRESQL 15.3, WITH NO NETWORK · MADE-UP RECORDS")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => k.$(s, el), $$ = (s) => k.$$(s, el), w = (x, n) => k.word(seg, x, n), off = { immediateRender: false };
    const one = w("one"), every = w("every"), waits = w("waits"), turn = w("turn"), many = w("many"), share = w("share"), db = w("database"), srv = w("server"), ask = w("ask"), three = w("three"), qs = w("questions");
    const out = (els, t, d = 0.3) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", ...off }, t);
    k.fade($(".fig"), S + 0.1, 0.5);
    // the view draws back from the room to the computer it is on
    const cam = $("#s19-cam"), z = 1 / 0.56;
    tl.fromTo(cam, { x: -103.8 * z, y: -154.5 * z, scale: z }, { x: 0, y: 0, scale: 1, duration: w("lives") - S - 0.45, ease: "power3.inOut" }, S + 0.15);
    k.fade($("#s19-case"), w("lives") - 0.3, 0.6);
    k.fade($("#s19-g0"), w("lives") - 0.1, 0.5);
    k.rise($("#s19-a0"), one - 0.15, { y: 22, dur: 0.55 });
    // the changes, one at a time
    tl.fromTo($("#s19-q"), { x: 730 }, { x: 0, duration: 0.75, ease: "power3.out" }, every - 0.35);
    k.fade($("#s19-a2"), one + 0.45, 0.4);
    k.rise($("#s19-a1"), every - 0.1, { y: 22, dur: 0.55 });
    const rot = $("#s19-rot"), o = { svgOrigin: "960 724" };
    [waits + 0.1, turn].forEach((t, n) => {
      tl.fromTo($(`#s19-sl${n}`), { x: -108 * n }, { x: -108 * n - 270, duration: 0.5, ease: "power1.in", ...(n ? off : {}) }, t);
      tl.fromTo(rot, { rotation: -60 * n, ...o }, { rotation: -60 * (n + 1), ...o, duration: 0.4, ease: "back.out(1.5)", ...(n ? off : {}) }, t + 0.16);
      for (let i = n + 1; i < 5; i++) tl.fromTo($(`#s19-sl${i}`), { x: -108 * n }, { x: -108 * (n + 1), duration: 0.45, ease: "power2.inOut", ...(n ? off : {}) }, t + 0.2);
    });
    // many computers: ours takes its place among them
    const t1 = many - 0.5, f = 280 / 1044;
    out([$("#s19-q"), $("#s19-a0"), $("#s19-a1"), $("#s19-a2"), $("#s19-g0")], t1, 0.3);
    tl.fromTo(cam, { x: 0, y: 0, scale: 1 }, { x: 960 - 642 * f, y: 594 - 461 * f, scale: f, duration: 0.8, ease: "power3.inOut", ...off }, t1);
    tl.fromTo([$("#s19-c2"), $("#s19-fw")], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t1 + 0.72);
    out(cam, t1 + 0.9, 0.12);
    k.fade($("#s19-g1"), t1 + 0.4, 0.4);
    [1, 3, 0, 4].forEach((c, i) => k.rise($(`#s19-c${c}`), many + 0.2 + i * 0.12, { y: 40, dur: 0.5 }));
    const wall = $("#s19-fw"), at0 = { x: 960 - 800, y: 581 - 301, scale: 0.78 };
    tl.fromTo(wall, { ...at0, transformOrigin: "50% 50%" }, { ...at0, transformOrigin: "50% 50%", duration: 0.01 }, S);
    tl.fromTo([0, 1, 3, 4].map((i) => $(`#s19-d${i}`)), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.07 }, share - 0.05);
    k.rise($("#s19-n0"), many - 0.05, { y: 14, dur: 0.5 });
    // the place of the records, empty until the server comes
    k.fade($("#s19-pl"), many + 0.15, 0.4);
    k.fade($("#s19-pq"), share + 0.3, 0.3);
    out([$("#s19-pl"), $("#s19-pq")], db - 0.35, 0.25);
    // the drawers move to a server
    k.rise($("#s19-sv"), db - 0.35, { y: 34, dur: 0.55 });
    out([0, 1, 3, 4].map((i) => $(`#s19-d${i}`)), srv - 0.55, 0.25);
    tl.fromTo(wall, { ...at0, transformOrigin: "50% 50%" }, { x: 0, y: 0, scale: 1, transformOrigin: "50% 50%", duration: 0.7, ease: "power3.inOut", ...off }, srv - 0.5);
    k.draw([0, 1, 2, 3, 4].map((i) => $(`#s19-w${i}`)), srv + 0.1, 0.55, 0.2, "power2.inOut");
    out($("#s19-fc"), srv - 0.1, 0.3); k.fade($("#s19-as"), srv + 0.2, 0.4);
    k.fade($("#s19-n1"), srv + 0.3, 0.45);
    // the same three questions
    [ask, three - 0.2, qs].forEach((t, i) => {
      k.rise($(`#s19-x${i}`), t - 0.05, { y: 18, dur: 0.5 });
      const p = $(`#s19-p${i}`);
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, t - 0.1);
      tl.fromTo(p, { y: 0 }, { y: -152, duration: 0.55, ease: "power1.inOut" }, t - 0.1);
    });
  },
  sfx: (ctx) => [{ name: "whoosh", at: ctx.seg.start + 0.5, vol: 0.2 }, { name: "lock", at: ctx.word("waits") + 0.25, vol: 0.2 }, { name: "lock", at: ctx.word("turn") + 0.15, vol: 0.2 }, { name: "whoosh", at: ctx.word("many") - 0.4, vol: 0.18 }, { name: "seal", at: ctx.word("server") + 0.15, vol: 0.24 }, { name: "tick", at: ctx.word("ask"), vol: 0.2 }, { name: "tick", at: ctx.word("three") - 0.2, vol: 0.2 }, { name: "tick", at: ctx.word("questions"), vol: 0.2 }],
};
