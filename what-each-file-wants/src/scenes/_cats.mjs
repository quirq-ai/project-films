// The cat, twice. Frames 04 and 05 mount the same two files in the same two places, at the same
// size and scaled the same way by the browser: at the left cat.jpg itself (27,852 bytes), at the
// right the photo with every dot kept (a PNG). Nothing in frame 04 says which is which.
// Chelsea, photographed by Stefan van der Walt, CC0 (as shipped with scikit-image).

export const CAT = { w: 720, h: 479, y: 352, left: 205, right: 995, scale: 720 / 451 };
export const CREDIT = "CHELSEA, BY STEFAN VAN DER WALT, CC0";
export const catCss = (sc) => `
${sc} .mount { width: ${CAT.w}px; height: ${CAT.h}px; top: ${CAT.y}px; outline-offset: 10px; box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 26px 50px -26px rgba(28,27,24,.4); }
${sc} .mount::before { left: -12px; top: -12px; width: 28px; height: 28px; } ${sc} .mount::after { right: -12px; bottom: -12px; width: 28px; height: 28px; }
${sc} .mount img { width: ${CAT.w}px; height: ${CAT.h}px; }
${sc} .sz { position: absolute; top: 845px; height: 42px; width: ${CAT.w}px; display: flex; align-items: center; gap: 16px; white-space: nowrap; }
${sc} .sz b { font: var(--display-w) 44px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
${sc} .sz i { font: italic var(--serif-w) 28px/1 var(--serif); color: var(--ink2); }
`;
export const cats = (ctx, p) => ["left", "right"].map((s) => `<div class="mount" id="s${p}-m-${s}" style="left:${CAT[s]}px"><img id="s${p}-${s}" src="${ctx.capture(s === "left" ? "cat-left.jpg" : "cat-right.png")}" alt=""></div>`).join("\n");
