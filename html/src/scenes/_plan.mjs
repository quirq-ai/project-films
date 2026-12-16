// Draws any page as boxes inside boxes, the way the tray plate does for kettle.html: from a nested
// list [name, ...children], where a number is a run of words and its length (lab/boxes.json).
const weight = (n) => (typeof n === "number" ? 0.7 + Math.min(n, 80) / 34 : 0.75 + n.slice(1).reduce((a, c) => a + weight(c), 0));
export function plan(tree, x, y, w, h) {
  let box = "", words = "";
  const f = (v) => v.toFixed(1);
  const put = (n, x, y, w, h, depth) => {
    if (typeof n === "number") {
      const len = n * 5.2, room = Math.max(6, w - 8), rows = Math.max(1, Math.min(Math.ceil(len / room), Math.floor((h + 4) / 11)));
      const y0 = y + h / 2 - ((rows - 1) * 11) / 2;
      for (let i = 0; i < rows; i++) words += `M${f(x + 4)} ${f(y0 + i * 11)}h${f(i === rows - 1 ? Math.min(room, Math.max(6, len - room * i)) : room)}`;
      return;
    }
    box += `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}z`;
    const kids = n.slice(1), pad = Math.min(depth < 2 ? 11 : 7, w * 0.12, h * 0.12), gap = Math.min(depth < 2 ? 9 : 6, w * 0.06, h * 0.06);
    if (!kids.length) return;
    const row = n[0] === "html" || (n[0] !== "body" && n[0] !== "head" && w > h * 2.1), all = kids.map((k) => (n[0] === "html" ? (k[0] === "head" ? (k.length > 1 ? 1.1 : 0.5) : 3) : weight(k)));
    const sum = all.reduce((a, b) => a + b, 0), room = (row ? w : h) - 2 * pad - gap * (kids.length - 1);
    let at = (row ? x : y) + pad;
    kids.forEach((k, i) => {
      const size = (room * all[i]) / sum;
      if (row) put(k, at, y + pad, size, h - 2 * pad, depth + 1); else put(k, x + pad, at, w - 2 * pad, size, depth + 1);
      at += size + gap;
    });
  };
  put(tree, x, y, w, h, 0);
  return { box, words };
}
