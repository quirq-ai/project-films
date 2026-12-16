// 15 Now you need one program. The office has closed for the night. A record kept as text can be
// read by anything; the database's own file begins "SQLite format 3", and one program reads it.
// Both are the first letters of real files (lab/out-head.txt).
import fs from "node:fs";
import { REC, card, cardCss } from "./_card.mjs";
import { at, base } from "./_mount.mjs";
import { GH, grille, nightCss } from "./_night.mjs";
import { nameplate, roomCss, wall } from "./_room.mjs";

const OUT = fs.readFileSync(new URL("../../lab/out-head.txt", import.meta.url), "utf8");
const bytes = OUT.slice(OUT.indexOf("xxd -l 128 office.db")).split("\n").slice(1, 9);
if (bytes.length !== 8 || !bytes[0].includes("SQLite format 3")) throw new Error("15: lab/out-head.txt does not hold the database's first letters");
const READ = ["cat", "jq", "python3", "anything else"];
const CX = 142, CY = 232, CW = 414, CH = 9 * 35 + 44, GX = 634, BX = 880, BW = 734, BH = 8 * 29 + 44, SX = 1676;
const gy = (i) => CY + 20 + i * 80, mid = CY + CH / 2, bm = CY + BH / 2;
export default {
  id: "15",
  css: `${base("#s15")}${cardCss("#s15")}${roomCss("#s15")}${nightCss("#s15")}
#s15 .K-open, #s15 .K-line { display: none; }
#s15 .hex { white-space: pre; font: 400 17.2px/29px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--muted); }
#s15 .hex b { font-weight: 600; color: var(--ink); }
#s15 #s15-y { position: absolute; height: 3px; background: var(--ink); transform-origin: 0 50%; }`,
  html(ctx) {
    const ch = 17.2 * 0.6;
    return `<div class="pw" id="s15-room">${wall(ctx, "15")}<svg class="over" viewBox="0 0 1920 1080">${grille("s15")}</svg></div>
${nameplate("s15", "SQLite", "A DATABASE, IN ONE FILE")}
<svg class="over" viewBox="0 0 1920 1080">${READ.map((_, i) => `<path class="halo" stroke-width="7" id="s15-h${i}" d="M${CX + CW} ${mid}C${CX + CW + 40} ${mid} ${GX - 44} ${gy(i) + 23} ${GX} ${gy(i) + 23}"/><path class="dr" pathLength="100" stroke-width="2.2" id="s15-g${i}" d="M${GX} ${gy(i) + 23}C${GX - 44} ${gy(i) + 23} ${CX + CW + 40} ${mid} ${CX + CW} ${mid}"/>`).join("")}<path class="dr" pathLength="100" stroke-width="2.2" id="s15-gs" d="M${SX} ${bm}H${BX + BW}"/></svg>
<div class="tab" id="s15-t0" ${at(CX, CY - 36)}>1042.json</div>
${card("s15-a", { x: CX, y: CY, w: CW, font: 24, lh: 35, pad: [20, 26], lines: REC })}
${READ.map((t, i) => `<div class="chip" id="s15-c${i}" ${at(GX, gy(i), i === 3 ? 212 : 128)}>${t}</div>`).join("")}
<div class="tab" id="s15-t1" ${at(BX, CY - 36)}>office.db, all 20,000 records</div>
<div class="paper" id="s15-b" ${at(BX, CY, BW, BH)}><div class="hex" style="position:absolute;left:21px;top:20px">${bytes.map((l, i) => (i ? l : l.replace("SQLite format 3", "<b>SQLite format 3</b>"))).join("\n")}</div><div id="s15-y" style="left:${(21 + 51 * ch).toFixed(1)}px;top:46px;width:${(15 * ch).toFixed(1)}px"></div></div>
<div class="chip" id="s15-cs" ${at(SX, bm - 23, 126)}>SQLite</div>
<div class="own"><div class="q" id="s15-q">Who owns it?</div><div class="sm" id="s15-n">How to read the file is published:<br>one format, for every release since 2004.</div></div>
${ctx.fig(10, "LOCAL RUN · SQLITE 3.43.2 · THE RECORD, AND THE FIRST 128 LETTERS OF THE DATABASE")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => k.$(s, el), w = (x, n) => k.word(seg, x, n), off = { immediateRender: false };
    const price = w("price"), any = w("any"), prog = w("program"), read = w("read"), now = w("now"), lite = w("SQLite"), recs = w("records"), owns = w("owns");
    k.fade($(".fig"), S + 0.1, 0.5);
    // the grille comes down
    tl.fromTo($("#s15-gr"), { y: -482 }, { y: 0, duration: price - S - 0.1, ease: "sine.in" }, S + 0.1);
    tl.fromTo($("#s15-gr"), { y: 0 }, { y: -7, duration: 0.09, ease: "power1.out", yoyo: true, repeat: 1, ...off }, price + 0.01);
    tl.fromTo($("#s15-room"), { opacity: 1 }, { opacity: 0.5, duration: 0.6, ease: "none" }, any - 0.2);
    // text: anything can read it
    k.rise([$("#s15-a"), $("#s15-t0")], any - 0.15, { y: 30, dur: 0.5 });
    for (let i = 0; i < 4; i++) {
      const t = prog + i * 0.3;
      k.pop([$(`#s15-c${i}`)], t, { from: 0.6, dur: 0.35 });
      k.draw([$(`#s15-g${i}`)], t + 0.15, 0.35, 0, "power2.out");
      k.fade($(`#s15-h${i}`), t + 0.1, 0.2);
    }
    // the database: one program can
    k.rise([$("#s15-b"), $("#s15-t1")], now - 0.1, { y: 30, dur: 0.5 });
    k.pop([$("#s15-cs")], lite, { from: 0.6, dur: 0.4 });
    k.draw([$("#s15-gs")], lite + 0.25, 0.35, 0, "power2.out");
    tl.fromTo($("#s15-y"), { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power2.inOut" }, lite + 0.6);
    k.fade($("#s15-n"), recs - 1.0, 0.4);
    k.rise($("#s15-q"), owns - 0.3, { y: 20, dur: 0.5 });
  },
  sfx: (ctx) => [{ name: "whoosh", at: ctx.seg.start + 0.3, vol: 0.16 }, { name: "lock", at: ctx.word("price"), vol: 0.36 }, { name: "tick", at: ctx.word("program"), vol: 0.2 }, { name: "tick", at: ctx.word("program") + 0.6, vol: 0.2 }, { name: "keys", at: ctx.word("now"), vol: 0.2 }, { name: "tick", at: ctx.word("SQLite"), vol: 0.24 }],
};
