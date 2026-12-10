// 09 · The vault (night). The store plate (assets/plates/src/vault.mjs, from src/vault.js):
// the push password, the AES-256-GCM seal, the sealed blob with the local run's own bytes,
// its vault.json entry, the random IV, the key file, the folder that holds both, and the
// Windows route. The frame engraves, then each part lands on its word: the password on
// "password", the seal (the accent layer) on "sealed", the blob and its record on "AES", the
// key file on "key", the folder and its caveat on "beside", DPAPI on "Windows" and "account".

import { PL } from "./_mount.mjs";

export default {
  id: "09",
  css: `
#s09 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s09 .plate-svg .K { color: var(--ink); }
#s09 .plate-svg .K text { fill: var(--ink2); }
#s09 .plate-svg .K-pw { color: var(--link); }
#s09 .plate-svg .K-side text.serif-i { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(5, "THE VAULT · src/vault.js")}
<div class="pw" id="s09-pw">${ctx.plate("vault")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const sealed = k.word(seg, "sealed");
    k.drawPlate(svg, S, T, { acc: sealed - 0.1, lbl: 0.9, mainSpread: 0.12, detSpread: 0.14, accSpread: 0.5 });
    tl.fromTo(el.querySelector("#s09-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const aes = k.word(seg, "AES");
    const at = {
      pw: k.word(seg, "password") - 0.1,
      blob: aes - 0.1,
      iv: aes + 0.25,
      json: aes + 0.6,
      key: k.word(seg, "key") - 0.1,
      side: k.word(seg, "beside") - 0.1,
      win: k.word(seg, "Windows") - 0.15,
      acct: k.word(seg, "account") - 0.1,
    };
    for (const [key, t] of Object.entries(at)) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line,ellipse,polyline,polygon"));
      if (strokes.length) k.draw(strokes, t, 0.6, 0.12, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.05 }, t + 0.2);
    }
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("sealed") + 0.05, vol: 0.28 },
      { name: "lock", at: ctx.word("key") + 0.1, vol: 0.16 },
    ];
  },
};
