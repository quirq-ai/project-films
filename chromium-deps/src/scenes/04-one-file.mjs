// 04 · Every version, written down, in one long file. The real file, Chromium's DEPS, unrolls and
// runs on to line 347: PDFium's. Its forty digits stand for one exact copy of the code, and two
// machines that follow the file end up with that same copy.

import fs from "node:fs";
import { look, only } from "./_look.mjs";
import { BOT, CH, CODE, DESK, LAP, LINE, LINES, MID, NUM, PITCH, RW, TOP, TX, X, col } from "../../assets/plates/src/scroll-geo.mjs";

const deps = JSON.parse(fs.readFileSync(new URL("../../assets/deps/head.json", import.meta.url), "utf8"));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const Y0 = TOP + 8, REST = MID - (Y0 + (LINE - 0.5) * PITCH), GAP = 2 * PITCH;
const ln = (from, to) => deps.lines.slice(from - 1, to).map((t, i) => `<div class="ln"><i>${from + i}</i>${esc(t)}</div>`).join("");
// the bar that stands for the whole file
const B0 = 440, B1 = X + RW, bx = (n) => B0 + ((B1 - B0) * n) / LINES;

export default {
  id: "04",
  css: `${look("#s04")}
#s04 .sheet { position: absolute; left: ${X + 16}px; top: ${TOP}px; width: ${RW - 32}px; height: ${BOT - TOP}px; overflow: hidden; }
#s04 .reel { position: absolute; left: 0; top: ${Y0 - TOP}px; width: ${RW - 32}px; }
#s04 .ln { height: ${PITCH}px; font: 400 21px/${PITCH}px "JetBrains Mono", monospace; font-variant-ligatures: none; letter-spacing: 0; color: var(--ink2); white-space: pre; padding-left: ${TX - X - 16}px; }
#s04 .ln i { display: inline-block; width: ${NUM}px; font-style: normal; font-size: 17px; color: var(--muted); }
#s04 .band { position: absolute; left: ${X + 16}px; top: ${MID - PITCH / 2}px; width: ${RW - 32}px; height: ${PITCH}px; background: color-mix(in oklab, var(--link) 12%, var(--surface)); }
#s04 .hot { position: absolute; left: ${X + 16}px; top: ${MID - PITCH / 2}px; width: ${RW - 32}px; }
#s04 .hot .ln, #s04 .hot .ln i { color: var(--link); }
#s04 .hot .ln { font-weight: 600; }
#s04 .over { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#s04 .over path { fill: none; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
#s04 .over .bar { stroke: var(--con); stroke-width: 2; }
#s04 .over .brace { stroke: var(--link); stroke-width: 2.6; }
#s04 .mk { position: absolute; left: ${B0 - 9}px; top: 207px; width: 18px; height: 18px; border-radius: 50%; background: var(--link); }
#s04 .lab40 { left: ${col(22)}px; width: ${40 * CH}px; top: ${MID + 43}px; text-align: center; color: var(--link); }
#s04 .tag { position: absolute; font: 600 18px/1 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
#s04 .note { left: ${CODE.x}px; font-size: 23px; line-height: 28px; }
#s04 .plate-svg .K-code, #s04 .plate-svg .K-thread, #s04 .plate-svg .K-threads, #s04 .plate-svg .K-inDesk, #s04 .plate-svg .K-inLap { color: var(--link); }
`,
  html(ctx) {
    const ticks = Array.from({ length: 10 }, (_, i) => `M${bx(i * 500).toFixed(1)} 216v${i ? 8 : 14}`).join("") + `M${B1} 216v14`;
    const p = (c, d) => `<path class="${c}" pathLength="100" d="${d}"/>`;
    const b0 = col(22) + 1, b1 = col(62) - 1, by = MID + 21, bm = (b0 + b1) / 2;
    return `<div class="pl" id="s04-under">${only(ctx, "scroll", ["paper", "desk", "laptop", "code", "thread", "threads", "inDesk", "inLap"])}</div>
<div class="sheet" id="s04-sheet" data-layout-allow-overflow data-rest="${REST}" data-bot="${BOT - TOP}" data-gap="${GAP}" data-mk="${bx(LINE) - B0}"><div class="reel" id="s04-reel" data-layout-allow-overflow><div>${ln(1, LINE)}</div><div id="s04-rest" data-layout-allow-overflow>${ln(LINE + 1, deps.lines.length)}</div></div></div>
<div class="band" id="s04-band"></div><div class="hot" id="s04-hot" data-layout-allow-overlap>${ln(LINE, LINE)}</div>
<div class="pl" id="s04-top">${only(ctx, "scroll", ["rollA", "rollB"])}</div>
<div class="sm" id="s04-deps" style="left:${X}px;top:203px">DEPS, 4,996 LINES</div>
<svg class="over" viewBox="0 0 1920 1080">${p("bar", `M${B0} 216H${B1}`)}${p("bar", ticks)}${p("brace", `M${b0} ${by}v8q0 5 5 5H${bm - 8}l8 8l8 -8H${b1 - 5}q5 0 5 -5v-8`)}</svg>
<div class="mk" id="s04-mk"></div><div class="tag" id="s04-mkl" style="left:${bx(LINE) + 20}px;top:190px">LINE ${LINE}</div>
<div class="sm lab40" id="s04-40">FORTY DIGITS</div>
<div class="tag" id="s04-t0" style="left:${CODE.x - 4}px;top:${CODE.y + 104}px">5a24338b</div>
<div class="tag" id="s04-t1" style="left:${DESK.x + 112 * DESK.s - 14}px;top:${DESK.y + 74 * DESK.s - 4}px;font-size:17px">5a24338b</div>
<div class="tag" id="s04-t2" style="left:${LAP.x + 150 * LAP.s - 14}px;top:${LAP.y + 81 * LAP.s - 4}px;font-size:17px">5a24338b</div>
<div class="nt note" id="s04-n1" style="top:204px">Chromium is the open code Chrome is built from.</div>
<div class="nt note" id="s04-n2" style="top:240px">Some projects are copied into its own code<br>instead, with no line here.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), g = (key) => $(".K-" + key);
    const d = $("#s04-sheet").dataset, D = { rest: +d.rest, bot: +d.bot, gap: +d.gap, mk: +d.mk };
    // the roll opens
    tl.fromTo($("#s04-sheet"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.9, ease: "power3.out" }, S + 0.1);
    tl.fromTo(g("paper"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.9, ease: "power3.out" }, S + 0.1);
    tl.fromTo(g("rollA"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, S);
    tl.fromTo(g("rollB"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, S);
    tl.fromTo(g("rollB"), { y: -D.bot }, { y: 0, duration: 0.9, ease: "power3.out" }, S + 0.1);
    k.rise($("#s04-deps"), S + 0.3, { y: 8, dur: 0.4 });
    k.draw($$(".bar"), S + 0.4, 0.9, 0.3);
    k.fade($("#s04-mk"), S + 0.5, 0.3);
    // the machines wait, empty
    tl.fromTo([g("desk"), g("laptop")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.15 }, S + 0.4);
    k.draw(g("desk"), S + 0.4, 0.6, 0.6);
    k.draw(g("laptop"), S + 0.55, 0.6, 0.6);
    k.rise($("#s04-n1"), w("version") - 0.1, { y: 10, dur: 0.5 });
    k.rise($("#s04-n2"), w("version") + 0.5, { y: 10, dur: 0.5 });
    // one long file: on to line 347
    const r0 = w("in") - 0.25, r1 = w("This") + 0.25;
    tl.fromTo($("#s04-reel"), { y: 0 }, { y: D.rest, duration: r1 - r0, ease: "power3.inOut" }, r0);
    tl.fromTo($("#s04-reel"), { opacity: 1 }, { opacity: 0.38, duration: 0.5, ease: "sine.in" }, r0 + 0.35);
    tl.fromTo($("#s04-reel"), { opacity: 0.38 }, { opacity: 1, duration: 0.6, ease: "sine.out", immediateRender: false }, r1 - 0.9);
    tl.fromTo($("#s04-mk"), { x: 0 }, { x: D.mk, duration: r1 - r0, ease: "power3.inOut" }, r0);
    // this line is PDFium's
    const hit = w("line") - 0.05;
    tl.fromTo($("#s04-band"), { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power3.inOut", transformOrigin: "0% 50%" }, hit);
    tl.fromTo($("#s04-hot"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "power3.inOut" }, hit);
    k.rise($("#s04-mkl"), hit + 0.2, { y: 6, dur: 0.4 });
    // forty digits
    const f = w("forty");
    tl.fromTo($("#s04-rest"), { y: 0 }, { y: D.gap, duration: 0.5, ease: "power3.inOut" }, f - 0.3);
    k.draw($$(".brace"), f, 0.6, 0);
    k.rise($("#s04-40"), f + 0.3, { y: 8, dur: 0.4 });
    // one exact copy
    const c = w("stand");
    k.draw(g("thread"), c, 0.35, 0);
    tl.fromTo(g("code"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, c + 0.3);
    k.draw(g("code"), c + 0.3, 0.5, 0.5);
    k.rise($("#s04-t0"), w("copy") - 0.1, { y: 8, dur: 0.4 });
    // every machine gets the same
    k.draw(g("threads"), w("Follow"), 0.9, 0.3);
    const m = w("every", 1);
    [["inDesk", "#s04-t1", m], ["inLap", "#s04-t2", m + 0.45]].forEach(([key, tag, at]) => {
      tl.fromTo(g(key), { opacity: 0, x: -26 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, at);
      k.rise($(tag), at + 0.3, { y: 6, dur: 0.4 });
    });
    k.lockHud(w("same") + 0.1);
    k.pulseMeter(w("same") + 0.1, 2);
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.seg.start + 0.15, vol: 0.2 }, { name: "page", at: ctx.word("in") + 0.2, vol: 0.16 }, { name: "tick", at: ctx.word("line"), vol: 0.18 }, { name: "lock", at: ctx.word("same") + 0.1, vol: 0.22 }];
  },
};
