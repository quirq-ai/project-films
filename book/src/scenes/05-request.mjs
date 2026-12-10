// 05 · Request. The live request form after clicking Tuesday 1:00pm (nothing typed, nothing
// sent), cropped to the form itself. A bracket gathers the three fields on "name"; on
// "held" a HELD seal stamps (with the lock mark) and its line reaches the form's own
// promise; the caption block holds the chosen time.

import { mount } from "./_mount.mjs";

const CROP = { x: 701, y: 228, w: 478, h: 598 };
const M = { x: 1080, y: 200, w: 520 };

export default {
  id: "05",
  css: `
#s05 .cap { bottom: 214px; width: 740px; }
#s05 .cap-line { max-width: 740px; }
#s05 .callout-label.l { text-align: right; }
#s05 .seal { position: absolute; left: 120px; top: 238px; display: flex; align-items: center; gap: 14px; padding: 13px 24px 13px 20px; border: 2px solid var(--link); border-radius: 999px; font: 500 22px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--link); background: color-mix(in oklab, var(--surface) 80%, transparent); }
#s05 .seal svg { width: 20px; height: 24px; stroke: var(--link); stroke-width: 2.2; fill: none; }
#s05 .seal b { color: var(--ink); font-weight: 600; letter-spacing: 2px; }
`,
  html(ctx) {
    const m = mount(ctx, "live-form@2x.png", CROP, M, { id: "s05-m" });
    const { X, Y } = m;
    const bx = X(723), by0 = Y(330), by1 = Y(570);
    const ux0 = X(733), ux1 = X(1103), uy = Y(306);
    return `${ctx.fig(2, "THE REQUEST · LIVE, 10 DEC 2026")}
${m.html}
<div class="seal" id="s05-seal"><svg viewBox="0 0 16 18"><rect x="2" y="8" width="12" height="9" rx="1.5"/><path d="M4.5 8V5.5a3.5 3.5 0 0 1 7 0V8"/></svg>HELD <span>·</span> <b>PENDING</b></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s05-br" d="M${bx + 12} ${by0}L${bx} ${by0}L${bx} ${by1}L${bx + 12} ${by1}"/>
  <path pathLength="100" id="s05-bl" d="M${bx - 4} ${Math.round((by0 + by1) / 2)}L${bx - 60} ${Math.round((by0 + by1) / 2)}"/>
  <path pathLength="100" id="s05-ul" d="M${ux0} ${uy}L${ux1} ${uy}"/>
  <path pathLength="100" id="s05-sl" d="M500 262L${ux0 - 14} ${uy}"/>
</svg>
<div class="callout-label l" id="s05-t1" style="right:${1920 - (bx - 72)}px;top:${Math.round((by0 + by1) / 2) - 20}px">a name, an email, a topic</div>
${ctx.cap("s05", { big: "1:00", unit: "pm · Tue 15 Dec", title: "Held at once", line: "Pending and confirmed requests both hold their time." })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s05-m"), { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s05-m-cam"), { scale: 1.02, transformOrigin: "50% 30%" }, { scale: 1, duration: 1.4, ease: "power2.out" }, S);
    const name = k.word(seg, "name") - 0.1;
    k.draw([$("#s05-br")], name, 0.6, 0, "power2.inOut");
    k.draw([$("#s05-bl")], name + 0.4, 0.3, 0, "power2.out");
    k.rise($("#s05-t1"), name + 0.55, { y: 10, dur: 0.5 });
    const held = k.word(seg, "held");
    tl.fromTo($("#s05-seal"), { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: 0.45, ease: "power4.out" }, held - 0.1);
    k.draw([$("#s05-sl")], held + 0.25, 0.5, 0, "power2.inOut");
    k.draw([$("#s05-ul")], held + 0.6, 0.5, 0, "power2.out");
    k.capBlock("s05", k.word(seg, "once") - 0.2);
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("held") - 0.05, vol: 0.4 }];
  },
};
