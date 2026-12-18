// 04 · Press Call. The LOCAL RUN's record rail before and after: on "Call" a ring draws round
// the Call card ("You and the other side"); on "tab" the made-up call's tab, Call with Theo,
// fills its empty place; the recording at 0:03 wipes down over the rail and lines run from its two
// meters to what each one hears. SECONDS SAVED starts counting as the recording starts.

import { mount } from "./_mount.mjs";

// The rail's top 400 px, 1x capture pixels: the four record modes (idle), then the recorder.
const CROP = { x: 0, y: 0, w: 336, h: 400 };
const M = { x: 220, y: 214, w: 520 };

export default {
  id: "04",
  css: `
#s04 .mount .im1 { clip-path: inset(0 0 100% 0); }
#s04 .head { position: absolute; left: 880px; top: 236px; font: var(--display-w) 104px/1 var(--display); color: var(--ink); }
#s04 .quote { position: absolute; left: 884px; top: 362px; font: italic var(--serif-w) 38px/1.2 var(--serif); color: var(--ink2); }
#s04 .row { position: absolute; left: 880px; display: flex; align-items: baseline; gap: 22px; }
#s04 .row .k { width: 150px; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s04 .row .v { font: italic var(--serif-w) 36px/1.2 var(--serif); color: var(--ink); white-space: nowrap; }
#s04 .slot { position: absolute; left: 1052px; top: 690px; width: 400px; height: 70px; border: 2px dashed var(--line); border-radius: 14px; }
#s04 .chip { position: absolute; left: 1052px; top: 690px; height: 70px; display: flex; align-items: center; gap: 16px; padding: 0 28px 0 22px; background: var(--surface); border: 2px solid var(--ink); border-radius: 14px; box-shadow: 0 18px 40px -24px rgba(28,27,24,.45); }
#s04 .chip svg { width: 30px; height: 30px; stroke: var(--ink); stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; }
#s04 .chip span { font: 500 28px/1 Inter, sans-serif; color: var(--ink); white-space: nowrap; }
#s04 .chip i { font: 500 15px/1 "JetBrains Mono", monospace; font-style: normal; letter-spacing: 3px; color: var(--link); }
`,
  html(ctx) {
    const m = mount(ctx, ["idle@2x.png", "rec-maya@2x.png"], CROP, M, { id: "s04-m" });
    const { X, Y } = m;
    const spk = `<svg viewBox="0 0 24 24"><path d="M4 9.5h4l5-4v13l-5-4H4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/></svg>`;
    return `${ctx.fig(1, "THE RECORDER · LOCAL RUN")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s04-ring" x="${X(20) - 9}" y="${Y(99) - 9}" width="${X(315) - X(20) + 18}" height="${Y(167) - Y(99) + 18}" rx="16"/>
  <path pathLength="100" id="s04-l1" d="M${X(318)} ${Y(211)}L862 ${Y(211)}"/>
  <path pathLength="100" id="s04-l2" d="M${X(318)} ${Y(276)}L862 ${Y(276)}"/>
</svg>
<div class="head" id="s04-head">Call</div>
<div class="quote" id="s04-quote">“You and the other side”</div>
<div class="row" id="s04-r1" style="top:${Y(211) - 22}px"><span class="k">YOU</span><span class="v">her microphone</span></div>
<div class="row" id="s04-r2" style="top:${Y(276) - 22}px"><span class="k">COMPUTER</span><span class="v">the tab she picks, with its sound</span></div>
<div class="slot" id="s04-slot"></div>
<div class="chip" id="s04-chip">${spk}<span>Call with Theo</span><i>THE CALL'S TAB</i></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-m"), { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s04-m-cam"), { scale: 1.03, transformOrigin: "50% 30%" }, { scale: 1, duration: T, ease: "power1.out" }, S + 0.05);
    k.rise([$("#s04-head"), $("#s04-quote")], S + 0.1, { y: 16, dur: 0.7, stagger: 0.12 });
    k.rise([$("#s04-r1"), $("#s04-r2")], S + 0.35, { y: 12, dur: 0.6, stagger: 0.15 });
    k.fade($("#s04-slot"), S + 0.6, 0.5);
    const call = k.word(seg, "Call");
    k.draw([$("#s04-ring")], call - 0.15, 0.6, 0, "power2.inOut");
    const tab = k.word(seg, "tab");
    k.pop($("#s04-chip"), tab - 0.15, { from: 0.85, dur: 0.5 });
    tl.to($("#s04-slot"), { opacity: 0, duration: 0.3, ease: "none" }, tab);
    const rec = tab + 0.2;
    tl.fromTo($("#s04-m .im1"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.6, ease: "power2.inOut" }, rec);
    tl.to($("#s04-ring"), { opacity: 0, duration: 0.3, ease: "none" }, rec);
    k.counter(rec + 0.3, "SECONDS SAVED", 3, 2.6);
    k.draw([$("#s04-l1")], rec + 0.6, 0.5, 0, "power2.out");
    k.draw([$("#s04-l2")], k.word(seg, "sound") - 0.25, 0.5, 0, "power2.out");
  },
  sfx(ctx) {
    const rec = ctx.word("tab") + 0.2;
    return [
      { name: "tick", at: ctx.word("Call") - 0.1, vol: 0.22 },
      { name: "pencil", at: ctx.word("Call") - 0.1, vol: 0.12 },
      { name: "page", at: rec, vol: 0.14 },
      { name: "tick", at: rec + 1.1, vol: 0.16 },
      { name: "tick", at: rec + 1.95, vol: 0.16 },
      { name: "tick", at: rec + 2.8, vol: 0.16 },
    ];
  },
};
