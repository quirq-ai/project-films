// 10 · The run (night). The run plate (CONTRIBUTING.md:102-108 and the build sub-channel's
// record, FACTS.md): five steps from the opening commit 045e633 (18:37:40 UTC, 29 Oct 2026)
// to the collect commit c96f665 (18:54:57). Step 1 is engraved; the task starts on "task";
// the box (what happened inside the sandbox, from the Done turn) on "sandbox"; the
// 17 MIN 17 S bracket on "Seventeen"; collect on "collected" (the HUD's sixth message, the
// Done turn); close on "Done".

import { PL } from "./_mount.mjs";

export default {
  id: "10",
  css: `
#s10 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s10 .plate-svg .K { color: var(--ink); }
#s10 .plate-svg .K text { fill: var(--ink2); }
#s10 .plate-svg .K-span { color: var(--link); }
#s10 .plate-svg .K-span text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(6, "THE RUN · 29 OCT 2026, FROM THE RECORD")}
<div class="pw" id="s10-pw">${ctx.plate("run")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, Math.min(T, 2.4), { acc: false, lbl: 0.4, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo(el.querySelector("#s10-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const at = {
      start: k.word(seg, "task") - 0.1,
      box: k.word(seg, "sandbox") - 0.2,
      span: k.word(seg, "Seventeen") - 0.15,
      collect: k.word(seg, "collected") - 0.15,
      done: k.word(seg, "Done") - 0.2,
    };
    for (const key of Object.keys(at)) {
      const g = svg.querySelector(".K-" + key);
      if (!g) continue;
      k.draw(Array.from(g.querySelectorAll("path,circle,rect")), at[key], key === "box" ? 0.9 : 0.6, 0.2, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.07 }, at[key] + 0.2);
    }
    k.counter(at.collect + 0.2, "MESSAGES", 6, 0.6);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("Seventeen") - 0.1, vol: 0.16 },
      { name: "seal", at: ctx.word("Done") - 0.05, vol: 0.26 },
    ];
  },
};
