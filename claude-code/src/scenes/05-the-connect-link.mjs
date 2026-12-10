// 05 · The CONNECT link. Two cards. Above, the README's three commands (README.md:10-12), typed
// on as the narrator says build and run; they were not run for the film (no image was built).
// Below, the first lines server.mjs printed in the LOCAL RUN on this Mac (FACTS.md, run A,
// verbatim; the token cut to its first three characters): the CONNECT link is underlined on
// "CONNECT".

import { termCss, termCard } from "./_term.mjs";

const LH = 40;
const A = { x: 170, y: 236, w: 1060 };
const B = { x: 600, y: 512, w: 880 };

export default {
  id: "05",
  css: `${termCss("#s05", { font: 23, lh: LH, pad: 22, padX: 30 })}
#s05 .a-term { left: ${A.x}px; top: ${A.y}px; width: ${A.w}px; }
#s05 .b-term { left: ${B.x}px; top: ${B.y}px; width: ${B.w}px; }
#s05 .callout-label { left: ${B.x + B.w + 26}px; }
`,
  html(ctx) {
    const a = termCard(ctx, "s05a", {
      label: "README.md · RUN",
      lines: [
        ["c", "docker build -t claude-code ."],
        ["c", "docker run -d --name cc -p 8080:8080 -v cc-data:/data claude-code"],
        ["c", "docker logs -f cc"],
      ],
    });
    const b = termCard(ctx, "s05b", {
      label: "LOCAL RUN · server.mjs ON THIS MAC",
      lines: [
        ["o2", "22:54:15 claude-code container on :8080"],
        ["o", "22:54:15 CONNECT: http://localhost:8080/connect#c4o…"],
        ["o2", "22:54:15 Not signed in yet: starting `claude auth login`."],
      ],
      under: { 1: "CONNECT: http://localhost:8080/connect#c4o…" },
    });
    const ly = B.y + 2 + 57.5 + 22 + LH * 1.5;
    return `${ctx.fig(2, "THE README'S RUN · THE LOGS OF A LOCAL RUN")}
<div class="term a-term" id="s05-a">${a}</div>
<div class="term b-term" id="s05-b">${b}</div>
<div class="callout-label" id="s05-l0" style="top:${Math.round(ly - 18)}px">the CONNECT link</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    tl.fromTo($("#s05-a"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.05);
    const build = k.word(seg, "Build"), run = k.word(seg, "run"), logs = k.word(seg, "logs");
    k.typeOn($("#s05a-c0"), Math.max(S + 0.2, build - 0.15), 0.5);
    k.typeOn($("#s05a-c1"), run - 0.1, 0.75);
    k.typeOn($("#s05a-c2"), run + 0.75, 0.3);
    tl.fromTo($("#s05-b"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, logs - 0.3);
    tl.fromTo($$("#s05-b .ln"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.12 }, logs - 0.1);
    const c = k.word(seg, "CONNECT") - 0.05;
    k.strike($("#s05b-u1"), c, 0.5, 0);
    k.rise($("#s05-l0"), c + 0.35, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("Build") - 0.1, vol: 0.2 }, { name: "keys", at: ctx.word("run") - 0.05, vol: 0.18 }, { name: "tick", at: ctx.word("CONNECT"), vol: 0.16 }];
  },
};
