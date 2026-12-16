// 05 · One real support tool, from its own help page: an affirmative answer such as "Ok thanks"
// counts the chat as resolved, and a resolved chat is charged for. The exception is on the same
// screen in type that can be read: the charge is taken back if the customer returns to the same
// chat. The till is an engraved plate; only its price flag moves.

import { typeCss, inkCss } from "./_shop.mjs";
import { withKit } from "./_motion.mjs";

export default {
  id: "05",
  css: `${inkCss("#s05")}${typeCss("#s05")}
#s05 .sp { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; }
#s05 .h { left: 118px; top: 212px; font-size: 84px; }
#s05 .q { left: 122px; top: 310px; font-size: 36px; white-space: nowrap; }
#s05 .c1 { left: 118px; top: 412px; width: 470px; height: 196px; padding: 22px 26px; }
#s05 .c1 .ok { margin-top: 14px; font: italic var(--serif-w) 72px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s05 .c1 .or { margin-top: 18px; font: italic var(--serif-w) 27px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s05 .st { position: absolute; left: 732px; top: 446px; width: 330px; height: 118px; box-sizing: border-box; border: 5px solid var(--ink); border-radius: 12px; display: grid; place-content: center; font: 700 47px/1 "JetBrains Mono", monospace; letter-spacing: 5px; padding-left: 5px; color: var(--ink); }
#s05 .st::after { content: ""; position: absolute; inset: 6px; border: 1.8px solid var(--ink); border-radius: 6px; }
#s05 .stl { left: 732px; top: 402px; width: 330px; text-align: center; }
#s05 .ar path { stroke: var(--ink); stroke-width: 2.6; }
#s05 .ar .back { stroke-width: 2.6; }
#s05 .ex { left: 352px; top: 700px; font-size: 38px; color: var(--ink); white-space: nowrap; }
#s05 .win { position: absolute; left: 1360px; top: 312px; width: 270px; height: 121px; overflow: hidden; }
#s05 .flag { position: absolute; left: 12px; top: 12px; width: 246px; height: 140px; box-sizing: border-box; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 8px 8px 0 0; text-align: center; font: var(--display-w) 98px/1 var(--display); color: var(--ink); padding-top: 5px; }`,
  html(ctx) {
    return `${ctx.fig(3, "FIN AI AGENT OUTCOMES, INTERCOM'S HELP PAGE, READ 16 DEC 2026")}
<div class="ttl h" id="s05-h">Fin, by Intercom</div>
<div class="note q" id="s05-q">a support agent, and when a chat with it is charged for</div>
<div class="sp" id="s05-till">${ctx.plate("till")}</div>
<div class="win"><div class="flag" id="s05-flag">$0.99</div></div>
<div class="card c1" id="s05-c1"><div class="who">THE CUSTOMER SAYS</div><div class="ok">“Ok thanks”</div><div class="or" id="s05-or">or leaves without asking for more help</div></div>
<div class="tag stl" id="s05-stl">THE CHAT COUNTS AS</div>
<div class="st" id="s05-st">RESOLVED</div>
<svg class="ink ar" viewBox="0 0 1920 1080"><path pathLength="100" id="s05-a1" d="M606,505H712M699,497L712,505L699,513"/><path pathLength="100" id="s05-a2" d="M1082,505H1232M1219,497L1232,505L1219,513"/><path pathLength="100" class="back" id="s05-a3" d="M1204,772H350C318,772 300,754 300,722V630M291,644L300,628L309,644"/></svg>
<div class="note ex" id="s05-ex">taken back if the customer returns to the same chat</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.fade($(".fig"), S + 0.1, 0.5);
    k.drawPlate($(".plate-till"), S, 4.6, { mainSpread: 0.36, detSpread: 0.4 });
    k.rise($("#s05-h"), S + 0.35, { y: 22, dur: 0.6 });
    k.rise($("#s05-q"), S + 0.8, { y: 12, dur: 0.5 });
    k.rise($("#s05-c1"), w("thank") - 0.3, { y: 20, dur: 0.55 });
    k.fade($("#s05-or"), w("check") - 0.1, 0.4);
    k.draw([$("#s05-a1")], w("chat") - 0.1, 0.45, 0);
    k.fade($("#s05-stl"), w("counts") - 0.15, 0.3);
    tl.fromTo($("#s05-st"), { opacity: 0, scale: 1.5, rotation: -9 }, { opacity: 1, scale: 1, rotation: -4, duration: 0.28, ease: "power3.in" }, w("resolved") - 0.2);
    k.draw([$("#s05-a2")], w("it's") - 0.2, 0.4, 0);
    const c = w("charged");
    tl.fromTo($("#s05-flag"), { y: 130 }, { y: 0, duration: 0.42, ease: "back.out(1.5)" }, c - 0.12);
    k.draw([$("#s05-a3")], c + 0.35, 0.8, 0);
    k.rise($("#s05-ex"), c + 0.5, { y: 12, dur: 0.5 });
  }),
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("resolved") + 0.05, vol: 0.28 },
      { name: "bell", at: ctx.word("charged") + 0.05, vol: 0.22 },
    ];
  },
};
