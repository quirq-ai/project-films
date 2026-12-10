// 06 · Sign in. The connect page in its sign-in state, from the LOCAL RUN (FACTS.md: server.mjs
// at 2b7fda8 on this Mac with a stand-in `claude`; nothing signed in). Step 1 is ringed on
// "sign", the code field on "paste", the Connect button on "back"; the HUD's SIGN-INS ticks
// 0 to 1 as the code goes back (server.mjs:87; the LOCAL RUN's page then read "Remote Control is
// on", scene 07). The page is the product's own; nothing on it is covered or retouched.

import { mount } from "./_mount.mjs";

const CROP = { x: 466, y: 34, w: 668, h: 316 };
const M = { x: 250, y: 238, w: 940 };

export default {
  id: "06",
  css: `
#s06 .callout-label { left: 1250px; }
`,
  html(ctx) {
    const m = mount(ctx, "connect-login@2x.png", CROP, M, { id: "s06-m" });
    const { X, Y } = m;
    // capture pixels (1x): step 1 497..806 x 143..168; field 497..1103 x 222..266; button 497..594 x 275..318
    const ring = `<rect pathLength="100" id="s06-k0" x="${X(497) - 8}" y="${Y(143) - 8}" width="${X(806) - X(497) + 18}" height="${Y(168) - Y(143) + 16}" rx="8"/>`;
    const lead0 = `<path pathLength="100" id="s06-k1" d="M${X(806) + 20} ${Y(155)}H1232"/>`;
    const box = `<rect pathLength="100" id="s06-k2" x="${X(497) - 8}" y="${Y(222) - 8}" width="${X(1103) - X(497) + 16}" height="${Y(266) - Y(222) + 16}" rx="8"/>`;
    const lead1 = `<path pathLength="100" id="s06-k3" d="M${X(1103) + 10} ${Y(244)}H1232"/>`;
    const btn = `<rect pathLength="100" id="s06-k4" x="${X(497) - 8}" y="${Y(275) - 8}" width="${X(594) - X(497) + 16}" height="${Y(318) - Y(275) + 16}" rx="8"/>`;
    const lead2 = `<path pathLength="100" id="s06-k5" d="M${X(594) + 10} ${Y(296)}H1232"/>`;
    return `${ctx.fig(3, "THE CONNECT PAGE · LOCAL RUN")}
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${ring}${lead0}${box}${lead1}${btn}${lead2}</svg>
<div class="callout-label" id="s06-l0" style="top:${Y(155) - 18}px">your Claude subscription</div>
<div class="callout-label" id="s06-l1" style="top:${Y(244) - 18}px">the code it shows</div>
<div class="callout-label" id="s06-l2" style="top:${Y(296) - 18}px">back into the page</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s06-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s06-m-cam"), { scale: 1.03, transformOrigin: "30% 30%" }, { scale: 1, duration: T, ease: "none" }, S);
    const sign = k.word(seg, "sign") - 0.1;
    k.draw([$("#s06-k0")], sign, 0.55, 0, "power2.inOut");
    k.draw([$("#s06-k1")], sign + 0.35, 0.4, 0, "power2.out");
    k.rise($("#s06-l0"), sign + 0.55, { y: 8, dur: 0.5 });
    const paste = k.word(seg, "paste") - 0.1;
    k.draw([$("#s06-k2")], paste, 0.6, 0, "power2.inOut");
    k.draw([$("#s06-k3")], paste + 0.4, 0.3, 0, "power2.out");
    k.rise($("#s06-l1"), paste + 0.55, { y: 8, dur: 0.5 });
    const back = k.word(seg, "back") - 0.1;
    k.draw([$("#s06-k4")], back, 0.45, 0, "power2.inOut");
    k.draw([$("#s06-k5")], back + 0.3, 0.3, 0, "power2.out");
    k.rise($("#s06-l2"), back + 0.45, { y: 8, dur: 0.5 });
    k.counter(k.word(seg, "page") + 0.1, "SIGN-INS", 1, 0.4);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("sign") - 0.05, vol: 0.14 }, { name: "bell", at: ctx.word("page") + 0.1, vol: 0.2 }];
  },
};
