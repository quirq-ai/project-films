// 06 · Redis cuts it off. The same machine, now with a name. The report's tube fills to the 32 MB
// mark; on "cuts" its pipe comes off at the joint, on "thrown away" the floor of the tube opens and
// the pile goes, the kettle with it. The limit's second half stands under the number, small.

import { base, own } from "./_mount.mjs";
import { billBox, billCss, billHtml } from "./_bill.mjs";
import { T as M } from "../../assets/plates/src/tubes-geo.mjs";

const tag = (cx) => `<rect class="a dr rg" pathLength="100" x="${cx - 62}" y="${M.floor - 68}" width="124" height="34" rx="5" stroke-width="4"/>`;

export default {
  id: "06",
  css: `${base("#s06")}${billCss("#s06")}
#s06 .name { left: ${M.x + M.w / 2 - 210}px; width: 420px; top: ${M.top + 43}px; }
#s06 .big { left: 1052px; top: 402px; font-size: 108px; color: var(--link); }
#s06 .or { left: 1056px; top: 530px; width: 330px; }
#s06 .conf { left: 1056px; top: 586px; }
#s06 .def { left: 1056px; top: 654px; font-size: 16px; letter-spacing: 2px; }
#s06 .off { left: 1238px; top: 826px; color: var(--link); }
`,
  html(ctx) {
    return `<div class="cam" id="s06-cam"><div class="pw">${own(ctx.plate("tubes"), "06")}</div>
<div class="name" id="s06-n0">THE MIDDLE</div><div class="name" id="s06-n1">REDIS</div>
<svg class="over" viewBox="0 0 1920 1080">${M.cx.map(tag).join("")}
<path class="a dr" id="s06-lim" pathLength="100" stroke-width="3.4" d="M${M.cx[2] - 85} ${M.t1 - 4 - M.rows * M.slab}H1042"/></svg>
<div class="big" id="s06-num">32 MB</div>
<div class="note or" id="s06-or">or 8 MB for 60 seconds</div>
<div class="code conf" id="s06-conf">client-output-buffer-limit
pubsub 32mb 8mb 60</div>
<div class="lab def" id="s06-def">THE DEFAULT</div>
<div class="note off" id="s06-off">cut off</div></div>
${billBox(billHtml("s06", { held: [["Redis", "in memory"]], ask: [true, true] }))}
${ctx.fig(4, "REDIS, AS IT COMES")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.counter(S, "HELD FOR THE REPORT", 17298, 0.1);
    k.fade($(".fig"), S, 0.4);
    tl.fromTo($("#s06-cam"), { scale: 1.05, transformOrigin: "590px 600px" }, { scale: 1, duration: 1.5, ease: "power3.out" }, S);
    // the middle gets a name
    tl.fromTo($("#s06-n0"), { opacity: 1, y: 0 }, { opacity: 0, y: -16, duration: 0.25, ease: "power2.in" }, w("Redis") - 0.22);
    tl.fromTo($("#s06-n1"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, w("Redis") + 0.02);
    // the pile keeps rising, from the 23 rows it had to the top
    const rows = $$(".K-pile .sl"), n0 = 23, a = S + 0.35, b = w("megabytes") + 0.1;
    rows.slice(n0).forEach((c, i) => {
      const t = a + (b - a) * (i / (rows.length - n0));
      tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, t);
      tl.fromTo(c, { y: -Math.max(26, 170 - i * 8) }, { y: 0, duration: 0.24, ease: "power2.in" }, t);
    });
    k.counter(a, "HELD FOR THE REPORT", 32286, b - a);
    // whose memory: the bill's first line
    tl.fromTo($("#s06-b1"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none" }, w("memory") - 0.25);
    k.rise($("#s06-h0"), w("memory") - 0.1, { y: 12, dur: 0.4 });
    const bill = $("#s06-bill");
    tl.fromTo(bill, { rotation: 0 }, { rotation: 1.6, duration: 0.16, ease: "power2.out" }, w("memory") - 0.1);
    tl.fromTo(bill, { rotation: 1.6 }, { rotation: 0, duration: 1.1, ease: "elastic.out(1,0.4)", immediateRender: false }, w("memory") + 0.06);
    // one for each listener
    $$(".rg").forEach((r, i) => {
      k.draw([r], w("each") - 0.05 + i * 0.22, 0.4, 0);
      tl.fromTo(r, { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, w("listener") + 1.0);
    });
    // thirty-two megabytes, by default
    k.draw($$(".K-s32 path, .K-s32 rect"), w("at") - 0.3, 0.5, 0.3);
    k.draw([$("#s06-lim")], w("megabytes") - 0.1, 0.4, 0);
    k.rise($("#s06-num"), w("thirty-two") - 0.08, { y: 20, dur: 0.5 });
    k.rise($("#s06-or"), w("megabytes") + 0.35, { y: 10, dur: 0.45 });
    k.rise([$("#s06-conf"), $("#s06-def")], w("megabytes") + 0.6, { y: 8, dur: 0.45, stagger: 0.1 });
    // it cuts the slow one off
    const c = w("cuts") + 0.16;
    k.pulseMeter(c, 1.4);
    tl.fromTo($(".K-joint"), { opacity: 1, scale: 1, transformOrigin: "50% 50%" }, { opacity: 0, scale: 1.5, duration: 0.14, ease: "power2.out" }, c - 0.06);
    tl.fromTo($(".K-o3b"), { x: 0, y: 0, rotation: 0, transformOrigin: "100% 50%" }, { x: 22, y: 9, rotation: -9, duration: 0.5, ease: "back.out(2.4)" }, c);
    tl.fromTo($(".K-o3b"), { opacity: 1 }, { opacity: 0.45, duration: 0.5, ease: "none" }, c + 0.4);
    k.rise($("#s06-off"), w("off") - 0.15, { y: 8, dur: 0.35 });
    // and its pile is thrown away
    const d = w("thrown") - 0.05;
    tl.fromTo($(".K-flaps .fl"), { rotation: 0, svgOrigin: "747 757" }, { rotation: 78, duration: 0.2, ease: "power2.in" }, d);
    tl.fromTo($(".K-flaps .fr"), { rotation: 0, svgOrigin: "909 757" }, { rotation: -78, duration: 0.2, ease: "power2.in" }, d);
    rows.forEach((r, i) => tl.fromTo(r, { y: 0 }, { y: 46 + i * 8 + 12, duration: 0.2 + i * 0.011, ease: "power2.in", immediateRender: false }, d + 0.1 + i * 0.009));
    k.counter(d + 0.15, "HELD FOR THE REPORT", 0, 0.6);
  },
  sfx(ctx) {
    const w = ctx.word;
    return [
      { name: "seal", at: w("Redis") + 0.05, vol: 0.2 }, { name: "page", at: w("memory"), vol: 0.22 }, { name: "tick", at: w("each"), vol: 0.16 }, { name: "tick", at: w("each") + 0.22, vol: 0.16 }, { name: "tick", at: w("each") + 0.44, vol: 0.16 },
      { name: "lock", at: w("cuts") + 0.14, vol: 0.34 }, { name: "whoosh", at: w("thrown"), vol: 0.3 },
    ];
  },
};
