// 10 · Postgres cuts nobody off. The same machine with a third name. On "share" the glass between the
// tubes goes up and there is one pile for all three. The two that keep up read at its top; the
// report is stuck at the bottom, on the kettle, and everything above it has to stay. The shop's name
// is struck off the bill and its hand lets go.

import { base } from "./_mount.mjs";
import { billBox, billCss, billHtml } from "./_bill.mjs";
import { T as M, level } from "../../assets/plates/src/tubes-geo.mjs";

const top = level(11 / 43), bottom = level(0); // a quarter full: 265,000 sales saved (the lab)
const tag = (cx) => `<rect class="a dr rg" pathLength="100" x="${cx - 62}" y="${M.floor - 68}" width="124" height="34" rx="5" stroke-width="4"/>`;

export default {
  id: "10",
  css: `${base("#s10")}${billCss("#s10")}
#s10 .name { left: ${M.x + M.w / 2 - 210}px; width: 420px; top: ${M.top + 43}px; }
#s10 .big { left: 1052px; top: 402px; font-size: 108px; color: var(--link); }
#s10 .disk { left: 1056px; top: 514px; width: 330px; }
#s10 .kept { left: 1278px; top: 666px; width: 130px; font-size: 25px; color: var(--link); }
`,
  html(ctx) {
    return `<div class="cam" id="s10-cam"><div class="pw">${ctx.plate("tank")}</div>
<div class="name" id="s10-n0">NATS</div><div class="name" id="s10-n1">POSTGRES</div>
<svg class="over" viewBox="0 0 1920 1080">${M.cx.map(tag).join("")}
<path class="a dr" id="s10-lim" pathLength="100" stroke-width="3.4" d="M${M.cx[0] - 85} ${level(1)}H1042"/>
<path class="a dr" id="s10-br" pathLength="100" d="M1250 ${top - 12}H1262V${bottom + 12}H1250" stroke-width="2.6"/></svg>
<div class="big" id="s10-num">8 GB</div>
<div class="note disk" id="s10-disk">on disk, one pile for<br>the whole server;<br>a restart empties it</div>
<div class="note kept" id="s10-kept">kept for<br>the report</div></div>
${billBox(billHtml("s10", { held: [["NATS", "in memory"], ["Postgres", "one pile, on disk"]], paid: ["the report", "the shop"], old: [0], strike: [1], amounts: ["then the report, too"], hands: { l: "shop" } }))}
${ctx.fig(8, "POSTGRES, LISTEN AND NOTIFY")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.counter(S, "HELD FOR THE REPORT", 1, 0.1);
    k.fade($(".fig"), S, 0.4);
    tl.fromTo($("#s10-cam"), { scale: 1.05, transformOrigin: "590px 600px" }, { scale: 1, duration: 1.4, ease: "power3.out" }, S);
    // a third name
    const n = w("Postgres") - 0.08;
    tl.fromTo($("#s10-n0"), { opacity: 1, y: 0 }, { opacity: 0, y: -16, duration: 0.22, ease: "power2.in" }, n - 0.2);
    tl.fromTo($("#s10-n1"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, n);
    tl.fromTo($("#s10-h0"), { opacity: 1 }, { opacity: 0, duration: 0.18, ease: "none" }, n - 0.1);
    k.rise($("#s10-h1"), n + 0.08, { y: 12, dur: 0.4 });
    // nobody is cut off, and the shop is not slowed: its name comes off the bill
    const i = w("nobody") - 0.05, bill = $("#s10-bill");
    $$(".rg").forEach((r, j) => {
      k.draw([r], i + j * 0.16, 0.36, 0);
      tl.fromTo(r, { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, i + 1.2);
    });
    tl.fromTo($("#s10-pn1"), { opacity: 1 }, { opacity: 0, duration: 0.16, ease: "none" }, i);
    tl.fromTo($("#s10-o1"), { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none" }, i);
    k.strike($("#s10-s1"), i, 0.3);
    tl.fromTo($("#s10-a0"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, i + 0.1);
    tl.fromTo($$(".hd-l"), { x: 0, opacity: 1 }, { x: -200, opacity: 0, duration: 0.5, ease: "power2.in" }, i + 0.3);
    tl.fromTo(bill, { rotation: 1.2 }, { rotation: 1.2, duration: 0.1 }, S);
    tl.fromTo(bill, { rotation: 1.2 }, { rotation: 0, duration: 1.3, ease: "elastic.out(1,0.35)", immediateRender: false }, i + 0.45);
    // one pile, shared: the glass between the tubes goes up
    const g = w("share") - 0.15;
    tl.fromTo($(".K-walls"), { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.75, ease: "power2.inOut" }, g);
    const rows = $$(".K-pile .sl"), N = 11, a = g + 0.45, b = w("stays") + 0.1;
    tl.fromTo(rows.slice(N), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    rows.slice(0, N).forEach((r, j) => {
      const t = a + (b - a) * (j / N);
      tl.fromTo(r, { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, t);
      tl.fromTo(r, { y: -Math.max(60, 250 - j * 12) }, { y: 0, duration: 0.3, ease: "power2.in" }, t);
    });
    k.counter(a, "HELD FOR THE REPORT", 260001, b - a + 0.3);
    // the two that keep up ride on top of it
    const r12 = $(".K-r12"), y0 = 336, y1 = 256; // from the empty pile's top to a quarter full
    tl.fromTo(r12, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, a + 0.3);
    tl.fromTo(r12, { y: y0 }, { y: y1, duration: b - a, ease: "none" }, a + 0.3);
    // up to eight gigabytes
    const e = w("eight") - 0.08;
    k.draw($$(".K-s8 path, .K-s8 rect"), g + 0.2, 0.5, 0.4);
    k.rise($("#s10-num"), e, { y: 20, dur: 0.5 });
    k.draw([$("#s10-lim")], e + 0.05, 0.5, 0);
    k.rise($("#s10-disk"), w("gigabytes") + 0.4, { y: 10, dur: 0.45 });
    // it stays until the slowest has read it
    const q = w("slowest") - 0.2;
    tl.fromTo($(".K-r3"), { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out" }, q);
    k.draw([$("#s10-br")], q + 0.1, 0.4, 0);
    k.rise($("#s10-kept"), q + 0.2, { y: 8, dur: 0.4 });
    k.pulseMeter(q, 1.4);
  },
  sfx(ctx) {
    const w = ctx.word;
    return [
      { name: "seal", at: w("Postgres"), vol: 0.2 }, { name: "page", at: w("nobody") + 0.3, vol: 0.3 }, { name: "whoosh", at: w("share") - 0.1, vol: 0.2 },
      { name: "tick", at: w("eight"), vol: 0.22 }, { name: "tick", at: w("slowest"), vol: 0.24 },
    ];
  },
};
