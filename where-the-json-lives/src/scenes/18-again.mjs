// 18 Twenty thousand files again. The grille goes up, one line of SQL runs, and the records leave by
// the drawers they came in by, cabinet after cabinet, onto a pile that becomes a folder again. Then
// the two folders are compared. The four lines are the lab's (lab/out.txt, step 6), as they are.
import { cab } from "../../assets/plates/src/wall-geo.mjs";
import { REC, card, cardCss } from "./_card.mjs";
import { at, base } from "./_mount.mjs";
import { grille, nightCss } from "./_night.mjs";
import { C, cell, nameplate, roomCss, wall } from "./_room.mjs";

const PX = 1440, PW = 340, LH = 9, FLOOR = 664, EACH = [97, 342, 618, 861];
const SQL = `$ sqlite3 office.db "SELECT count(writefile('back/' || tag || '.json', body)) FROM items"`;
const DIFF = "$ diff -r items back && echo 'no difference'";
/** The pages in flight: four from each cabinet, each from a drawer of its own; the blue one is tag 1042. */
const PAGES = Array.from({ length: 80 }, (_, i) => {
  const k = Math.floor(i / 4), j = i % 4, t = k * 1000 + (k === 1 && j === 0 ? 42 : EACH[j]);
  return { k, j, from: cell(t), to: [PX + 46 + ((i * 89) % (PW - 92)), FLOOR - LH * k - 12], blue: t === 1042 };
});
const page = (p, i) => `<g id="s18-f${i}" data-fx="${p.from[0]}" data-fy="${p.from[1]}" data-tx="${p.to[0]}" data-ty="${p.to[1]}" opacity="0"><rect class="${p.blue ? "kf" : "bf"}" x="-9" y="-12" width="18" height="24" rx="2" stroke-width="1.7"/><path class="${p.blue ? "a" : "d2"}" stroke-width="1.3" d="M-5 -6H5M-5 -1H5M-5 4H2"/></g>`;
const layer = (i) => { const x = PX + (((i * 7) % 5) - 2) * 2.4, y = FLOOR - LH * (i + 1); return `<g id="s18-l${i}"><rect class="bf" x="${x}" y="${y}" width="${PW}" height="${LH}" rx="1.5" stroke-width="1.7"/><path class="lt" stroke-width="1" d="M${x + 4} ${y + LH / 2}H${x + PW - 4}"/></g>`; };
export default {
  id: "18",
  css: `${base("#s18")}${roomCss("#s18")}${nightCss("#s18")}${cardCss("#s18")}
#s18 .K-line { display: none; }
#s18 #s18-term { left: ${C.board[0]}px; top: ${C.board[1]}px; width: ${C.board[2]}px; height: ${C.board[3]}px; background: var(--bg); }
#s18 .tl { position: absolute; left: 24px; white-space: pre; font: 400 21.5px/31px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
#s18 .tl.o { font-weight: 700; }`,
  html(ctx) {
    return `<div class="pw" id="s18-room">${wall(ctx, "18")}<svg class="over" viewBox="0 0 1920 1080">${grille("s18")}</svg></div>
${nameplate("s18", "SQLite", "A DATABASE, IN ONE FILE")}
<svg class="over" data-layout-ignore viewBox="0 0 1920 1080">${Array.from({ length: 20 }, (_, i) => layer(i)).join("")}${PAGES.map(page).join("")}</svg>
<div id="s18-k"><div class="tab" ${at(PX, 190)}>back/1042.json</div>${card("s18-c", { x: PX, y: 226, w: PW, font: 18.5, lh: 25, pad: [13, 20], lines: REC })}</div>
<div class="bd"><div class="ttl" id="s18-ans" style="left:0;right:0;top:38px;text-align:center;font-size:66px">Third: who can take it away?</div></div>
<div class="paper" id="s18-term"><div class="tl" id="s18-t0" style="top:9px">${SQL}</div><div class="tl o" id="s18-t1" style="top:40px">20000</div><div class="tl" id="s18-t2" style="top:71px">${DIFF.replace("&&", "&amp;&amp;")}</div><div class="tl o" id="s18-t3" style="top:102px">no difference</div></div>
${ctx.fig(13, "LOCAL RUN · SQLITE 3.43.2, MACOS'S OWN · RECORDS THAT NOBODY HAD CHANGED")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => k.$(s, el), $$ = (s) => k.$$(s, el), w = (x, n) => k.word(seg, x, n), off = { immediateRender: false };
    const can = w("can"), all = w("all"), files = w("files"), not = w("not"), chg = w("changed"), third = w("third");
    const type = (e, t, d, n) => tl.fromTo(e, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: d, ease: `steps(${n})` }, t);
    k.fade($(".fig"), S + 0.1, 0.5);
    k.counter(S, "FILES BACK OUT", 0, 0.01);
    // the grille goes up, and the room is lit again
    tl.fromTo($("#s18-gr"), { y: 0 }, { y: -482, duration: 1.5, ease: "sine.inOut" }, S + 0.1);
    tl.fromTo($("#s18-room"), { opacity: 0.5 }, { opacity: 1, duration: 1.2, ease: "none" }, S + 0.2);
    type($("#s18-t0"), can, all - can - 0.1, 87);
    // out by the drawers they came in by: 1,000 files a cabinet
    const each = (files - all - 0.35) / 20, fly = 0.6;
    $$(".K-open g").forEach((g, i) => tl.fromTo(g.firstElementChild, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: each, ease: "none" }, all + i * each));
    for (let i = 0; i < 80; i++) {
      const g = $(`#s18-f${i}`), d = g.dataset, c = Math.floor(i / 4), t = all + c * each + (i % 4) * (each / 4);
      tl.fromTo(g, { x: +d.fx }, { x: +d.tx, duration: fly, ease: "power1.in" }, t);
      tl.fromTo(g, { y: +d.fy, scale: 0.5 }, { y: +d.ty, scale: 1.15, duration: fly, ease: "power1.out" }, t);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, t);
      tl.fromTo(g, { opacity: 1 }, { opacity: 0, duration: 0.06, ease: "none", ...off }, t + fly - 0.04);
    }
    for (let i = 0; i < 20; i++) {
      tl.fromTo($(`#s18-l${i}`), { opacity: 0, y: -7 }, { opacity: 1, y: 0, duration: 0.12, ease: "power2.out" }, all + i * each + fly - 0.06);
      k.counter(all + i * each + fly - 0.06, "FILES BACK OUT", (i + 1) * 1000, each);
    }
    k.fade($("#s18-t1"), files + 0.15, 0.12);
    k.rise($("#s18-k"), files + 0.1, { y: 34, dur: 0.5 });
    // and compared with the folder they came from
    type($("#s18-t2"), not - 0.45, 0.8, 43);
    k.fade($("#s18-t3"), chg - 0.12, 0.12);
    // the chapter's answer takes the counter
    tl.fromTo($("#s18-term"), { x: 0, y: 0 }, { x: -376, y: -198, duration: 0.65, ease: "power3.inOut" }, third - 0.6);
    k.rise($("#s18-ans"), third - 0.1, { y: 20, dur: 0.55 });
  },
  sfx: (ctx) => [{ name: "whoosh", at: ctx.seg.start + 0.3, vol: 0.2 }, { name: "keys", at: ctx.word("can"), vol: 0.26 }, { name: "page", at: ctx.word("all") + 0.1, vol: 0.2 }, { name: "page", at: ctx.word("thousand") + 0.2, vol: 0.2 }, { name: "page", at: ctx.word("came"), vol: 0.2 }, { name: "tick", at: ctx.word("files") + 0.15, vol: 0.26 }, { name: "keys", at: ctx.word("not") - 0.4, vol: 0.24 }, { name: "tick", at: ctx.word("changed") - 0.1, vol: 0.28 }, { name: "seal", at: ctx.word("third"), vol: 0.22 }],
};
