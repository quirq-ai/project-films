// 06 · One step. FIG. 3: step 3 of the Claude Code Quickstart as written
// (content/docs/agents/claude-code/setup.mdx:49-58, two spaces less indented, the callout cut
// to "…") beside the same step live (11 Dec 2026, signed out; the crop stops above the docs'
// screenshot's account box). The two headings underline on "written", the step's number and
// its <Step> tags on "numbered", the count runs to 220 on "220", and the image line points at
// its screenshot on "screenshot".

import { mount } from "./_kit.mjs";

const CROP = { x: 300, y: 72, w: 990, h: 612 };
const M = { x: 990, y: 268, w: 820 };
const CARD = { x: 110, y: 215, w: 836, b: 2, bar: 44, pad: 20, lh: 30, padX: 24, gut: 46, cw: 10.2 };
const CODE = [
  ["49", "<Step>"],
  ["50", "  ### Wait for Startup"],
  ["51", "  Wait until the **Cowork API** status shows **Up**."],
  ["52", ""],
  ["53", "  ![Cowork API status Up](/images/claude-code-setup-05-cowork-api.jpeg)"],
  ["", "  …"],
  ["58", "</Step>"],
];
// line i's vertical centre and the x of character column c
const LY = (i) => CARD.y + CARD.b + CARD.bar + CARD.pad + i * CARD.lh + CARD.lh / 2;
const CX = (c) => CARD.x + CARD.b + CARD.padX + CARD.gut + c * CARD.cw;

export default {
  id: "06",
  css: `
#s06 .code { box-sizing: border-box; position: absolute; left: ${CARD.x}px; top: ${CARD.y}px; width: ${CARD.w}px; background: var(--surface); border: 2px solid var(--line); border-radius: 14px; box-shadow: 0 30px 60px -34px rgba(28,27,24,.35); }
#s06 .code .bar { box-sizing: border-box; height: ${CARD.bar}px; display: flex; align-items: center; justify-content: space-between; padding: 0 ${CARD.padX}px; border-bottom: 1.5px solid var(--line); font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); }
#s06 .code .body { padding: ${CARD.pad}px ${CARD.padX}px; }
#s06 .code .ln { height: ${CARD.lh}px; display: flex; align-items: center; white-space: pre; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 0; color: var(--ink); }
#s06 .code .ln i { font-style: normal; width: ${CARD.gut}px; flex: none; color: var(--muted); font-size: 15px; }
#s06 .cap { width: 600px; }
`,
  html(ctx) {
    const m = mount(ctx, "quickstart-step3@2x.png", CROP, M, { id: "s06-m" });
    const { X, Y } = m;
    const lines = CODE.map(([n, t], i) => `<div class="ln" id="s06-ln${i}"><i>${n}</i>${ctx.esc(t)}</div>`).join("");
    const card = `<div class="code" id="s06-code"><div class="bar"><span>content/docs/agents/claude-code/setup.mdx</span><span>49 TO 58</span></div><div class="body">${lines}</div></div>`;
    const u = (id, x0, x1, y) => `<path pathLength="100" id="${id}" d="M${Math.round(x0)} ${Math.round(y)}L${Math.round(x1)} ${Math.round(y)}"/>`;
    // the heading, as written and as shown (heading at 1x x 361 to 511, baseline about 114)
    const h1 = u("s06-h1", CX(2), CX(22), LY(1) + 13);
    const h2 = u("s06-h2", X(361), X(511), Y(119));
    // the step's number (circle at 1x 333, 107) and the two tags
    const ring = `<circle pathLength="100" id="s06-ring" cx="${X(333)}" cy="${Y(107)}" r="21"/>`;
    const t1 = u("s06-t1", CX(0), CX(6), LY(0) + 13);
    const t2 = u("s06-t2", CX(0), CX(7), LY(6) + 13);
    // the image line, and an arrow from it to the screenshot's left edge (1x x 361)
    const im = u("s06-im", CX(2), CX(72), LY(4) + 13);
    const ex = X(361) - 8, ey = Y(240), sx = CX(72) + 8, sy = LY(4);
    const arrow = `<path pathLength="100" id="s06-ar" d="M${Math.round(sx)} ${sy}C${Math.round(sx + 40)} ${sy} ${Math.round(ex - 44)} ${ey} ${ex} ${ey}M${ex - 11} ${ey - 7}L${ex} ${ey}L${ex - 11} ${ey + 7}"/>`;
    return `${ctx.fig(3, "STEP 3 OF 6, CLAUDE CODE QUICKSTART · LIVE, 11 DEC 2026")}
${card}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${h1}${h2}${ring}${t1}${t2}${im}${arrow}</svg>
${ctx.cap("s06c", { big: "220", unit: "STEPS", title: "in 41 pages", line: "120 of them with a screenshot" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-code"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s06-m"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.2);
    k.camera($("#s06-m-cam"), S, T, { from: { scale: 1.03, x: 0, y: 6 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1, x: 0, y: 0 }, settle: 1.0 });
    // "written": the heading as written and as shown
    const w = k.word(seg, "written") - 0.1;
    k.draw([$("#s06-h1"), $("#s06-h2")], w, 0.5, 0.25, "power2.out");
    // "numbered": the step's number and its tags; the caption block arrives and counts
    const n = k.word(seg, "numbered") - 0.1;
    k.draw([$("#s06-ring")], n, 0.6, 0, "power2.inOut");
    k.draw([$("#s06-t1"), $("#s06-t2")], n + 0.1, 0.4, 0.2, "power2.out");
    const c = n + 0.1;
    tl.fromTo("#s06c-big", { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, c);
    tl.fromTo("#s06c-unit", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, c + 0.25);
    tl.fromTo("#s06c-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "expo.inOut" }, c + 0.05);
    tl.fromTo("#s06c-title", { opacity: 0, y: 24, clipPath: "inset(0 0 100% 0)" }, { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.55, ease: "power3.out" }, c + 0.3);
    const big = k.word(seg, "220");
    k.countUp($("#s06c-big"), c, Math.max(0.6, big + 0.2 - c), 0, 220);
    k.counter(big - 0.2, "STEPS", 220, 1.0);
    // "screenshot": the image line points at its screenshot
    tl.fromTo("#s06c-line", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, k.word(seg, "carry") - 0.1);
    const s = k.word(seg, "screenshot") - 0.2;
    k.draw([$("#s06-im")], s, 0.5, 0, "power2.out");
    k.draw([$("#s06-ar")], s + 0.3, 0.7, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("numbered") - 0.1, vol: 0.12 },
      { name: "tick", at: ctx.word("220") - 0.05, vol: 0.18 },
    ];
  },
};
