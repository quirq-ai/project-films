// 17 · Two can vote the third out. The same page goes on: three requests are laid over the rule,
// and the member list answers each. One signature is refused twice; two strike the importer's name.
// The article ran all three kinds on Fabric, and that is what the label says.

import { box, pick, PL, plateCss } from "./_mount.mjs";

const Y = [274, 418, 562];

export default {
  id: "17",
  css: `${plateCss("#s17", { hl: "cut ja jb jc s1 s2 four" })}
#s17 .pw { position: absolute; ${box(PL)}; }
#s17 .plate-svg .K-rule text:first-of-type { fill: var(--link); }
#s17 .rq { position: absolute; left: 380px; font: var(--display-w) 43px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s17 .st { position: absolute; left: 722px; width: 168px; height: 46px; border: 2.4px solid var(--ink); border-radius: 5px; text-align: center; font: 600 21px/42px "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); background: var(--surface); box-sizing: border-box; }
#s17 .st.ok { border-color: var(--link); color: var(--link); background: color-mix(in oklab, var(--link) 12%, var(--surface)); }
#s17 .src { position: absolute; left: 0; right: 0; top: 802px; text-align: center; font: italic var(--serif-w) 35px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s17 .src span { display: block; margin-top: 16px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const row = (i, id, t, st, ok) => `<div class="rq" id="s17-t${id}" style="top:${Y[i] + 12}px">${t}</div><div class="st${ok ? " ok" : ""}" id="s17-s${id}" style="top:${Y[i] + 62}px">${st}</div>`;
    return `${ctx.fig(14, "EXAMPLE · THREE REQUESTS TO CHANGE THE LIST")}
<div class="pw" id="s17-pw">${pick(ctx.plate("page"), "bd b ruleh rule listh mg mr mi four try cut take s1 s2 qad qa ja qbd qb jb qcd qc jc")}</div>
${row(0, "a", "Add a fourth company", "REFUSED")}${row(1, "b", "Take our own name off", "REFUSED")}${row(2, "c", "Take the importer's name off", "ACCEPTED", true)}
<div class="src" id="s17-src">Tried on Fabric itself: one signature was refused, two were enough.<span>MEASURED FOR THE ARTICLE, DEC 2026</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // the page goes on; three requests come over the rule
    k.gone(svg, "ruleh rule take s1 s2", S + 0.05, 0.3);
    ["a", "b", "c"].forEach((q, i) => k.group(svg, `q${q}d q${q}`, S + 0.25 + i * 0.12, { dur: 0.45, spread: 0.1 }));
    const stamp = (id, at) => tl.fromTo($(`#s17-s${id}`), { opacity: 0, scale: 1.5, rotation: -5 }, { opacity: 1, scale: 1, rotation: -3, duration: 0.28, ease: "power3.in" }, at);
    // one: add a fourth
    k.rise($("#s17-ta"), w("importer") - 0.1, { y: 12, dur: 0.45 });
    k.group(svg, "ja", w("alone") - 0.1, { dur: 0.6, ease: "power1.inOut" });
    k.group(svg, "four", w("fourth") - 0.1, { dur: 0.4, spread: 0.1 });
    stamp("a", w("company") + 0.15);
    k.gone(svg, "four", w("company") + 0.45, 0.3);
    // two: take its own name off
    k.rise($("#s17-tb"), w("take") - 0.1, { y: 12, dur: 0.45 });
    k.group(svg, "jb", w("take") + 0.1, { dur: 0.6, ease: "power1.inOut" });
    k.group(svg, "try", w("name") - 0.05, { dur: 0.35, spread: 0 });
    stamp("b", w("off") + 0.05);
    k.gone(svg, "try", w("off") + 0.35, 0.25);
    // three: the other two, together
    k.rise($("#s17-tc"), w("But") - 0.05, { y: 12, dur: 0.45 });
    k.group(svg, "jc", w("other") - 0.15, { dur: 0.6, spread: 0.55, ease: "power1.inOut" });
    stamp("c", w("vote") + 0.1);
    k.group(svg, "cut", w("out") - 0.2, { dur: 0.4, spread: 0 });
    k.gone(svg, "mi", w("out") + 0.05, 0.4, 0.35);
    k.rise($("#s17-src"), w("But") + 0.1, { y: 10, dur: 0.5 });
    k.counter(S, "SIGNATURES", 0, 0.2);
    k.counter(w("alone"), "SIGNATURES", 1, 0.2);
    k.counter(w("two"), "SIGNATURES", 2, 0.2);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.25, vol: 0.2 },
      { name: "seal", at: ctx.word("company") + 0.4, vol: 0.26 },
      { name: "seal", at: ctx.word("off") + 0.3, vol: 0.26 },
      { name: "pencil", at: ctx.word("other"), vol: 0.22 },
      { name: "seal", at: ctx.word("vote") + 0.35, vol: 0.32 },
    ];
  },
};
