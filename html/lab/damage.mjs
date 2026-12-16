// Breaks a page at random, the same way every run: copy n always gets the same damage.
export function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Each hit lands on one random character: lose it, type it twice, swap it with the next one,
// or overwrite it with another character taken from the same page.
export function damage(text, hits, n) {
  const r = rng(n * 7919 + 1);
  const c = [...text];
  const keys = [...text];
  for (let i = 0; i < hits; i++) {
    const at = Math.floor(r() * (c.length - 1));
    const kind = Math.floor(r() * 4);
    if (kind === 0) c.splice(at, 1);
    else if (kind === 1) c.splice(at, 0, c[at]);
    else if (kind === 2) [c[at], c[at + 1]] = [c[at + 1], c[at]];
    else c[at] = keys[Math.floor(r() * keys.length)];
  }
  return c.join("");
}
