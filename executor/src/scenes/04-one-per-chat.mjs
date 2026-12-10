// 04 · One per chat. The README's "How it fits" (README.md:12-23) as the plate `fit`: the
// Agents Hub, the OpenAI Agents API session and Launchpad engrave first; then the README's
// steps draw on as the narrator names them: a chat on "chat", 1 the session on "opens",
// 2 the app on "Launchpad", 3 the image (supervisor, codex exec-server, the health probe) on
// "executor", the accent DIALS OUT on "dials", and 4 the deletion on "ends".

import { PL } from "./_mount.mjs";

export default {
  id: "04",
  css: `
#s04 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s04 .plate-svg .K { color: var(--ink); }
#s04 .plate-svg .K text { fill: var(--ink2); }
#s04 .plate-svg .K-chat { color: var(--ink2); }
#s04 .plate-svg .K-dial { color: var(--link); }
#s04 .plate-svg .K-dial text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(2, "HOW IT FITS · README.md")}
<div class="pw" id="s04-pw">${ctx.plate("fit")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.9, lblSpan: 0.8, mainSpread: 0.08, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s04-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      chat: k.word(seg, "chat") - 0.05,
      1: k.word(seg, "opens") - 0.15,
      2: k.word(seg, "Launchpad") - 0.15,
      3: k.word(seg, "executor") - 0.25,
      dial: k.word(seg, "dials") - 0.15,
      4: k.word(seg, "ends") - 0.45,
    };
    const dur = { chat: 0.7, 1: 0.8, 2: 0.8, 3: 0.9, dial: 0.8, 4: 0.7 };
    for (const key of ["chat", "1", "2", "3", "dial", "4"]) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect,line")), at[key], dur[key], key === "3" ? 0.5 : 0.15, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.07 }, at[key] + 0.2);
    }
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("dials") - 0.1, vol: 0.16 }];
  },
};
