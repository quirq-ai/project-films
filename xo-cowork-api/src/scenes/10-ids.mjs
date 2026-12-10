// 10 · Two IDs. The project's session index, sessionslist.json, draws on "conversation"; on
// "two" its two ID rows light (the values are the probe's scratch run). On "XO's" the front end
// draws with the session_id that POST /api/chat/prompt answers (a fresh uuid4) and its link to
// sessionId; on "agent" the agents' own stores draw with the link from nativeSessionId; on
// "keeps" the notes say where the conversation itself lives. Sources: routers/cowork_agent/
// chat.py:262-273, adapters/claude_code/adapter.py:109-139, adapters/codex/adapter.py:104-131.

import { PLATE_CSS } from "./_cw.mjs";

export default {
  id: "10",
  css: PLATE_CSS("#s10"),
  html(ctx) {
    return `${ctx.fig(6, "TWO IDS FOR ONE CONVERSATION")}
<div class="cam" id="s10-cam"><div class="pw">${ctx.plate("ids")}</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    if (!svg) return;
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const G = (key) => svg.querySelector('[data-key="' + key + '"]');
    const shapes = (key) => (G(key) ? Array.from(G(key).querySelectorAll(SH)) : []);
    const texts = (key) => (G(key) ? Array.from(G(key).querySelectorAll("text")) : []);
    const W = (w, n) => k.word(seg, w, n);

    k.camera(el.querySelector("#s10-cam"), S, T, { from: { scale: 1.03, x: 0, y: 10 }, mid: { scale: 1, x: 0, y: 0 }, to: { scale: 1.012, x: 0, y: -4 }, settle: 1.4 });
    k.draw(Array.from(svg.querySelectorAll(".L-con line, .L-con path")), S + 0.05, 0.8, 0.6, "power1.inOut");
    const sides = Array.from(svg.querySelectorAll(".L-lbl text"));

    // each conversation: the index
    const cv = W("conversation");
    k.draw(shapes("idx"), cv - 0.35, 0.8, 0.2, "power2.inOut");
    k.draw(shapes("idx-det"), cv + 0.1, 0.4, 0, "power1.out");
    k.rise(texts("idx-lbl"), cv - 0.05, { y: 8, dur: 0.45 });
    k.rise(texts("idx-path"), cv + 0.15, { y: 6, dur: 0.45 });
    k.rise(texts("idx-key"), cv + 0.35, { y: 6, dur: 0.45 });
    // has two IDs
    const two = W("two");
    k.rise(texts("row-xo"), two - 0.1, { y: 6, dur: 0.45 });
    k.rise(texts("row-native"), two + 0.15, { y: 6, dur: 0.45 });
    k.rise(texts("row-rest"), two + 0.45, { y: 6, dur: 0.45, stagger: 0.1 });

    // XO's own
    const xo = W("XO's");
    k.draw(shapes("fe"), xo - 0.35, 0.6, 0.2, "power2.inOut");
    k.rise(sides[0], xo - 0.2, { y: 6, dur: 0.45 });
    k.rise(texts("fe-lbl"), xo - 0.1, { y: 6, dur: 0.4 });
    k.rise(texts("fe-how"), xo + 0.05, { y: 6, dur: 0.45, stagger: 0.12 });
    k.rise(texts("fe-id"), xo + 0.3, { y: 6, dur: 0.45 });
    k.draw(shapes("link-l"), xo + 0.45, 0.5, 0, "power2.inOut");
    k.rise(texts("fe-note"), W("own") + 0.1, { y: 6, dur: 0.45 });

    // and the one the agent keeps
    const ag = W("agent");
    k.draw(shapes("ag"), ag - 0.35, 0.6, 0.25, "power2.inOut");
    k.rise(sides[1], ag - 0.2, { y: 6, dur: 0.45 });
    k.rise(texts("ag-lbl"), ag - 0.1, { y: 6, dur: 0.4, stagger: 0.15 });
    k.rise(texts("ag-where"), ag + 0.05, { y: 6, dur: 0.45, stagger: 0.08 });
    k.draw(shapes("link-r"), ag + 0.1, 0.55, 0.2, "power2.inOut");
    const kp = W("keeps");
    k.rise(texts("idx-note"), kp + 0.05, { y: 6, dur: 0.5 });
    k.rise(texts("ag-note"), kp + 0.25, { y: 6, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("conversation") - 0.3, vol: 0.12 },
      { name: "tick", at: ctx.word("two") - 0.05, vol: 0.12 },
      { name: "pencil", at: ctx.word("agent") + 0.1, vol: 0.1 },
    ];
  },
};
