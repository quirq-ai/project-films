// 19 · The quick part. Container 7 hangs from the rule. Then a stopwatch runs over the article's
// own measurement, at eight times its speed and labelled so: from nothing to the first recorded
// transaction, 31 seconds, with the four stretches of work named as the hand passes them.

import { box, PL, plateCss } from "./_mount.mjs";

// [what, seconds, starts at]: the article's phases, added up in fours (private-networks, figure 4)
const ROWS = [["identities for everyone", "12.9", 0], ["the companies and the service join", "7.4", 12.9], ["the program goes in", "7.9", 20.3], ["the first transaction", "2.5", 28.2]];

export default {
  id: "19",
  css: `${plateCss("#s19", { hl: "arc hand ropesd" })}
#s19 .pw { position: absolute; ${box(PL)}; }
#s19 .plate-svg .K-seams { color: var(--surface); }
#s19 .plate-svg .K-ropesd { color: var(--ink2); }
#s19 .x8 { position: absolute; left: 634px; width: 400px; top: 800px; text-align: center; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s19 .fig2 { position: absolute; left: 1160px; top: 262px; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s19 .row { position: absolute; left: 1160px; width: 650px; height: 52px; display: flex; justify-content: space-between; align-items: baseline; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s19 .ln { position: absolute; left: 1160px; width: 650px; height: 1.6px; background: var(--line); }
#s19 .row b { font: 500 27px/1 "JetBrains Mono", monospace; color: var(--ink2); }
#s19 .big { position: absolute; left: 1152px; top: 552px; font: var(--display-w) 232px/1 var(--display); color: var(--link); white-space: nowrap; }
#s19 .big small { font-size: 92px; margin-left: 18px; color: var(--ink); }
#s19 .src { position: absolute; left: 1160px; top: 802px; font: 500 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    return `${ctx.fig(16, "THE RULE, AND THE SOFTWARE UNDER IT")}
<div class="pw" id="s19-pw">${ctx.plate("watch")}</div>
<div class="x8" id="s19-x8">SHOWN 8 TIMES FASTER</div>
<div class="fig2" id="s19-f2">A TEST NETWORK, FROM NOTHING</div>
${ROWS.map((r, i) => `<div class="ln" style="top:${357 + i * 60}px"></div>`).join("")}
${ROWS.map(([t, s], i) => `<div class="row" id="s19-r${i}" style="top:${306 + i * 60}px"><span>${t}</span><b>${s} s</b></div>`).join("")}
<div class="big" id="s19-big">31<small>seconds</small></div>
<div class="src" id="s19-src">MEASURED FOR THE ARTICLE, DEC 2026<br>ONE SMALL SERVER, TWO COMPANIES, BY SCRIPT</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    const K = (key) => svg.querySelector(".K-" + key);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // everything hangs on the rule: the sign first, then the container's weight on it, large and
    // in the middle, until the watch needs the room
    const pw = $("#s19-pw"), big = { x: 639, scale: 1.3, transformOrigin: "81px 90px" };
    tl.fromTo(pw, { ...big, scale: 1.36 }, { ...big, duration: 2.4, ease: "power2.out" }, S);
    tl.fromTo(pw, { ...big }, { x: 0, scale: 1, duration: 0.8, ease: "power3.inOut", immediateRender: false }, w("software") - 0.62);
    k.group(svg, "ropesd", S, { dur: 0.3 });
    k.group(svg, "ruled rule", S + 0.1, { dur: 0.5, spread: 0.2, txt: 0.2 });
    k.group(svg, "sling", w("everything") - 0.2, { dur: 0.4, spread: 0.15 });
    k.group(svg, "boxd box", w("everything"), { dur: 0.45, spread: 0.25 });
    const hung = ["ropesd", "ruled", "rule", "sling", "boxd", "box"].map(K);
    tl.fromTo(hung, { rotation: 3.2, svgOrigin: "90 70" }, { rotation: 0, duration: 4.6, ease: "elastic.out(1.1, 0.22)" }, w("hangs"));
    k.pulseMeter(w("rule") - 0.1, 1.5);
    // the watch
    k.group(svg, "watchd watch", w("software") - 0.2, { dur: 0.6, spread: 0.35 });
    k.group(svg, "dial", w("software") + 0.2, { txt: 0, each: 0.08 });
    k.group(svg, "hand", w("quick") - 0.15, { dur: 0.3 });
    // 30.7 seconds at eight times the speed, the hand straight from 60 to just past 30
    const RUN = 30.7 / 8, start = w("seconds") + 0.3 - RUN;
    // four empty lines beside it, for what the time went on
    tl.fromTo(el.querySelectorAll(".ln"), { scaleX: 0, transformOrigin: "0 50%" }, { scaleX: 1, duration: 0.55, ease: "power2.out", stagger: 0.1 }, w("is") - 0.1);
    k.fade($("#s19-f2"), w("test") - 0.1, 0.4);
    k.fade($("#s19-x8"), start - 0.3, 0.4);
    tl.fromTo(K("hand"), { rotation: 0, svgOrigin: "660 470" }, { rotation: 30.7 * 6, duration: RUN, ease: "none" }, start);
    k.draw([...K("arc").querySelectorAll("path")], start, RUN, 0, "none");
    k.group(svg, "seams", start - 0.4, { dur: 0.2 });
    [0, 12.9, 20.3, 28.2].forEach((s, i) => k.rise($(`#s19-r${i}`), start + s / 8 - (i ? 0.05 : 0.1), { y: 12, dur: 0.4 }));
    k.rise($("#s19-big"), w("thirty-one") - 0.1, { y: 26, dur: 0.55 });
    k.fade($("#s19-src"), w("thirty-one") + 0.2, 0.4);
  },
  sfx(ctx) {
    const end = ctx.word("seconds") + 0.3;
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.12 },
      { name: "seal", at: ctx.word("hangs"), vol: 0.24 },
      { name: "tick", at: ctx.word("quick"), vol: 0.22 },
      { name: "keys", at: end - 3.8, vol: 0.14 },
      { name: "tick", at: end, vol: 0.34 },
    ];
  },
};
