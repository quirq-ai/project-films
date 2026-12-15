// 02 · A copy for each. The same sheet goes on: the outlined book moves into the grower's window and
// becomes a real one, and the other two have nothing but a question mark and the grower's word
// for it. Then the software gives each company the same open book.

import { at, BOOKS, box, HOUSES, pick, PL, plateCss, pos } from "./_mount.mjs";

const USE = `${HOUSES} ${BOOKS} og or oi ag ar ai ask boxg boxgd lookr looki what`;
const [bx, by] = at(800, 676);

export default {
  id: "02",
  css: `${plateCss("#s02", { hl: "ask lookr looki ag ar ai what" })}
#s02 .pw { position: absolute; ${box(PL)}; }
#s02 .q { position: absolute; left: ${bx + 138}px; top: ${by - 66}px; font: var(--display-w) 128px/1 var(--display); color: var(--link); white-space: nowrap; }
#s02 .soft { position: absolute; ${pos(500, 608)}; white-space: nowrap; }
#s02 .soft .k { font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s02 .soft .n { margin-top: 18px; font: var(--display-w) 98px/1 var(--display); color: var(--ink); }
#s02 .led { position: absolute; ${pos(1276, 640)}; width: 460px; font: italic var(--serif-w) 38px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s02 .led b { font-weight: var(--serif-w); color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(2, "EXAMPLE · WHO KEEPS THE RECORD")}
<div class="pw" id="s02-pw">${pick(ctx.plate("quay"), USE)}</div>
<div class="q" id="s02-q">One record?</div>
<div class="soft" id="s02-soft"><div class="k">THE SOFTWARE</div><div class="n">Hyperledger Fabric</div></div>
<div class="led"><span id="s02-l1">a full copy each,</span><br><span id="s02-l2">called a <b>ledger</b></span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    const K = (key) => svg.querySelector(".K-" + key);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // the question's book goes to the grower's window, and is drawn there
    tl.fromTo($("#s02-q"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, S + 0.05);
    tl.fromTo(K("ask"), { x: 0, y: 0, scale: 1, transformOrigin: "50% 50%" }, { x: -550, y: -216, scale: 1.07, duration: 0.8, ease: "power3.inOut" }, S + 0.1);
    k.group(svg, "bgd bg", w("kept") - 0.35, { dur: 0.5, spread: 0.2 });
    tl.fromTo(K("ask"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none" }, w("kept") + 0.1);
    k.group(svg, "og", w("record") - 0.05, { txt: 0, each: 0.25 });
    // the others: no book, only the grower's word
    k.group(svg, "what", w("others") - 0.25, { txt: 0, each: 0.18 });
    k.group(svg, "lookr", w("believe") - 0.3, { dur: 0.7 });
    k.group(svg, "looki", w("believe") - 0.05, { dur: 0.8 });
    const gr = K("og").querySelectorAll("text")[1];
    tl.fromTo(gr, { fillOpacity: 1 }, { fillOpacity: 0.15, duration: 0.12, ease: "none", immediateRender: false }, w("wrote") - 0.1);
    tl.fromTo(gr, { fillOpacity: 0.15 }, { fillOpacity: 1, duration: 0.4, ease: "none", immediateRender: false }, w("wrote") + 0.1);
    // the software, and a full copy for each
    k.gone(svg, "lookr looki", w("software") - 0.5, 0.35);
    k.rise($("#s02-soft .k"), w("software") - 0.05, { y: 12, dur: 0.45 });
    k.rise($("#s02-soft .n"), w("Hyperledger") - 0.12, { y: 26, dur: 0.6 });
    k.gone(svg, "what", w("gives") - 0.05, 0.25);
    k.group(svg, "brd br", w("each") - 0.1, { dur: 0.5, spread: 0.2 });
    k.group(svg, "bid bi", w("company") - 0.02, { dur: 0.5, spread: 0.2 });
    k.group(svg, "or", w("full") - 0.1, { txt: 0, each: 0.15 });
    k.group(svg, "oi", w("copy") - 0.15, { txt: 0, each: 0.15 });
    k.rise($("#s02-l1"), w("full") - 0.05, { y: 12, dur: 0.5 });
    k.rise($("#s02-l2"), w("called") - 0.05, { y: 12, dur: 0.5 });
    k.group(svg, "ag ar ai", w("ledger") - 0.1, { dur: 0.7, spread: 0.1 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("kept") - 0.3, vol: 0.26 },
      { name: "page", at: ctx.word("each") - 0.1, vol: 0.2 },
      { name: "page", at: ctx.word("company"), vol: 0.2 },
      { name: "seal", at: ctx.word("ledger"), vol: 0.18 },
    ];
  },
};
