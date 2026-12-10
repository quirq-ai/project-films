// 11 · Nothing uploaded (night). The privacy plate: the device, the folder and the map engrave
// first; names and sizes cross to the map on "names"; what files hold is struck on "never"
// (no file bytes are read to map, public/folder-source.js:150); the app's host and its files
// coming in on "network"; nothing going out on "only" (our request logs: every request while
// filming a GET to the app's own host, none with a body; the project's own test asserts the
// same, scripts/verify-sample.mjs:183). The HUD padlock clicks shut on "itself". FACTS.md.

import { KEYED_CSS } from "./_kit.mjs";

// The plate at 0.92, its content (plate x 300 to 1500) on screen x 700 to 1804, clear of the
// caption block (x 120 to 680).
const PL = { s: 0.92, x: 424, y: 72, w: 1472, h: 920 };

export default {
  id: "11",
  css: KEYED_CSS("s11") + `
#s11 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s11 .plate-svg .K text { fill: var(--ink2); }
#s11 .plate-svg .K-names text, #s11 .plate-svg .K-out text.mono { fill: var(--link); }
#s11 .cap { width: 520px; }
#s11 .cap-line { max-width: 520px; }
`,
  html(ctx) {
    return `${ctx.fig(7, "NOTHING UPLOADED")}
<div class="pw" id="s11-pw">${ctx.plate("privacy")}</div>
${ctx.cap("s11c", { big: "0", unit: "UPLOADS", title: "Nothing uploaded", line: "Every network request while filming was a GET to the app's own host" })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: k.word(seg, "itself") - 0.2, lbl: 1.0, mainSpread: 0.12, detSpread: 0.16, accSpread: 0.2 });
    tl.fromTo(el.querySelector("#s11-pw"), { scale: 1.02, transformOrigin: "50% 45%" }, { scale: 1, duration: T, ease: "none" }, S);
    const key = (name, t, dur = 0.6, spread = 0.3) => {
      const g = svg.querySelector(".K-" + name);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll(":scope > path, :scope > line, :scope > circle, :scope > rect")), t, dur, spread, "power2.inOut");
      const lbl = g.querySelector(".K-lbl");
      const tx = lbl ? Array.from(lbl.children) : [];
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, t + 0.25);
    };
    key("names", k.word(seg, "names") - 0.2, 0.5, 0.2);
    key("never", k.word(seg, "never") - 0.15, 0.5, 0.3);
    key("host", k.word(seg, "network") - 0.25, 0.6, 0.5);
    key("out", k.word(seg, "only") - 0.2, 0.5, 0.3);
    // the caption block on "While": what our own logs saw
    k.capBlock("s11c", k.word(seg, "While") - 0.2);
    k.pulseMeter(k.word(seg, "filmed"), 3.2);
    k.lockHud(k.word(seg, "itself"));
  },
  sfx(ctx) {
    return [{ name: "lock", at: ctx.word("itself") + 0.05, vol: 0.26 }];
  },
};
