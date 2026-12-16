// 06 · A robot changes one line. On its rail above the file it strikes out forty digits and writes
// forty new ones. Below, that whole day: every version a robot wrote into the file, 171 marks, each
// at the minute it landed (assets/deps/day.json).

import fs from "node:fs";
import { look, only } from "./_look.mjs";
import { BOT, CH, DAY, NUM, PITCH, RW, TX, X, col, hour, row } from "../../assets/plates/src/robot-geo.mjs";

const day = JSON.parse(fs.readFileSync(new URL("../../assets/deps/day.json", import.meta.url), "utf8"));
const deps = JSON.parse(fs.readFileSync(new URL("../../assets/deps/head.json", import.meta.url), "utf8"));
const line = (v) => `'pdfium_revision': '${v}',`;
const ln = (n, cls, id, num, text, y) => `<div class="ln ${cls}" id="${id}" style="top:${y - PITCH / 2}px"><i>${num}</i>${text}</div>`;

export default {
  id: "06",
  css: `${look("#s06")}
#s06 .ln { position: absolute; left: ${TX}px; height: ${PITCH}px; font: 400 24px/${PITCH}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); white-space: pre; }
#s06 .ln i { display: inline-block; width: ${NUM}px; font: 400 17px/1 "JetBrains Mono", monospace; color: var(--muted); }
#s06 .hot, #s06 .hot i { color: var(--link); font-weight: 600; }
#s06 .gone-ln, #s06 .gone-ln i { color: var(--muted); }
#s06 .band { position: absolute; left: ${X + 16}px; width: ${RW - 32}px; height: ${PITCH}px; background: color-mix(in oklab, var(--link) 12%, var(--surface)); }
#s06 .clip { position: absolute; left: 0; top: 0; width: 1920px; height: ${BOT}px; overflow: hidden; }
#s06 .sign { position: absolute; left: ${X + 36}px; font: 600 30px/${PITCH}px "JetBrains Mono", monospace; }
#s06 .cut { position: absolute; left: ${col(20)}px; top: ${row(1) - 1.5}px; width: ${40 * CH}px; height: 3px; background: var(--ink); }
#s06 .over { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#s06 .over .m { stroke: var(--ink); stroke-width: 2; stroke-linecap: round; }
#s06 .over .pd { stroke: var(--link); stroke-width: 5; }
#s06 .h { position: absolute; width: 100px; top: ${DAY.y + 19}px; text-align: center; font: 400 17px/1 "JetBrains Mono", monospace; color: var(--muted); }
#s06 .n { left: 116px; top: 608px; font-size: 118px; }
#s06 .tag { position: absolute; font: 600 18px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const x = (m) => hour(m).toFixed(1);
    const marks = day.minutes.map((m) => `<line class="m${Math.abs(m - day.pdfium) < 0.02 ? " pd" : ""}" x1="${x(m)}" x2="${x(m)}" y1="${DAY.y - (Math.abs(m - day.pdfium) < 0.02 ? DAY.h + 26 : DAY.h)}" y2="${DAY.y - 5}"/>`).join("");
    const pl = (keys, id, z = "") => `<div class="pl" id="${id}"${z}>${only(ctx, "robot", keys)}</div>`;
    return `${pl(["paper", "day"], "s06-under")}
<div class="band" id="s06-band" style="top:${row(1) - PITCH / 2}px"></div>
<div class="clip" data-layout-allow-overflow>${ln(0, "", "s06-l0", 346, deps.lines[345].trim(), row(0))}
${ln(1, "hot", "s06-old", 347, line(deps.old), row(1))}
${ln(1, "gone-ln", "s06-dead", 347, line(deps.old), row(1))}
<div class="cut" id="s06-cut"></div><div class="sign" id="s06-minus" style="top:${row(1) - PITCH / 2}px;color:var(--muted)">-</div>
<div class="band" id="s06-band2" style="top:${row(2) - PITCH / 2}px"></div>
${ln(2, "hot", "s06-new0", 347, `'pdfium_revision': '`, row(2))}<div class="ln hot" id="s06-new" style="left:${col(20)}px;top:${row(2) - PITCH / 2}px">${deps.new}</div><div class="ln hot" id="s06-new1" style="left:${col(60)}px;top:${row(2) - PITCH / 2}px">',</div>
<div class="sign bl" id="s06-plus" style="top:${row(2) - PITCH / 2}px">+</div>
<div id="s06-tail">${ln(2, "", "s06-l3", 348, deps.lines[347].trim(), row(2))}${ln(3, "", "s06-l4", 349, deps.lines[348].trim(), row(3))}</div></div>
${pl(["rollers", "rail"], "s06-over")}
<div class="pl" id="s06-robot"><div class="pl" id="s06-arm">${only(ctx, "robot", ["arm"])}</div><div class="pl">${only(ctx, "robot", ["bot"])}</div></div>
<div class="num" id="s06-t" data-layout-allow-overlap style="left:1432px;top:408px;font-size:132px">09:14</div>
<div class="sm" id="s06-tl" data-layout-allow-overlap style="left:1436px;top:546px">3 DEC 2026 (UTC)<br>THE ROBOT'S NAME:<br><span class="bl">chromium-autoroll</span></div>
<svg class="over" viewBox="0 0 1920 1080">${marks}</svg>
${[0, 6, 12, 18, 24].map((h) => `<div class="h" style="left:${hour(h * 60) - (h === 0 ? 0 : h === 24 ? 100 : 50)}px;text-align:${h === 0 ? "left" : h === 24 ? "right" : "center"}">${String(h).padStart(2, "0")}:00</div>`).join("")}
<div class="num n" id="s06-n" data-at="${day.minutes.join(",")}">171</div>
<div class="sm" id="s06-nl" style="left:282px;top:642px">NEW VERSIONS WRITTEN IN BY ROBOTS<br>THAT DAY, EACH AT ITS MINUTE</div>
<div class="tag" id="s06-pd" style="left:${hour(day.pdfium) + 14}px;top:${DAY.y - DAY.h - 26}px">PDFium, in at 09:48</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), g = (key) => $(".K-" + key);
    const C0 = 548.0, C1 = 1124.0, HOME = 1560, PITCH = 48, GAP = PITCH;
    const bot = $("#s06-robot"), arm = $("#s06-arm");
    const go = (a, b, at, dur, ease) => tl.fromTo(bot, { x: a }, { x: b, duration: dur, ease: ease ?? "power2.inOut", immediateRender: false }, at);
    // the file, its line still naming the older copy, and a day that waits
    tl.fromTo([g("paper"), g("rollers"), g("rail")], { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, S);
    k.draw(g("rail"), S, 0.6, 0.2);
    k.draw(g("rollers"), S, 0.5, 0.2);
    tl.fromTo([$("#s06-l0"), $("#s06-old"), $("#s06-tail"), $("#s06-band")], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, S + 0.1);
    k.draw(g("day"), S + 0.5, 0.8, 0.5);
    k.fade($$(".h"), S + 0.9, 0.4);
    k.rise($("#s06-t"), w("next") - 0.15, { y: 14, dur: 0.5 });
    k.rise($("#s06-tl"), w("robot") - 0.1, { y: 10, dur: 0.5 });
    // the robot comes along its rail to the digits
    tl.fromTo(bot, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, S + 0.35);
    tl.fromTo(bot, { x: HOME }, { x: HOME - 60, duration: w("robot") - S - 0.45, ease: "sine.inOut" }, S + 0.35);
    go(HOME - 60, C0, w("robot") - 0.1, 1.25);
    tl.fromTo(arm, { y: -60 }, { y: 0, duration: 0.3, ease: "power2.out" }, w("line") - 0.1);
    // forty digits out
    const a = w("forty") - 0.05, da = 1.15;
    go(C0, C1, a, da, "none");
    tl.fromTo($("#s06-cut"), { scaleX: 0 }, { scaleX: 1, duration: da, ease: "none", transformOrigin: "0% 50%" }, a);
    tl.fromTo($("#s06-dead"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: da + 0.2, ease: "none" }, a - 0.1);
    tl.fromTo($("#s06-old"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, a + da + 0.1);
    tl.fromTo($("#s06-band"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, a + da);
    k.fade($("#s06-minus"), a + 0.1, 0.2);
    // forty digits in
    const b = w("forty", 1) + 0.05, db = 1.25, back = b - (a + da);
    go(C1, C0, a + da + 0.02, back - 0.05);
    tl.fromTo($("#s06-tail"), { y: 0 }, { y: GAP, duration: back, ease: "power2.inOut" }, a + da);
    tl.fromTo(arm, { y: 0 }, { y: PITCH, duration: back - 0.1, ease: "power2.inOut", immediateRender: false }, a + da);
    tl.fromTo($("#s06-band2"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, b - 0.2);
    k.fade([$("#s06-new0"), $("#s06-new1"), $("#s06-plus")], b - 0.15, 0.2);
    go(C0, C1, b, db, "none");
    tl.fromTo($("#s06-new"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: db, ease: "none" }, b);
    tl.fromTo(arm, { y: PITCH }, { y: -60, duration: 0.35, ease: "power2.inOut", immediateRender: false }, b + db + 0.05);
    go(C1, HOME, b + db + 0.1, 0.9);
    // that day: every mark at its minute
    const m0 = w("that", 1) - 0.05, m1 = w("times") + 0.1, marks = $$(".over .m"), at = $("#s06-n").dataset.at.split(",").map(Number), n = $("#s06-n");
    marks.forEach((m, i) => tl.fromTo(m, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, m0 + (at[i] / 1440) * (m1 - m0)));
    const o = { v: 0 };
    n.textContent = "0";
    tl.fromTo(o, { v: 0 }, { v: 1440, duration: m1 - m0, ease: "none", onUpdate: () => (n.textContent = String(at.filter((x) => x <= o.v + 0.01).length)) }, m0);
    k.fade(n, m0 - 0.1, 0.2);
    k.rise($("#s06-nl"), w("robots") - 0.1, { y: 10, dur: 0.5 });
    k.rise($("#s06-pd"), m0 + (588 / 1440) * (m1 - m0) + 0.05, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("forty"), vol: 0.22 }, { name: "keys", at: ctx.word("forty", 1), vol: 0.2 }, { name: "tick", at: ctx.word("times"), vol: 0.16 }];
  },
};
