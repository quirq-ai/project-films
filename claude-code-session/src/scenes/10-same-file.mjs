// 10 A NEW PROGRAM, THE SAME FILE. The notebook stands where it stood. A new lamp is set down, a
// new window opens and is given the name; the lamp lights the same pages. Then we step back: the
// whole talk goes to the model, in ten messages, and nothing of it stays there.
import { circle, line } from "../../assets/plates/src/lib.mjs";
import { css, esc, labPx, len, lines, motion, overPx, rowAt, X, Y } from "./_kit.mjs";
import { desk, deskCss, deskWindow } from "./_desk.mjs";
import { NAME, SCREEN, UNFINISHED } from "./_lab.mjs";

const sc = "#s10";
const Z = { s: 0.7, x: 540, y: 148 };                       // where we step back to
const sx = (x) => Math.round((Z.x + x * Z.s) * 10) / 10, sy = (y) => Math.round((Z.y + y * Z.s) * 10) / 10;
const MODEL = { x: 322, y: 464, r: 178 };                    // on the screen
// ten slips: from the ten numbered lines of the notebook to ten places inside the model
const FROM = [0, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => { const m = rowAt(i).match(/left:([\d.]+)px;top:([\d.]+)px/); return [sx(+m[1] + 50), sy(+m[2] + 6)]; });
const TO = FROM.map((_, i) => [MODEL.x - 74, MODEL.y - 112 + i * 22.4]);
const ticks = Array.from({ length: 72 }, (_, i) => { const a = (i * Math.PI) / 36, r0 = MODEL.r - (i % 6 ? 11 : 19), r1 = MODEL.r - 4; return line(MODEL.x + r0 * Math.cos(a), MODEL.y + r0 * Math.sin(a), MODEL.x + r1 * Math.cos(a), MODEL.y + r1 * Math.sin(a)); });
const cut = UNFINISHED.indexOf(" before");

