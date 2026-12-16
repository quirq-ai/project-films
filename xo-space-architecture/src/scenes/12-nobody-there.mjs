// 12 · The app is switched off. The hut is dark, the tea shop's window is lit, and the log goes on
// growing: five lines in ten minutes, on a clock that runs a hundred times faster. The notes stay as
// they were. Five bells would have rung, and the hut is empty.
import { withKit } from "./_motion.mjs";
import { LOOP, NIGHT, nightCss, stage } from "./_night.mjs";

const sec = (s) => s.split(":").reduce((a, b) => a * 60 + +b, 0);
const OFF = sec("04:27:11"), DONE = sec("04:37:29"), LINES = ["04:29:04", "04:31:10", "04:33:16", "04:35:22", "04:37:28"].map(sec);
const GO = 3.6, at = (t) => GO + (t - OFF) / 100; // the clock starts running at GO seconds into the scene

export default {
  id: "12",
  css: `${nightCss("#s12")}
#s12 .ag { left: 1146px; top: 548px; color: var(--ink); text-shadow: 0 0 9px var(--bg), 0 0 5px var(--bg), 0 0 5px var(--bg); }
#s12 .over .ld { stroke: var(--ink2); stroke-width: 1.6; }`,
  html(ctx) {
    return `${ctx.fig(8, "LOCAL RUN")}
<div class="ttl" id="s12-ttl">Nobody there to hear a bell</div>
${stage(ctx, "s12", { more: `<path class="lp" id="s12-lp" pathLength="100" d="${LOOP}"/><path class="ld" id="s12-ld" pathLength="100" d="M1404 560C1430 553 1450 538 1466 516"/>` })}
<div class="say ag" id="s12-ag">the agent works on</div>
<div class="clock" id="s12-ck"><b id="s12-c">04:27:08</b><span>UTC</span></div>
<div class="sm pace" id="s12-p">SHOWN A HUNDRED TIMES FASTER</div>
<div class="sm fine" id="s12-f">A STAND-IN MODEL SET THE PACE,<br>ONE CHANGE EVERY TWO MINUTES</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const sq = $("#s12-sq"), ck = $("#s12-c"), off = w("off") - 0.02, bells = [1, 2, 3, 4, 5].map((i) => $("#s12-g" + i)), rung = w("rung") - 0.1;
    k.rise($("#s12-ttl"), S + 0.1, { y: 14, dur: 0.5 });
    tl.fromTo(sq, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.05);
    tl.fromTo($(".rib"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.3);
    tl.fromTo([$("#s12-log"), $("#s12-nb")], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.15);
    tl.fromTo($("#s12-bmk"), { opacity: 0, scaleX: 0, transformOrigin: "0% 50%" }, { opacity: 1, scaleX: 1, duration: 0.4, ease: "power3.out" }, S + 0.65);
    // notes that aren't there yet
    $$("#s12-nb .r").forEach((r, i) => { if (i) r.querySelectorAll("i,b,span").forEach((x) => { x.style.visibility = "hidden"; }); });
    // the lamp goes out; only the agent's window is left
    H.run((t) => {
      const on = H.s01(t, 0, 0.35) * (1 - H.s01(t, off - 0.06, off + 0.12));
      H.look(sq, 26 + 360 * Math.min(t, off), on);
      const s = t < off ? G.OFF - (off - t) : G.OFF + Math.max(0, Math.min(G.DONE - G.OFF, (t - G.GO) * 100));
      ck.textContent = H.hms(s);
      bells.forEach((b, i) => H.bell(b, t, [rung + i * 0.3]));
    });
    k.rise($("#s12-ck"), S + 0.5, { y: 10, dur: 0.4 });
    k.fade($("#s12-p"), S + G.GO - 0.15, 0.25);
    k.rise($("#s12-ag"), S + w("agent") - 0.1, { y: 10, dur: 0.4 });
    k.draw([$("#s12-ld")], S + w("agent") + 0.15, 0.35, 0);
    G.AT.forEach((a, i) => {
      const r = $("#s12-log-r" + (i + 1));
      H.wipe([r.querySelector("i"), r.querySelector("span")], S + a, 0.4, 0.08);
    });
    k.rise($("#s12-f"), S + w("minutes") - 0.1, { y: 8, dur: 0.4 });
    H.to($("#s12-p"), { opacity: 1 }, { opacity: 0 }, S + 10.1, 0.3, "none");
    // five rings, and nobody in
    tl.fromTo(bells, { opacity: 0 }, { opacity: 0.85, duration: 0.3, ease: "none", stagger: 0.06 }, S + w("bell") - 0.15);
    k.draw([$("#s12-lp")], S + w("nobody") - 0.1, 0.7, 0);
  }, { ...NIGHT, OFF, DONE, GO, AT: LINES.map(at) }),
  sfx(ctx) {
    const s = ctx.seg.start, r = ctx.word("rung") - 0.1;
    return [{ name: "lock", at: ctx.word("off") - 0.05, vol: 0.3 }, ...LINES.map((x) => ({ name: "keys", at: s + at(x), vol: 0.13 })), ...[0, 1, 2, 3, 4].map((i) => ({ name: "bell", at: r + i * 0.3, vol: 0.06 }))];
  },
};
