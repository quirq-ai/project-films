// 01 The question, and the one remark the film follows. A street: home at the left, the school
// at the right. The card types as it is said and stays, large, to the end of the frame: what
// comes later leans on it. The two who walk leave a line from door to door.

import { cardCss, wordsCss, card, typed, REMARK } from "./_parts.mjs";

const walker = (ctx) => {
  const svg = ctx.plate("street");
  const g = (k) => svg.match(new RegExp(`<g class="K K-${k}"[\\s\\S]*?</g>`))[0];
  // each figure has its two steps; the scene swaps them
  return `<svg class="ov" viewBox="0 0 1920 1080" fill="none" stroke="currentColor"><g id="s01-walk"><g class="K"><g id="s01-a1">${g("legsA1")}</g><g id="s01-a2">${g("legsA2")}</g>${g("adult")}</g><g transform="translate(-29,0)"><g id="s01-c1">${g("legsC1")}</g><g id="s01-c2">${g("legsC2")}</g>${g("child")}</g></g></svg>`;
};
const street = (ctx) => ctx.plate("street").replace(/<g class="K K-(adult|child|legs\w+)"[\s\S]*?<\/g>\n?/g, "");

export default {
  id: "01",
  css: `
${cardCss("#s01")}
${wordsCss("#s01")}
#s01 .sheet { position: absolute; inset: 0; }
#s01 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
#s01 .K { color: var(--ink); } #s01 .K-mid { color: color-mix(in oklab, var(--ink) 56%, var(--bg)); } #s01 .K-trees { color: color-mix(in oklab, var(--ink) 74%, var(--bg)); }
#s01 .solid { fill: var(--bg); }
#s01 .ask { position: absolute; left: 118px; font: var(--display-w) 118px/1 var(--display); letter-spacing: -0.01em; color: var(--ink); white-space: nowrap; }
#s01 .to { position: absolute; right: 170px; top: 238px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
#s01 .way { fill: none; stroke: var(--link); stroke-width: 5; stroke-linecap: round; stroke-dasharray: 0.1 13; }
#s01 .end { fill: var(--bg); stroke: var(--link); stroke-width: 3.4; }
`,
  html(ctx) {
    return `<div class="sheet" id="s01-street">${street(ctx)}</div>
<svg class="ov" viewBox="0 0 1920 1080"><g id="s01-wayclip"><path class="way" d="M196,862H1593"/></g><circle class="end" id="s01-e0" cx="184" cy="862" r="7"/><circle class="end" id="s01-e1" cx="1604" cy="862" r="7"/></svg>
${walker(ctx)}
<div class="ask" id="s01-q1" style="top:214px" data-layout-allow-overlap>Remember you.</div>
<div class="ask" id="s01-q2" style="top:336px" data-layout-allow-overlap>Tell no one?</div>
${typed(card({ id: "s01-card", me: true, x: 936, y: 214, w: 862, h: 250, date: "TUESDAY 2 JUNE 2026", lines: REMARK, size: 58 }))}
<div class="to" id="s01-to">YOU, TO YOUR AI AGENT</div>
<div class="say hot" id="s01-where" style="left:742px;top:536px;font-size:40px">where a child is, every morning</div>`;
  },
  motion(tl, S, T, k, seg) {
    const { $, $$ } = k, w = (x, n) => k.word(seg, x, n);
    const st = $("#s01-street"), fig = (c) => $$("path,line,circle,ellipse,rect", $(".K-" + c, st));
    // the street, from home to school
    k.draw($$("path,line", $(".L-main", st)), S + 0.05, 1.2, 0, "power2.inOut");
    k.draw($$("path,line", $(".L-det", st)), S + 0.3, 1.3, 0.2);
    k.draw($$("path,line", $(".L-con", st)), S + 0.6, 1.2, 0.2);
    for (const [c, at, spread] of [["home", 0.1, 0.9], ["trees", 0.45, 1.0], ["mid", 0.5, 1.2], ["school", 0.6, 1.2]]) {
      k.fade($(".K-" + c, st), S + at + 0.15, 1.0); // their walls are solid, so they come in with the first strokes
      k.draw(fig(c), S + at, 0.7, spread);
    }
    // the question
    k.rise($("#s01-q1"), w("remember") - 0.1, { y: 26, dur: 0.6 });
    k.rise($("#s01-q2"), w("telling") - 0.1, { y: 26, dur: 0.6 });
    // the card waits with a cursor in it, then types as it is said
    tl.fromTo($("#s01-card"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.5);
    k.fade($("#s01-to"), S + 0.8, 0.5);
    const l0 = $("#s01-card-l0"), l1 = $("#s01-card-l1"), a0 = w("no") - 0.05, a1 = w("i") - 0.05, e0 = w("ten") + 0.45, e1 = w("school") + 0.45;
    k.typeOn(l0, a0, e0 - a0);
    k.typeOn(l1, a1, e1 - a1);
    const cur = $("#s01-card-l0-c"), cur1 = $("#s01-card-l1-c"); // one in each line, right behind its letters
    tl.fromTo(cur, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, S + 0.9);
    for (let i = 0; i < 4; i++) {
      tl.fromTo(cur, { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "none", immediateRender: false }, S + 1.6 + i);
      tl.fromTo(cur, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", immediateRender: false }, S + 2.1 + i);
    }
    tl.fromTo(cur, { opacity: 1 }, { opacity: 0, duration: 0.02, ease: "none", immediateRender: false }, a1);
    tl.fromTo(cur1, { opacity: 0 }, { opacity: 1, duration: 0.02, ease: "none" }, a1);
    tl.fromTo(cur1, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, e1 + 0.7);
    // two people walk it, hand in hand
    const t0 = w("walk") - 0.2, t1 = S + T - 0.5, walk = $("#s01-walk");
    tl.fromTo(walk, { x: 470, y: 838 }, { x: 1270, y: 838, duration: t1 - t0, ease: "sine.inOut" }, t0);
    k.fade(walk, t0 - 0.1, 0.35);
    const pair = [["#s01-a1", "#s01-a2"], ["#s01-c2", "#s01-c1"]];
    for (const [p, q] of pair) {
      tl.fromTo($(p), { opacity: 1 }, { opacity: 1, duration: 0.01 }, S);
      tl.fromTo($(q), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
      for (let i = 0, t = t0 + 0.35; t < t1 - 0.45; t += 0.3, i++) {
        const [off, on] = i % 2 ? [q, p] : [p, q];
        tl.fromTo($(off), { opacity: 1 }, { opacity: 0, duration: 0.02, ease: "none", immediateRender: false }, t);
        tl.fromTo($(on), { opacity: 0 }, { opacity: 1, duration: 0.02, ease: "none", immediateRender: false }, t);
      }
    }
    // and that is what the remark gives away: a line from door to door
    const c = w("says");
    k.pop($("#s01-e0"), c + 0.05, { from: 0.2, dur: 0.4 });
    tl.fromTo($("#s01-wayclip"), { clipPath: "inset(-20px 100% -20px 0%)" }, { clipPath: "inset(-20px 0% -20px 0%)", duration: w("child") + 0.35 - c, ease: "power1.inOut" }, c + 0.1);
    k.pop($("#s01-e1"), w("child") + 0.35, { from: 0.2, dur: 0.4 });
    k.rise($("#s01-where"), w("child") - 0.15, { y: 14, dur: 0.6 });
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.seg.start + 0.15, vol: 0.18 }, { name: "keys", at: ctx.word("no") }, { name: "keys", at: ctx.word("i") }];
  },
};
