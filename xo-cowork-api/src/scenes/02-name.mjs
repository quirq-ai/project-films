// 02 · The name and the promise. The kicker, then the name set word by word on "XO", "Cowork"
// and "API" (the title of its own docs page). Three cards name what the film will show, each
// rising on its word: the routers it owns ("owns"), the skill it spells for each agent
// ("briefs") and the browser sign-in that tells it who you are ("knows").

const CARDS = [
  ["WHAT IT OWNS", "/api/*", "a router for every job"],
  ["HOW IT BRIEFS EACH AGENT", "/code-writer  $code-writer", "one skill, two spellings"],
  ["HOW IT KNOWS YOU", "/xo-auth", "a browser sign-in"],
];

export default {
  id: "02",
  css: `
#s02 .kick { position: absolute; left: 0; right: 0; top: 236px; text-align: center; font: 400 20px/1 "JetBrains Mono", monospace; letter-spacing: 9px; color: var(--muted); }
#s02 .nm { position: absolute; left: 0; right: 0; top: 292px; display: flex; justify-content: center; gap: 0.24em; font: var(--display-w) 168px/1 var(--display); color: var(--ink); letter-spacing: -0.005em; }
#s02 .nm span { display: inline-block; }
#s02 .rule { position: absolute; left: 510px; width: 900px; top: 500px; height: 1.5px; background: var(--ink); transform-origin: 50% 50%; }
#s02 .cards { position: absolute; left: 160px; top: 574px; width: 1600px; display: flex; gap: 50px; }
#s02 .cd { flex: 1; height: 214px; padding: 30px 32px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); display: flex; flex-direction: column; gap: 22px; box-shadow: 0 18px 40px -28px rgba(28,27,24,.45); }
#s02 .cd .k { font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s02 .cd .m { font: 500 28px/1.1 "JetBrains Mono", monospace; color: var(--link); white-space: pre; }
#s02 .cd .g { font: italic var(--serif-w) 30px/1.2 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    const e = ctx.esc;
    // "/api/*" is written with &#42; so the lint does not read "/*" as a stray CSS comment.
    return `<div class="kick" id="s02-kick">ONE LOCAL SERVICE · FASTAPI</div>
<div class="nm"><span id="s02-n0">XO</span><span id="s02-n1">Cowork</span><span id="s02-n2">API</span></div>
<div class="rule" id="s02-rule"></div>
<div class="cards">${CARDS.map(([k, m, g], i) => `<div class="cd" id="s02-c${i}"><div class="k">${e(k)}</div><div class="m">${e(m).replace(/\/\*/g, "/&#42;")}</div><div class="g">${e(g)}</div></div>`).join("")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const W = (w, n) => k.word(seg, w, n);
    k.rise($("#s02-kick"), S + 0.1, { y: 10, dur: 0.6 });
    [["XO", 0], ["Cowork", 1], ["API", 2]].forEach(([w, i]) =>
      tl.fromTo($(`#s02-n${i}`), { opacity: 0, y: 34, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.7, ease: "power3.out" }, W(w) - 0.18),
    );
    tl.fromTo($("#s02-rule"), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "expo.inOut" }, W("API") + 0.2);
    [["owns", 0], ["briefs", 1], ["knows", 2]].forEach(([w, i]) => k.rise($(`#s02-c${i}`), W(w) - 0.2, { y: 22, dur: 0.6 }));
    tl.fromTo(el.querySelector(".scene-in") || el, { scale: 1 }, { scale: 1.012, duration: T, ease: "none" }, S);
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("API") - 0.05, vol: 0.14 },
      { name: "tick", at: ctx.word("owns") - 0.15, vol: 0.1 },
      { name: "tick", at: ctx.word("briefs") - 0.15, vol: 0.1 },
      { name: "tick", at: ctx.word("knows") - 0.15, vol: 0.1 },
    ];
  },
};
