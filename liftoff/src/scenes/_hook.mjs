// The hook card: the three docker commands Launchpad shows for an app, exactly as the README
// gives them (README:17-21, the made-up app my-app). 01 types them on; 02 and 12 bring the
// same card back as a ghost. CSS and markup are made per scene so every rule stays scoped.

export const CMDS = [
  "docker login registry.xo.builders -u xo-my-app-xo-abc123+push",
  "docker build --platform linux/amd64 -t registry.xo.builders/my-app-xo-abc123/app:latest .",
  "docker push registry.xo.builders/my-app-xo-abc123/app:latest",
];

export const TERM = { x: 200, y: 330, w: 1470, h: 276 };

export function hookCSS(id) {
  const s = `#s${id}`;
  return `
${s} .term { position: absolute; left: ${TERM.x}px; top: ${TERM.y}px; width: ${TERM.w}px; height: ${TERM.h}px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
${s} .term .bar { height: 52px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
${s} .term .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
${s} .term .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
${s} .term .body { padding: 34px 36px 10px; font: 400 23px/1 "JetBrains Mono", monospace; color: var(--ink); font-variant-ligatures: none; font-feature-settings: "calt" 0, "liga" 0; }
${s} .term .ln { height: 58px; white-space: pre; }
${s} .term .ps { color: var(--link); }
`;
}

export function hookHTML(ctx, id) {
  const e = ctx.esc;
  const q = (t) => e(t).replace(/"/g, "&quot;");
  const lines = CMDS.map((c, i) => `<div class="ln"><span class="ps" id="s${id}-p${i}">$ </span><span id="s${id}-c${i}" data-text="${q(c)}">${e(c)}</span></div>`).join("");
  return `<div class="term" id="s${id}-term">
  <div class="bar"><i></i><i></i><i></i><span>THE THREE COMMANDS LAUNCHPAD SHOWS FOR AN APP</span></div>
  <div class="body">${lines}</div>
</div>`;
}