export default {
  id: "10",
  css: `${css(sc)}${deskCss(sc)}
${sc} .model path, ${sc} .model circle, ${sc} .model line { stroke: var(--ink); stroke-width: 2.4; }
${sc} .model .t { stroke: var(--ink2); stroke-width: 1.3; }
${sc} .model .o { stroke-width: 3; }
${sc} .slip { position: absolute; width: 148px; height: 17px; border: 1.6px solid var(--ink); border-radius: 3px; background: var(--surface); box-sizing: border-box; }
${sc} .slip::after { content: ""; position: absolute; left: 8px; top: 5.6px; height: 2.6px; width: var(--w); background: var(--link); border-radius: 2px; }
${sc} .nm { display: flex; align-items: baseline; margin-top: 6px; height: 52px; white-space: pre; }
${sc} .nm b { font: 600 46px/52px "JetBrains Mono", monospace; letter-spacing: 1px; }
${sc} .nm i { font: 400 17px/52px "JetBrains Mono", monospace; color: var(--dim); }
${sc} .back { position: absolute; left: 22px; top: 54px; }
${sc} .back .new { margin-top: 12px; }
${sc} .quote { position: absolute; left: ${MODEL.x - 190}px; top: 716px; width: 380px; text-align: center; font: italic var(--serif-w) 29px/37px var(--serif); color: var(--ink); }
${sc} .quote small { display: block; margin-top: 8px; font: 500 15px/20px "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--muted); }
`,
  html: (ctx) => `
<div class="cam" id="s10-cam">
${desk(ctx, "s10")}
${labPx("s10-or", X(320), Y(600), "OR PICK IT FROM A LIST", { at: "c", cls: "" })}
${deskWindow("s10-win", `<div id="s10-cmd">${lines([["sh", "claude --resume", "s10-c0"]])}<div class="nm"><b id="s10-c1" data-text="${NAME.slice(0, 8)}">${NAME.slice(0, 8)}</b><i id="s10-c2" data-text="${NAME.slice(8)}">${NAME.slice(8)}</i></div></div>
<div class="back" id="s10-back">${SCREEN.slice(0, 8).map(([c, s]) => `<div class="ln ${c}">${c === "ask" ? `<b>❯</b> ` : c === "ask2" ? "  " : ""}${esc(s)}</div>`).join("")}<div class="ln say new">${esc(UNFINISHED.slice(0, cut))}</div><div class="ln say">${esc(UNFINISHED.slice(cut + 1))}</div></div>`)}
</div>
${overPx([
    len(circle(MODEL.x, MODEL.y, MODEL.r), "s10-m0", "o"),
    len(circle(MODEL.x, MODEL.y, MODEL.r - 27), "s10-m1"),
    `<g id="s10-mt">${len(ticks.join(""), "", "t")}</g>`,
  ], "model")}
${FROM.map(([x, y], i) => `<div class="slip" id="s10-p${i}" style="left:${x}px;top:${y}px;--w:${52 + ((i * 47) % 78)}px"></div>`).join("")}
${labPx("s10-model", MODEL.x, 664, "THE MODEL: HERE, A STAND-IN", { at: "c" })}
${labPx("s10-ten", sx(1000), 228, "THE WHOLE TALK, IN 10 MESSAGES", { at: "c", cls: "acc" })}
<div class="quote" id="s10-quote">“The model doesn't remember<br>anything between requests ...”<small>CLAUDE CODE DOCS</small></div>
${labPx("s10-res", sx(X(800)), 772, "resuming", { at: "c", cls: "big" })}
${ctx.fig(5, "LOCAL RUN · A STAND-IN MODEL")}`,
  motion: motion(function (tl, S, T, k, seg, el, H) {
    const w = H.w;
    // as it was left: the notebook, and the window's empty place
    H.draw("#s10-gap", S + 0.05, 0.9, 0);
    H.show([".K-frame", ".K-g0", ".K-g1", ".K-g2"], S + T + 5, 0.1);
    // a new program: a new lamp, a new window
    H.draw(".K-lamp", w("you") - 0.1, 0.9, 0.5); H.draw(".K-lamp2", w("Claude"), 0.6, 0.4);
    H.open("#s10-win", w("Claude") + 0.05); H.hide("#s10-gap", w("Claude") + 0.3, 0.15);
    H.type("#s10-c0", w("again") - 0.1, 0.6);
    H.type("#s10-c1", w("session's") - 0.1, 0.5);
    H.type("#s10-c2", w("name") + 0.1, 0.4);
    H.show("#s10-or", w("name"), 0.35);
    // it borrows the same file
    H.hide("#s10-cmd", w("It", 1) + 0.05, 0.15);
    H.show("#s10-back", w("It", 1) + 0.2, 0.3);
    H.lampOn(["#s10-beam", ".K-rays"], w("borrows"));
    H.hide("#s10-or", w("and", 1) - 0.25, 0.25);
    // we step back: the whole talk goes to the model
    const z = w("and", 1) - 0.1;
    tl.fromTo("#s10-cam", { scale: 1, x: 0, y: 0 }, { scale: 0.7, x: 540, y: 148, duration: 0.95, ease: "power3.inOut" }, z);
    H.draw(["#s10-m0", "#s10-m1"], z + 0.35, 0.8, 0); H.draw("#s10-mt", z + 0.5, 0.7, 0.4);
    H.show("#s10-ten", w("whole") + 0.1, 0.35);
    const slips = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => H.one(`#s10-p${i}`)), t0 = z + 0.98;
    slips.forEach((p, i) => {
      const at = t0 + i * 0.09, dx = 248 - parseFloat(p.style.left), dy = 352 + i * 22.4 - parseFloat(p.style.top);
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at);
      tl.fromTo(p, { x: 0 }, { x: dx, duration: 0.95, ease: "power2.inOut" }, at);
      tl.fromTo(p, { y: 0 }, { y: dy * 0.5 - 120, duration: 0.475, ease: "power1.out" }, at);
      tl.fromTo(p, { y: dy * 0.5 - 120 }, { y: dy, duration: 0.475, ease: "power1.in", immediateRender: false }, at + 0.475);
    });
    H.show("#s10-model", w("model") - 0.1, 0.35);
    // and nothing of it stays there
    slips.forEach((p, i) => H.hide(p, w("remembers") + i * 0.07, 0.3));
    H.rise("#s10-quote", w("remembers") + 0.1, { y: 14, dur: 0.5 });
    H.rise("#s10-res", w("called") - 0.05, { y: 24, dur: 0.6 });
  }),
  sfx: (ctx) => [
    { name: "keys", at: ctx.word("again") - 0.1, vol: 0.18 }, { name: "keys", at: ctx.word("session's"), vol: 0.18 },
    { name: "tick", at: ctx.word("borrows"), vol: 0.26 },
    { name: "whoosh", at: ctx.word("whole") - 0.1, vol: 0.2 },
  ],
};
