// 06 · A Dockerfile. Two code cards with the skill's own text, character for character: the
// FastAPI recipe (references/dockerfiles.md:83-92) and the .dockerignore paired with every recipe
// (dockerfiles.md:9-20). The Dockerfile's lines set on as the question ends, done by "writes"; the six recipes (dockerfiles.md:22,
// 38, 62, 81, 94, 109) pop in as tabs on "six" (FastAPI, the one shown, in the accent) and the HUD
// counts RECIPES 1 to 6; the ignore card on "ignore"; its .env lines underlined on "environment";
// COPY . . underlined on "image" (the copy the ignore file filters).

import { termCss, bar } from "./_term.mjs";

const DOCKERFILE = [
  "FROM python:3.12-slim",
  "WORKDIR /app",
  "ENV PYTHONUNBUFFERED=1 PORT=8000",
  "COPY requirements.txt .",
  "RUN pip install --no-cache-dir -r requirements.txt",
  "COPY . .",
  "EXPOSE 8000",
  'CMD ["sh", "-c", "uvicorn main:app --host 0.0.0.0 --port ${PORT}"]',
];
const IGNORE = [".git", ".env", ".env.*", "node_modules", ".next", "dist", "build", "__pycache__", ".venv", "*.log"];
const TABS = ["Node.js", "Next.js", "Static", "FastAPI", "Flask/Django", "Go"];
const LH = 38;
const D = { x: 130, y: 300, w: 960 };
const I = { x: 1130, y: 300, w: 300 };
const lineY = (card, i) => card.y + 2 + 56 + 26 + i * LH + LH / 2; // the centre of line i

export default {
  id: "06",
  css: `${termCss("#s06", { font: 21, lh: LH, pad: 26, padX: 30 })}
#s06 .tabs { position: absolute; left: ${D.x}px; top: 212px; display: flex; gap: 14px; }
#s06 .tab { height: 46px; display: flex; align-items: center; padding: 0 20px; border: 2px solid var(--line); border-radius: 23px; background: var(--surface); font: 500 19px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s06 .tab.on { border-color: var(--link); color: var(--link); }
#s06 .d-term { left: ${D.x}px; top: ${D.y}px; width: ${D.w}px; }
#s06 .i-term { left: ${I.x}px; top: ${I.y}px; width: ${I.w}px; }
#s06 .lab { left: 1478px; }
`,
  html(ctx) {
    const e = ctx.esc;
    const under = (s, u, id) => {
      const at = s.indexOf(u);
      return `${e(s.slice(0, at))}<span class="hl">${e(u)}<u id="${id}"></u></span>${e(s.slice(at + u.length))}`;
    };
    const dl = DOCKERFILE.map((s, i) => `<div class="ln" id="s06-d${i}">${s === "COPY . ." ? under(s, s, "s06-ucopy") : e(s)}</div>`).join("");
    const il = IGNORE.map((s, i) => `<div class="ln" id="s06-i${i}">${s.startsWith(".env") ? under(s, s, "s06-uenv" + i) : e(s)}</div>`).join("");
    const tabs = TABS.map((t, i) => `<div class="tab${t === "FastAPI" ? " on" : ""}" id="s06-t${i}">${e(t)}</div>`).join("");
    const ey = Math.round((lineY(I, 1) + lineY(I, 2)) / 2);
    return `${ctx.fig(3, "A DOCKERFILE · FROM THE SKILL'S OWN RECIPES")}
<div class="tabs">${tabs}</div>
<div class="term d-term" id="s06-dt">${bar("Dockerfile · THE FASTAPI RECIPE")}<div class="body">${dl}</div></div>
<div class="term i-term" id="s06-it">${bar(".dockerignore")}<div class="body">${il}</div></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s06-k0" d="M${I.x + 150} ${lineY(I, 1)}Q${I.x + 200} ${ey} ${I.x + 150} ${lineY(I, 2)}"/>
  <path pathLength="100" id="s06-k1" d="M${I.x + 206} ${ey}H1464"/>
</svg>
<div class="callout-label lab" id="s06-l0" style="top:${ey - 36}px">secrets in .env files<br>stay out of the image</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    tl.fromTo($("#s06-dt"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, S + 0.05);
    // the lines set on as the question ends, done by "writes"
    const writes = k.word(seg, "writes");
    const from = Math.min(S + 1.0, writes - 1.4);
    tl.fromTo($$("#s06-dt .ln"), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out", stagger: (writes - from) / 8 }, from);
    const six = k.word(seg, "six") - 0.1;
    k.pop($$("#s06 .tab"), six, { from: 0.7, stagger: 0.11 });
    for (let i = 0; i < 6; i++) k.counter(six + i * 0.11 + 0.08, "RECIPES", i + 1, 0.2);
    const ign = k.word(seg, "ignore") - 0.2;
    tl.fromTo($("#s06-it"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, ign);
    tl.fromTo($$("#s06-it .ln"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.06 }, ign + 0.2);
    const env = k.word(seg, "environment") - 0.1;
    k.strike([$("#s06-uenv1"), $("#s06-uenv2")], env, 0.4, 0.15);
    k.draw([$("#s06-k0"), $("#s06-k1")], env + 0.35, 0.45, 0.2, "power2.out");
    k.rise($("#s06-l0"), env + 0.6, { y: 8, dur: 0.5 });
    k.strike($("#s06-ucopy"), k.word(seg, "image") - 0.1, 0.45, 0);
  },
  sfx(ctx) {
    return [{ name: "keys", at: Math.min(ctx.seg.start + 1.0, ctx.word("writes") - 1.4), vol: 0.22 }, { name: "tick", at: ctx.word("six"), vol: 0.16 }];
  },
};
