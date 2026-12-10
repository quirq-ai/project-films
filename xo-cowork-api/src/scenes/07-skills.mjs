// 07 · Skills. A request from the front end draws on "Ask" (the prompt text is made up); its
// agent_type is underlined on "code writer". On "spells" the one rule draws (lower case, "_"
// becomes "-") and gives code-writer; on "way" it forks, Claude Code's spelling arrives on
// "each" (looked up in its manifest's skills map: /code-writer) and Codex's on "agent" (a
// dollar sign, then the name: $code-writer). Sources: adapters/claude_code/adapter.py:239-244,
// adapters/codex/adapter.py:293-302, config/agents/claude_code/manifest.json:25-31.

import { PLATE_CSS } from "./_cw.mjs";

export default {
  id: "07",
  css: PLATE_CSS("#s07"),
  html(ctx) {
    return `${ctx.fig(4, "SKILLS · ONE NAME, TWO SPELLINGS")}
<div class="cam" id="s07-cam"><div class="pw">${ctx.plate("skills")}</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    if (!svg) return;
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const G = (key) => svg.querySelector('[data-key="' + key + '"]');
    const shapes = (key) => (G(key) ? Array.from(G(key).querySelectorAll(SH)) : []);
    const texts = (key) => (G(key) ? Array.from(G(key).querySelectorAll("text")) : []);
    const W = (w, n) => k.word(seg, w, n);

    k.camera(el.querySelector("#s07-cam"), S, T, { from: { scale: 1.03, x: 0, y: 10 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1.012, x: 0, y: -4 }, settle: 1.4 });
    // the plate's own layers: the ruler now, the shared note when the rule is named
    k.draw(Array.from(svg.querySelectorAll(".L-con line, .L-con path")), S + 0.05, 0.8, 0.6, "power1.inOut");
    const note = Array.from(svg.querySelectorAll(".L-lbl text"));
    tl.fromTo(note, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, W("way") + 0.1);

    // ask for a skill
    const ask = W("Ask");
    k.draw(shapes("req"), ask - 0.3, 0.7, 0.2, "power2.inOut");
    k.rise(texts("req-lbl"), ask - 0.05, { y: 8, dur: 0.45, stagger: 0.12 });
    // say code writer
    k.draw(shapes("atype"), W("code") - 0.05, 0.5, 0, "power2.out");
    k.rise(texts("req-note"), W("writer") + 0.1, { y: 6, dur: 0.45, stagger: 0.1 });

    // it spells it
    const sp = W("spells");
    k.draw(shapes("a1"), sp - 0.45, 0.35, 0.2, "power2.out");
    k.draw(shapes("rule"), sp - 0.3, 0.55, 0, "power2.inOut");
    k.draw(shapes("rule-det"), sp - 0.05, 0.4, 0.2, "power1.out");
    k.rise(texts("rule-head"), sp - 0.15, { y: 6, dur: 0.4 });
    k.rise(texts("rule-lbl"), sp, { y: 6, dur: 0.4, stagger: 0.14 });
    k.draw(shapes("a2"), sp + 0.3, 0.3, 0, "power2.out");
    k.draw(shapes("pill"), sp + 0.4, 0.45, 0, "power2.inOut");
    k.rise(texts("pill-lbl"), sp + 0.5, { y: 6, dur: 0.4 });

    // a different way for each agent
    k.draw(shapes("fork"), W("way") - 0.1, 0.5, 0.25, "power2.out");
    const ea = W("each");
    k.draw(shapes("cc"), ea - 0.1, 0.5, 0, "power2.inOut");
    k.rise(texts("cc-lbl"), ea, { y: 6, dur: 0.4 });
    k.rise(texts("cc-how"), ea + 0.12, { y: 6, dur: 0.4 });
    tl.fromTo(texts("cc-acc"), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" }, ea + 0.2);
    k.draw(shapes("cc-dir"), ea + 0.3, 0.35, 0, "power1.out");
    k.rise(texts("cc-dir-lbl"), ea + 0.35, { y: 4, dur: 0.4 });
    const ag = W("agent");
    k.draw(shapes("cx"), ag - 0.1, 0.5, 0, "power2.inOut");
    k.rise(texts("cx-lbl"), ag, { y: 6, dur: 0.4 });
    k.rise(texts("cx-how"), ag + 0.12, { y: 6, dur: 0.4 });
    tl.fromTo(texts("cx-acc"), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" }, ag + 0.2);
    k.draw(shapes("cx-dir"), ag + 0.3, 0.35, 0, "power1.out");
    k.rise(texts("cx-dir-lbl"), ag + 0.35, { y: 4, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("spells") - 0.3, vol: 0.1 },
      { name: "tick", at: ctx.word("each") + 0.2, vol: 0.12 },
      { name: "tick", at: ctx.word("agent") + 0.2, vol: 0.12 },
    ];
  },
};
