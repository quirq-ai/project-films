// The counter as the scenes use it: the plate "shop" mounted one to one, the same drawing in the
// same place in frames 02, 04 and 06, and smaller in 12 and 13. Parts come and go by key.
import { Sheet } from "../../assets/plates/src/engrave.mjs";
import { front, P1, P2 } from "../../assets/plates/src/shop-geo.mjs";
import { pl } from "./_motion.mjs";

export { P1, P2, front };
/** A drawing made by the engraving engine, as markup for a scene's own SVG. */
export const ink = (fn) => { const s = new Sheet(); fn(s); return pl(Object.values(s.out()).flat().join("")); };
export const inkCss = (sc) => `
${sc} .ink { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
${sc} .ink path { stroke-dasharray: 100 110; }`;

export const shopCss = (sc) => `${inkCss(sc)}
${sc} .sp { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; }
${sc} .plate-shop .K { color: var(--ink); }
${sc} .plate-shop .L-lbl { color: var(--ink); }
${sc} .plate-shop .K-mouse { color: var(--link); }`;
/** The plate, with only the keyed parts in `keep`. */
export const shop = (ctx, keep) => {
  const svg = ctx.plate("shop").replace(/<g class="K K-([\w]+)"[\s\S]*?<\/g>\n?/g, (m, key) => (keep.includes(key) ? m : ""));
  return `<div class="sp">${svg}</div>`;
};
// Type the cards and labels share.
export const typeCss = (sc) => `
${sc} .tag { position: absolute; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${sc} .ttl { position: absolute; font: var(--display-w) 60px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .say { font: italic var(--serif-w) 34px/1.3 var(--serif); color: var(--ink); }
${sc} .note { position: absolute; font: italic var(--serif-w) 31px/1.28 var(--serif); color: var(--ink2); }
${sc} .sm { position: absolute; font: 500 16.5px/1.5 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--muted); }
${sc} .card { position: absolute; box-sizing: border-box; background: var(--surface); border: 2px solid var(--ink); border-radius: 10px; box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 30px 60px -32px rgba(28,27,24,.38); }
${sc} .card .who { font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2.6px; color: var(--muted); white-space: nowrap; }
${sc} .blue { color: var(--link); }`;

// The sign's words, in frames 02 and 04.
export const deskCss = (sc) => `
${sc} .desk { position: absolute; left: 800px; width: 350px; top: 266px; text-align: center; font: var(--display-w) 56px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .by { position: absolute; left: 800px; width: 350px; top: 332px; text-align: center; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--ink2); white-space: nowrap; }`;
export const desk = (p) => `<div class="desk" id="${p}-desk">Help desk</div><div class="by" id="${p}-by">RUN BY AN AI AGENT</div>`;

// The slip that the agent files: it ends as a tab that sticks out of the closed record.
export const TAB = { x: 1392, y: 553 };
export const tabCss = (sc) => `
${sc} .tabw { position: absolute; left: 0; top: 150px; width: 1920px; height: 450.5px; overflow: hidden; }
${sc} .tab { position: absolute; left: 0; top: -150px; width: 124px; height: 92px; box-sizing: border-box; padding-top: 14px; text-align: center; background: var(--surface); border: 2px solid var(--ink); border-radius: 4px; font: 600 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink); }`;
export const tab = (p, at) => `<div class="tabw"><div class="tab" id="${p}-tab"${at ? ` style="transform:translate(${TAB.x}px,${TAB.y}px) rotate(-2deg)"` : ""}>RETURN</div></div>`;
