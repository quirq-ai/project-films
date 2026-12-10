// 05 · Four formats. The formats plate (CONTRIBUTING.md:57-64, check_structure.py:331-337):
// four rows, each one file in output/. On "single file" the tanker channel's row, Website,
// is ringed; on "check" the checker's ticks draw down the right edge and the terminal under
// the plate types the repo's own checker; on "every push" its real output lands (LOCAL RUN
// of 876b598 in a scratch copy, 10 Dec 2026; FACTS.md). The note beside it says where CI
// runs it (.github/workflows/structure.yml:3-6, 19-20).

const P = { x: 200, y: 190, w: 1520 };
const CMD = "python3 .github/scripts/check_structure.py";
const OUT = [
  "Note: 1 unsorted file(s) waiting in Chat/ to be sorted into channels:",
  "  Chat/chat.json",
  "Structure OK (170 tracked files).",
];

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; left: ${P.x}px; top: ${P.y}px; width: ${P.w}px; height: ${Math.round(P.w * 1000 / 1600)}px; }
#s05 .plate-svg .K { color: var(--ink); }
#s05 .plate-svg .K-web { color: var(--link); }
#s05 .plate-svg .K-web text { fill: var(--link); }
#s05 .term { position: absolute; left: 226px; top: 676px; width: 990px; height: 196px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
#s05 .body { padding: 22px 30px; font: 400 21px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s05 .ln { height: 37px; line-height: 37px; white-space: pre; }
#s05 .ps { color: var(--link); }
#s05 .o { color: var(--ink2); }
#s05 .ok { color: var(--ink); font-weight: 600; }
#s05 .note { position: absolute; left: 1262px; top: 688px; width: 460px; }
#s05 .note .k { font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s05 .note .v { margin-top: 18px; font: italic var(--serif-w) 28px/1.3 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    const e = ctx.esc;
    const out = OUT.map((s, i) => `<div class="ln ${i === 2 ? "ok" : "o"}" id="s05-o${i}">${e(s)}</div>`).join("");
    return `${ctx.fig(2, "FOUR OUTPUT FORMATS · THE CHECK, A LOCAL RUN")}
<div class="pw" id="s05-pw">${ctx.plate("formats")}</div>
<div class="term" id="s05-term">
  <div class="body">
    <div class="ln"><span class="ps">$ </span><span id="s05-cmd" data-text="${e(CMD)}">${e(CMD)}</span></div>
    ${out}
  </div>
</div>
<div class="note" id="s05-note"><div class="k">LOCAL RUN · 876b598 · EXIT 0</div><div class="v">CI runs the same check on every pull request and every push to main.</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    k.drawPlate(svg, S, Math.min(T, 3.4), { acc: false, lbl: 0.5, mainSpread: 0.12, detSpread: 0.16 });
    tl.fromTo($("#s05-pw"), { scale: 1.015, transformOrigin: "50% 20%" }, { scale: 1, duration: T, ease: "none" }, S);
    const keyed = (key, at, dur = 0.6) => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll("path,rect,circle")), at, dur, 0.3, "power2.inOut");
      const texts = Array.from(g.querySelectorAll("text"));
      if (texts.length) tl.fromTo(texts, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, at + 0.25);
    };
    keyed("web", k.word(seg, "single") - 0.1, 0.8);
    const c = k.word(seg, "check");
    keyed("check", c - 0.1, 0.9);
    tl.fromTo($("#s05-term"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, c - 0.5);
    k.typeOn($("#s05-cmd"), c - 0.1, 0.8);
    const p = k.word(seg, "enforces") + 0.35;
    tl.fromTo(["#s05-o0", "#s05-o1", "#s05-o2"].map($), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", stagger: 0.12 }, p);
    k.rise($("#s05-note"), k.word(seg, "push") - 0.1, { y: 12, dur: 0.6 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("enforces") + 0.6, vol: 0.18 }];
  },
};
