// 05 · What is installed. Left, the repo's own Dockerfile (lines 5, 6, 12 to 16 and 29 to
// 32; long lines wrapped, "…" for lines left out). Right, a LOCAL RUN: the image built from
// it, asked for its tools' versions with no network (FACTS.md "Local runs", run T; codex
// itself was not run; the long list of commands inside the quoted argument is shown as "…").
// Each version arrives as the narrator names its tool; "No keys in the image" is underlined
// on "keys", and the Dockerfile's own "the agent can only use what is installed" on "only".

import { termCss, termCard } from "./_term.mjs";

const D = { x: 116, y: 204, w: 712 };
const R = { x: 860, y: 204, w: 944 };

const DOCKER = [
  ["cm", "# Add the toolchains your repositories need"],
  ["cm", "  (the agent can only use what is installed)."],
  ["o", "FROM node:22-bookworm-slim"],
  ["m", "…"],
  ["o", "RUN apt-get update \\"],
  ["o", " && apt-get install -y --no-install-recommends \\"],
  ["o", "      ca-certificates git curl ripgrep jq \\"],
  ["o", "      python3 python3-venv python3-pip make g++ \\"],
  ["m", " …"],
  ["o", " && npm install -g @openai/codex@${CODEX_VERSION} \\"],
  ["m", " …"],
  ["cm", "# No keys in the image: Launchpad sets ENVIRONMENT_ID,"],
  ["cm", "  REMOTE_URL, CODEX_API_KEY and WORKSPACE_DIR per app."],
  ["o", "ENV PORT=8080 NODE_ENV=production"],
  ["m", "…"],
  ["o", 'CMD ["node", "/app/executor.mjs"]'],
];
const TOOLS = [
  ["c", "docker run --rm --network none --entrypoint sh executor-film-local:0.1.0 -c '…'"],
  ["o", "v22.23.4"],
  ["o", "git version 2.39.5"],
  ["o", "ripgrep 13.0.0"],
  ["o", "jq-1.6"],
  ["o", "Python 3.11.2"],
  ["o", "GNU Make 4.3"],
  ["o", "g++ (Debian 12.2.0-14+deb12u1) 12.2.0"],
  ["o", "/usr/local/lib"],
  ["o", "+-- @openai/codex@0.164.0-alpha.12"],
  ["m", "…"],
];

export default {
  id: "05",
  css: `${termCss("#s05", { font: 18, lh: 31, pad: 20, padX: 24 })}
#s05 .d-term { left: ${D.x}px; top: ${D.y}px; width: ${D.w}px; }
#s05 .r-term { left: ${R.x}px; top: ${R.y}px; width: ${R.w}px; }
#s05 .r-term .body { padding-left: 22px; padding-right: 22px; line-height: 35px; }
#s05 .r-term .ln { height: 35px; }
#s05 .note { position: absolute; left: ${R.x + 4}px; top: ${R.y + 500}px; width: ${R.w}px; font: italic var(--serif-w) 28px/1.3 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    const d = termCard(ctx, "s05d", { label: "Dockerfile · THE REPO'S OWN · WRAPPED", lines: DOCKER, under: { 1: "the agent can only use what is installed", 11: "No keys in the image" } });
    const r = termCard(ctx, "s05r", { label: "LOCAL RUN · THE IMAGE BUILT FROM IT · NO NETWORK", lines: TOOLS });
    return `${ctx.fig(3, "THE IMAGE · LOCAL RUN, 10 DEC 2026, 22:47 UTC")}
<div class="term d-term" id="s05-d">${d}</div>
<div class="term r-term" id="s05-r">${r}</div>
<div class="note" id="s05-note">Asked inside the image, with no network.<br>codex itself was not run.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s05-d"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, S + 0.03);
    tl.fromTo($("#s05-r"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, S + 0.15);
    k.typeOn($("#s05r-c0"), S + 0.3, 0.7);
    const show = (i, at) => tl.fromTo($("#s05r-l" + i), { opacity: 0, x: -6 }, { opacity: 1, x: 0, duration: 0.25, ease: "power2.out" }, at);
    show(1, k.word(seg, "Node") - 0.1);
    show(2, k.word(seg, "git") - 0.1);
    show(3, k.word(seg, "ripgrep") - 0.1);
    show(4, k.word(seg, "jq") - 0.1);
    show(5, k.word(seg, "Python") - 0.1);
    const comp = k.word(seg, "compiler") - 0.15;
    show(6, comp);
    show(7, comp + 0.12);
    show(8, comp + 0.4);
    show(9, comp + 0.52);
    show(10, comp + 0.64);
    k.strike($("#s05d-u11"), k.word(seg, "keys") - 0.15, 0.5, 0);
    k.strike($("#s05d-u1"), k.word(seg, "only") - 0.1, 0.8, 0);
    k.rise($("#s05-note"), k.word(seg, "keys") + 0.4, { y: 10, dur: 0.6 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.3, vol: 0.2 },
      { name: "tick", at: ctx.word("keys") - 0.1, vol: 0.16 },
    ];
  },
};
