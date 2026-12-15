// 16 · The harness decides. Dawn. Ten names, one ball. Then the ring is drawn around it, and its
// three ports answer for the three chapters as the voice names them: the slot, the gate, the dial.
// Then where to read more, the writer's credit, and stillness.
import { TEN } from "./_ten.mjs";
import { L, at, box, inkCss } from "./_mount.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

const CX = 1390, CY = 396, SC = 0.55, X = 236;
const sx = (x) => CX + (x - 800) * SC, sy = (y) => CY + (y - 500) * SC;
const ROWS = [["I", "what it sees", 372], ["II", "what it may do", 474], ["III", "what you pay for", 576]];

export default {
  id: "16",
  css: `${inkCss("#s16")}
#s16 .t { position: absolute; left: ${X - 4}px; top: 200px; font: var(--display-w) 104px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s16 .t b { font-weight: var(--display-w); color: var(--link); }
#s16 .t span { display: inline-block; }
#s16 .nm { position: absolute; font: 600 29px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s16 .r { position: absolute; left: ${X}px; display: flex; align-items: center; height: 70px; font: var(--display-w) 66px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s16 .r i { font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--link); width: 66px; }
#s16 .an { position: absolute; left: 1654px; top: 350px; font: italic var(--serif-w) 37px/43px var(--serif); color: var(--link); white-space: pre; }
#s16 .ld { stroke: var(--link); stroke-width: 2; }
#s16 .plate-instrument .K { color: var(--link); }
#s16 .plate-instrument .K-ringd { color: color-mix(in oklab, var(--link) 70%, var(--bg)); }
${closeCss("#s16")}`,
  html(ctx) {
    const names = TEN.map((h, i) => `<div class="nm" id="s16-n${i}" style="left:${X + 300 * Math.floor(i / 5)}px;top:${352 + (i % 5) * 54}px">${h.name}</div>`).join("");
    const rows = ROWS.map(([n, t, y], i) => `<div class="r" id="s16-r${i}" style="top:${y - 35}px"><i>${n}</i>${t}</div>`).join("");
    const W = [390, 480, 560]; // where each line of text ends, from X
    const slot = [sx(432), sy(329)], gate = [sx(436), sy(668)], dial = [sx(700), sy(912)];
    return `<div class="plate" id="s16-p" style="${box(at(CX, CY, SC))}">${ctx.plate("instrument")}</div>
<svg class="ink" viewBox="0 0 1920 1080"><path ${L} class="ld" id="s16-l0" d="M${X + W[0]} 372H1060L${slot[0].toFixed(0)} ${slot[1].toFixed(0)}"/><path ${L} class="ld" id="s16-l1" d="M${X + W[1]} 474H1120L${gate[0].toFixed(0)} ${gate[1].toFixed(0)}"/><path ${L} class="ld" id="s16-l2" d="M${X + W[2]} 576H1180L${dial[0].toFixed(0)} ${dial[1].toFixed(0)}"/></svg>
<div class="t" id="s16-ta"><span id="s16-a1">Ten agents,</span> <span id="s16-a2">one model</span></div>
<div class="t" id="s16-tb"><span id="s16-b1"><b>The harness</b></span> <span id="s16-b2">decides</span></div>
${names}${rows}
<div class="an" id="s16-an">the model
answers</div>
${closeHtml("s16")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $("#s16-p .plate-svg");
    const part = (key) => Array.from(svg.querySelectorAll(".K-" + key + " path, .K-" + key + " line, .K-" + key + " circle, .K-" + key + " rect"));
    // ten names, one ball
    k.drawPlate(svg, S, 2.0, { mainSpread: 0.2, detSpread: 0.5 });
    for (let i = 0; i < 10; i++) k.rise($("#s16-n" + i), S + 0.1 + i * 0.09, { y: 10, dur: 0.4 });
    k.rise($("#s16-a1"), w("ten") - 0.15, { y: 22, dur: 0.5 });
    k.rise($("#s16-a2"), w("one") - 0.12, { y: 22, dur: 0.5 });
    k.rise($("#s16-an"), w("answers") - 0.15, { y: 14, dur: 0.5 });
    // and the harness around it
    const h = w("harness") - 0.25;
    tl.fromTo([$("#s16-a1"), $("#s16-a2")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, h - 0.15);
    tl.fromTo($$(".nm"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, h - 0.15);
    k.draw(part("ring"), h, 0.8, 0.6);
    k.draw(part("ringd"), h + 0.4, 0.4, 0.6);
    k.rise($("#s16-b1"), w("harness") - 0.1, { y: 22, dur: 0.5 });
    k.rise($("#s16-b2"), w("decides") - 0.1, { y: 22, dur: 0.5 });
    // its three ports, one for each chapter
    [["sees", "slot"], ["may", "gate"], ["pay", "dial"]].forEach(([word, key], i) => {
      const t = w(word) - 0.2;
      k.rise($("#s16-r" + i), t - 0.1, { y: 16, dur: 0.45 });
      k.draw(part(key), t, 0.45, 0.2);
      k.draw([$("#s16-l" + i)], t + 0.05, 0.5, 0);
      if (key === "dial") k.draw(part("hand"), t + 0.4, 0.3, 0);
    });
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s16-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s16-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s16-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 },
      { name: "pencil", at: ctx.word("harness") - 0.1, vol: 0.2 },
      { name: "tick", at: ctx.word("sees"), vol: 0.18 },
      { name: "lock", at: ctx.word("may"), vol: 0.18 },
      { name: "seal", at: ctx.word("pay"), vol: 0.24 },
    ];
  },
};
