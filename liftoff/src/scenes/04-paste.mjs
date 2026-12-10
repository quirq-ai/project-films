// 04 · Paste. The real Add an app dialog (local run, 10 Dec 2026, scratch HOME, served on
// 127.0.0.1) with the README's three example commands pasted in; the dialog was never saved
// and nothing was sent anywhere (the parsing runs in the page). Callouts land on the words:
// the pasted commands on "Paste", the registry and the image inside the parsed image on
// "registry" and "image", the push username on "account", the empty password field and its
// promise on "password" (public/app.js:943-944).

import { mount } from "./_mount.mjs";

const CROP = { x: 476, y: 158, w: 648, h: 478 };
const M = { x: 600, y: 222, w: 860 };

export default {
  id: "04",
  css: `
#s04 .callout-label.r { left: 1500px; }
#s04 .callout-label.l { right: 1360px; text-align: right; }
`,
  html(ctx) {
    const m = mount(ctx, "local-paste@2x.png", CROP, M, { id: "s04-m" });
    const { X, Y } = m;
    // capture pixels (1x) of the parts the narrator names
    const box = [X(500), Y(249), X(1100), Y(331)];
    const reg = [X(502), X(647)];
    const img = [X(655), X(863)];
    const yi = Y(507);
    const usr = [X(489), Y(548), X(795), Y(589)];
    const pw = [X(803), Y(546), X(1112), Y(631)];
    const yb = Y(290);
    const yu = Y(568);
    const yp = Y(589);
    return `${ctx.fig(1, "ADD AN APP · LOCAL RUN, README EXAMPLE")}
<div class="rig" id="s04-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s04-c1" x="${box[0]}" y="${box[1]}" width="${box[2] - box[0]}" height="${box[3] - box[1]}" rx="10"/>
  <path pathLength="100" id="s04-l1" d="M${box[0] - 4} ${yb}L572 ${yb}"/>
  <path pathLength="100" id="s04-c2" d="M${reg[0]} ${yi}L${reg[1]} ${yi}"/>
  <path pathLength="100" id="s04-l2" d="M${reg[0] - 4} ${yi}L572 ${yi}"/>
  <rect pathLength="100" id="s04-c3" x="${usr[0]}" y="${usr[1]}" width="${usr[2] - usr[0]}" height="${usr[3] - usr[1]}" rx="8"/>
  <path pathLength="100" id="s04-l3" d="M${usr[0] - 4} ${yu}L572 ${yu}"/>
  <path pathLength="100" id="s04-c4" d="M${img[0]} ${yi}L${img[1]} ${yi}"/>
  <path pathLength="100" id="s04-l4" d="M${img[1] + 4} ${yi}L1488 ${yi}"/>
  <rect pathLength="100" id="s04-c5" x="${pw[0]}" y="${pw[1]}" width="${pw[2] - pw[0]}" height="${pw[3] - pw[1]}" rx="8"/>
  <path pathLength="100" id="s04-l5" d="M${pw[2] + 4} ${yp}L1488 ${yp}"/>
</svg>
<div class="callout-label l" id="s04-t1" style="top:${yb - 20}px">three commands, pasted</div>
<div class="callout-label l" id="s04-t2" style="top:${yi - 20}px">the registry</div>
<div class="callout-label l" id="s04-t3" style="top:${yu - 20}px">the push account</div>
<div class="callout-label r" id="s04-t4" style="top:${yi - 20}px">the image</div>
<div class="callout-label r" id="s04-t5" style="top:${yp - 20}px">asked for once</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s04-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    tl.fromTo($("#s04-rig"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    const beats = [["Paste", 1], ["registry", 2], ["push", 3], ["image", 4], ["password", 5]];
    for (const [w, i] of beats) {
      const t = k.word(seg, w) - 0.12;
      k.draw([$(`#s04-c${i}`)], t, 0.55, 0, "power2.inOut");
      k.draw([$(`#s04-l${i}`)], t + 0.3, 0.35, 0, "power2.out");
      k.rise($(`#s04-t${i}`), t + 0.45, { y: 10, dur: 0.5 });
    }
  },
};
