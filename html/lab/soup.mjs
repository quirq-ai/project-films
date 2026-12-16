// A page of random tags, for the limits of the claim: 20 to 40 pieces, the same every run.
import { rng } from "./damage.mjs";
const TAGS = "a abbr address applet area article aside b big blockquote body br button caption center cite code col colgroup dd del details dfn dialog dir div dl dt em fieldset figcaption figure font footer form h1 h2 h3 h4 h5 h6 head header hgroup hr html i input ins kbd label legend li listing main map mark marquee menu meter nav nobr ol optgroup option output p param picture pre progress q rp rt ruby s samp search section select slot small span strike strong sub summary sup svg math path mi mo foreignObject desc table tbody td template textarea tfoot th thead time title tr track tt u ul var wbr x-kettle".split(" ");
export function soup(n, without = []) {
  const tags = TAGS.filter((t) => !without.includes(t));
  const r = rng(n * 104729 + 3), pick = (a) => a[Math.floor(r() * a.length)];
  let s = r() < 0.7 ? "<!DOCTYPE html>" : "";
  const len = 20 + Math.floor(r() * 20);
  for (let i = 0; i < len; i++) {
    const k = r();
    s += k < 0.45 ? `<${pick(tags)}>` : k < 0.8 ? `</${pick(tags)}>` : k < 0.97 ? pick(["kettle", " ", "four ", "\n", "&amp;", "64"]) : "<!--note-->";
  }
  return s;
}
