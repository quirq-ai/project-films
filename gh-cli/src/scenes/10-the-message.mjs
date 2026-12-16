// 10 · The whole message. Night. gh's key, up close: on "ask" it is pressed. The telegram has its
// real field names from the first second, with nothing filled in; the values arrive as the voice
// says them (lab/out.txt, part 5, in the order gh wrote them). At the right the same 370 characters
// stand beside the drawing's 69,693 bytes, as two areas on one scale.

import { worldCss, heronArt, small } from "./_world.mjs";

const PG = { x: 1474, y: 236, w: 312 }; // the drawing: 312 x 416 px is 69,693 bytes
const SQ = Math.sqrt((PG.w * PG.w * (4 / 3) * 370) / 69693); // so 370 bytes is a square of this side
const F = [["baseRefName", '"main"', "main"], ["body", '""', "body"], ["draft", "false", "draft"], ["headRefName", '"heron"', "head"], ["maintainerCanModify", "true", "can"], ["repositoryId", '"R_kgDOHeron7"', "repo"], ["title", '"Add the heron"', "title"]];

export default {
  id: "10",
  css: `${worldCss("#s10")}
#s10 .ask { position: absolute; left: 118px; top: 250px; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s10 .ask b { display: block; margin-top: 2px; font: var(--display-w) 190px/1 var(--display); color: var(--link); }
#s10 .tele { position: absolute; left: 706px; top: 236px; width: 566px; height: 566px; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 4px; box-shadow: 0 40px 70px -30px rgba(0,0,0,.5); color: var(--ink); }
#s10 .tele h4 { position: absolute; left: 30px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s10 .tele hr { position: absolute; left: 22px; right: 22px; border: 0; border-top: 1.5px solid var(--line); }
#s10 .tele .r { position: absolute; left: 30px; right: 28px; height: 36px; display: flex; align-items: center; font: 400 20px/1 "JetBrains Mono", monospace; white-space: pre; }
#s10 .tele .r i { font-style: normal; color: var(--ink2); width: 270px; flex: none; }
#s10 .tele .r b { font-weight: 500; }
#s10 .tele .r.on b { color: var(--link); }
#s10 .tele .bl { position: absolute; left: 300px; width: 236px; height: 1.5px; background: var(--line); }
#s10 .tele .mark { position: absolute; left: 20px; right: 20px; height: 38px; border-radius: 6px; background: color-mix(in oklab, var(--link) 20%, transparent); transform-origin: 0 50%; }
#s10 .sc { position: absolute; white-space: nowrap; }
#s10 .sc b { display: block; font: var(--display-w) 78px/1 var(--display); color: var(--ink); }
#s10 .sc i { display: block; margin-top: 6px; font: italic var(--serif-w) 28px/1.1 var(--serif); color: var(--ink2); }
#s10 .one { position: absolute; left: 1318px; top: 800px; width: 470px; font: 400 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
`,
  html(ctx) {
    const base = PG.y + (PG.w * 4) / 3, p = `pathLength="100"`;
    const row = (y, name, v, id, on = "") => `<div class="bl" style="top:${y + 34}px"></div><div class="r ${on}" style="top:${y}px"><i>${name}</i><b id="s10-${id}">${ctx.esc(v)}</b></div>`;
    return `${ctx.fig(7, "THE MESSAGE, FIELD BY FIELD")}
${small("s10-n", "WE LOOKED FOR 5,807 PIECES OF THE DRAWING IN ALL SIX MESSAGES: 0 FOUND.")}
<div class="pw" id="s10-key">${ctx.plate("key")}</div>
<div class="ask"><span id="s10-k1" data-layout-allow-overlap>one thing to do:</span><b id="s10-k2">ask.</b></div>
<div class="tele" id="s10-t"><h4 style="top:28px">THE ENVELOPE</h4>
<div class="r" style="top:52px"><b id="s10-e1">POST /graphql    Host: api.github.com</b></div><div class="r" style="top:86px"><b id="s10-e2">Authorization: token made-up-word</b></div>
<hr style="top:140px"><h4 style="top:164px">THE MESSAGE</h4>
<div class="r" style="top:190px"><b id="s10-op">createPullRequest</b></div>
<div class="mark" id="s10-m1" style="top:${232 + 3 * 44 - 1}px"></div><div class="mark" id="s10-m2" style="top:231px"></div>
${F.map(([n, v, id], i) => row(232 + i * 44, n, v, id, id === "main" || id === "head" ? "on" : "")).join("")}</div>
<svg class="ov" viewBox="0 0 1920 1080">${heronArt({ ...PG, id: "s10-art", bold: 1 })}
<rect x="${(1428 - SQ).toFixed(1)}" y="${(base - SQ).toFixed(1)}" width="${SQ.toFixed(1)}" height="${SQ.toFixed(1)}" id="s10-sq" fill="var(--link)" stroke="none"/>
<path class="d" d="M1318 ${base + 8}H1800"/></svg>
<div class="sc" style="left:1318px;top:${base + 22}px"><b id="s10-v1">370</b><i id="s10-c1">characters</i></div>
<div class="sc" style="left:1474px;top:${base + 22}px"><b id="s10-v2">69,693</b><i id="s10-c2">bytes of drawing</i></div>
<div class="one" id="s10-one">TWO AREAS, ONE SCALE</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const off = (e, at, d = 0.25) => tl.fromTo(e, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // the key draws; the form and the drawing are there from the start
    ["foot", "anvil", "bearing", "post", "lead"].forEach((x, i) => {
      const g = $(`.K-${x}`), f = Array.from(g.querySelectorAll(".f"));
      if (f.length) tl.fromTo(f, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.3 + i * 0.1);
      k.draw(Array.from(g.querySelectorAll("path,line,circle,ellipse,rect")).filter((e) => !e.closest(".f")), S + 0.05 + i * 0.12, 0.6, 0.5);
    });
    const lever = $(".K-biglever");
    tl.fromTo(lever, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "none" }, S + 0.55);
    k.rise($("#s10-t"), S + 0.08, { y: 18, dur: 0.55 });
    tl.fromTo($("#s10-art"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.25);
    k.rise($("#s10-k1"), w("one") - 0.1, { y: 12, dur: 0.45 });
    k.rise($("#s10-k2"), w("ask") - 0.15, { y: 22, dur: 0.5 });
    // dots and dashes: the lever goes down with each, over the message
    const down = (t, d) => {
      tl.fromTo(lever, { rotation: 0, svgOrigin: "409 654" }, { rotation: -1.9, duration: 0.05, ease: "power1.in", immediateRender: false }, t);
      tl.fromTo(lever, { rotation: -1.9, svgOrigin: "409 654" }, { rotation: 0, duration: 0.07, ease: "power1.out", immediateRender: false }, t + d);
    };
    [[0, 0.24], [0.42, 0.1], [0.64, 0.24], [1.02, 0.1], [1.24, 0.1], [1.46, 0.24], [1.86, 0.24], [2.26, 0.1], [2.48, 0.24], [2.9, 0.1], [3.12, 0.1], [3.36, 0.24], [3.78, 0.1], [4.0, 0.24], [4.4, 0.24], [4.8, 0.1], [5.02, 0.1], [5.24, 0.24]].forEach(([t, d]) => down(w("ask") - 0.06 + t, d));
    // the values, on their words
    const show = (id, t) => tl.fromTo($("#s10-" + id), { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.22, ease: "power2.out" }, t);
    show("e1", w("Its") - 0.1); show("e2", w("message") - 0.1);
    show("op", w("please") - 0.12);
    show("head", w("heron") - 0.12);
    tl.fromTo($("#s10-m1"), { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power3.out" }, w("heron") - 0.12);
    show("main", w("main") - 0.12);
    tl.fromTo($("#s10-m2"), { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power3.out" }, w("main") - 0.12);
    ["body", "draft", "can", "repo", "title"].forEach((x, i) => show(x, w("line") + 0.12 + i * 0.11));
    // how much that is
    const a = w("four") - 0.15;
    k.pop($("#s10-sq"), a, { from: 0.2, dur: 0.5 });
    k.rise($("#s10-v1"), a + 0.05, { y: 14, dur: 0.45 });
    k.rise($("#s10-c1"), w("characters") - 0.1, { y: 8, dur: 0.4 });
    const b = w("none") - 0.15;
    k.rise($("#s10-v2"), b, { y: 14, dur: 0.45 });
    k.rise($("#s10-c2"), b + 0.2, { y: 8, dur: 0.4 });
    k.fade($("#s10-one"), a + 0.4, 0.4);
    k.pulseMeter(w("none") - 0.1, 2.2);
    k.fade($("#s10-n"), w("It's") - 0.75, 0.25);
    // the sixth message
    k.counter(S + 0.01, "gh MESSAGES", 5, 0.1);
    k.counter(w("ask"), "gh MESSAGES", 6, 0.3);
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("ask") - 0.02, vol: 0.22 }, { name: "keys", at: ctx.word("message"), vol: 0.14 }, { name: "tick", at: ctx.word("four"), vol: 0.14 }, { name: "tick", at: ctx.word("none"), vol: 0.14 }];
  },
};
