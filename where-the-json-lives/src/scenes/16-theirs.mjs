// 16 Theirs to change. The office next door: another database, with a company behind it. Its own
// sentence, with its date; its versions on a shelf, each with the terms it came with. The tone is
// neutral: older versions kept their terms, and an open licence is offered again.
import { Art, circ, disp, hatch, line, mono, rect, rrect } from "../../assets/plates/src/ink.mjs";
import { at, base } from "./_mount.mjs";
import { nightCss } from "./_night.mjs";
import { nameplate, roomCss, wall } from "./_room.mjs";

const SH = 548, BW = 236, BH = 150, XS = [952, 1262, 1572];
/** A document box standing on the shelf: its lid, its number, and the tag with its terms. */
const box = (id, x, n, sub, tag, back = 0) => {
  const a = new Art(), y = SH - BH;
  for (let i = back; i > 0; i--) { a.add("bf", rect(x + i * 9, y - i * 13, BW, BH), { w: 1.8 }); a.add("bf", rect(x - 5 + i * 9, y - i * 13 - 8, BW + 10, 24), { w: 1.8 }); }
  a.add("bf", rect(x, y, BW, BH), { w: 2.4 });
  a.add("d2", [hatch(rect(x + BW - 30, y + 18, 24, BH - 24), 7, -45), line(x + 6, y + BH - 6, x + BW - 6, y + BH - 6)], { w: 1.1 });
  a.add("bf", rect(x - 6, y - 8, BW + 12, 26), { w: 2.4 });
  a.add("d2", line(x, y - 2, x + BW, y - 2), { w: 1.1 });
  const t = new Art(), ty = SH + 40;
  t.add("o", [line(x + 40, SH + 12, x + 40, ty), line(x + BW - 40, SH + 12, x + BW - 40, ty)], { w: 1.5 });
  t.add("sf", rrect(x - 2, ty, BW + 4, 64, 4), { w: 2 });
  t.add("bf", [circ(x + 40, ty + 8, 3.4), circ(x + BW - 40, ty + 8, 3.4)], { w: 1.3 });
  return [
    `<g id="${id}">${a.svg()}${disp(x + BW / 2, y + (sub ? 96 : 108), n, { a: "middle", size: 88 }).replace("<text", "<text data-layout-allow-overlap")}${sub ? mono(x + BW / 2, y + 128, sub, { a: "middle", size: 17, ls: 2, weight: 500 }) : ""}</g>`,
    `<g id="${id}t">${t.svg()}${tag.map((s, i) => mono(x + BW / 2, ty + (tag.length > 1 ? 29 + i * 24 : 41), s, { a: "middle", size: 18, weight: 600 })).join("")}</g>`,
  ];
};
const [A, At] = box("s16-a", XS[0], "7.2", "AND EARLIER", ["the old terms, kept"], 2);
const [B, Bt] = box("s16-b", XS[1], "7.4", "", ["new terms"]);
const [C, Ct] = box("s16-c", XS[2], "8", "", ["new terms,", "or an open licence"]);
const shelf = () => {
  const a = new Art();
  a.add("bf", rect(922, SH, 886, 12), { w: 2.4 });
  a.add("d2", line(928, SH + 7, 1802, SH + 7), { w: 1.1 });
  for (const x of [936, 1234, 1544, 1790]) a.add("o", [line(x, SH + 12, x, SH + 30), line(x, SH + 30, x - 8, SH + 12)], { w: 1.6 });
  return a.svg();
};
export default {
  id: "16",
  css: `${base("#s16")}${roomCss("#s16")}${nightCss("#s16")}
#s16 .plate-wall .L-main, #s16 .plate-wall .L-det, #s16 .plate-wall .L-con, #s16 .K-knobs, #s16 .K-open, #s16 .K-ladder, #s16 .K-line { display: none; }
#s16 #s16-n { left: 120px; top: 212px; width: 740px; height: 446px; }
#s16 #s16-n::before, #s16 #s16-n::after { content: ""; position: absolute; top: 14px; width: 11px; height: 11px; border-radius: 50%; background: var(--ink2); } #s16 #s16-n::before { left: 14px; } #s16 #s16-n::after { right: 14px; }
#s16 #s16-d { position: absolute; left: 42px; top: 34px; font: var(--display-w) 92px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s16 #s16-rl { position: absolute; left: 42px; right: 42px; top: 146px; height: 2px; background: var(--line); }
#s16 .qt { position: absolute; left: 42px; font: italic var(--serif-w) 43px/1.32 var(--serif); color: var(--ink); white-space: nowrap; }
#s16 #s16-src { position: absolute; left: 42px; top: 366px; font: 500 16px/1.5 "JetBrains Mono", monospace; letter-spacing: 1.2px; color: var(--muted); white-space: nowrap; }`,
  html(ctx) {
    const Q = ["“all future versions of Redis", "will be released with", "source-available licenses”"];
    return `<div class="pw">${wall(ctx, "16")}</div>
${nameplate("s16", "Redis", "ANOTHER DATABASE")}
<div class="paper" id="s16-n"><div id="s16-d">20 March 2024</div><div id="s16-rl"></div>${Q.map((t, i) => `<div class="qt" id="s16-q${i}" style="top:${166 + i * 58}px">${t}</div>`).join("")}<div id="s16-src">REDIS.IO, THE COMPANY'S OWN ANNOUNCEMENT:<br>REDIS ADOPTS DUAL SOURCE-AVAILABLE LICENSING</div></div>
<svg class="over" viewBox="0 0 1920 1080">${At}${Bt}${Ct}${shelf()}${A}${B}${C}</svg>
<div class="own"><div class="q" id="s16-own">Owned by a company</div><div class="sm" id="s16-sm">Versions already out kept their terms. Since Redis 8,<br>1 May 2025, an open licence is offered again.</div></div>
${ctx.fig(11, "FROM THE SOURCE · REDIS.IO, TWO ANNOUNCEMENTS")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => k.$(s, el), w = (x, n) => k.word(seg, x, n);
    const yr = w("2024"), other = w("another"), chg = w("changed"), every = w("every"), ver = w("version"), theirs = w("theirs");
    k.fade($(".fig"), S + 0.1, 0.5);
    tl.fromTo($("#s16-at"), { rotation: -7, transformOrigin: "50% 0%" }, { rotation: 0, transformOrigin: "50% 0%", duration: 1.6, ease: "elastic.out(1, 0.4)" }, S + 0.1);
    k.rise($("#s16-n"), S + 0.2, { y: 40, dur: 0.6 });
    tl.fromTo($("#s16-d"), { clipPath: "inset(-10px 100% -10px 0)" }, { clipPath: "inset(-10px -10px -10px 0)", duration: 0.8, ease: "power1.inOut" }, yr - 0.25);
    k.fade($("#s16-rl"), yr + 0.4, 0.3);
    k.rise($("#s16-npn"), other - 0.05, { y: 22, dur: 0.55 });
    k.fade($("#s16-src"), other + 0.3, 0.4);
    for (let i = 0; i < 3; i++) tl.fromTo($(`#s16-q${i}`), { clipPath: "inset(-10px 100% -10px 0)" }, { clipPath: "inset(-10px -10px -10px 0)", duration: 0.42, ease: "power1.inOut" }, other + 0.1 + i * 0.6);
    k.fade($("#s16-sm"), chg - 0.2, 0.5);
    // every new version, with the new terms on it
    const come = (id, t) => {
      tl.fromTo($(`#s16-${id}`), { x: 420, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, t);
      tl.fromTo($(`#s16-${id}t`), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, t + 0.42);
      tl.fromTo($(`#s16-${id}t`), { rotation: -9, transformOrigin: "50% 0%" }, { rotation: 0, transformOrigin: "50% 0%", duration: 1.3, ease: "elastic.out(1, 0.4)" }, t + 0.42);
    };
    come("b", every - 0.2); come("c", ver - 0.25);
    k.rise($("#s16-own"), theirs - 0.25, { y: 20, dur: 0.5 });
  },
  sfx: (ctx) => [{ name: "page", at: ctx.seg.start + 0.3, vol: 0.18 }, { name: "pencil", at: ctx.word("2024") - 0.2, vol: 0.2 }, { name: "tick", at: ctx.word("another"), vol: 0.2 }, { name: "pencil", at: ctx.word("another") + 0.2, vol: 0.18 }, { name: "seal", at: ctx.word("every") + 0.1, vol: 0.24 }, { name: "seal", at: ctx.word("version") + 0.05, vol: 0.24 }],
};
