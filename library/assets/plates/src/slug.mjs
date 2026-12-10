// slug: BRANCH NAME = GITHUB SLUG (README.md:9). Left, a project on GitHub (the README's own
// example, google-research/timesfm, labelled as such); right, the library's branches: main
// and attic (the two reserved names, library:31-32) and one branch per project, named
// owner/repo. The accent is the one branch that carries the project's own name, and the
// arrow that says it is the same name (its words are the keyed group "same"). Content stays in plate y 90 to 520 so the README's
// clone line fits under the plate in the scene.
//
//   node assets/plates/src/slug.mjs

import { line, rect, path_, circle, centreLine, register, mono, note, writing, writePlate, curveArrow, P, W, H } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
con.push(centreLine(110, 560, 1500, 560));
con.push(line(110, 150, 680, 150));
con.push(line(900, 150, 1500, 150));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- upstream: the project on GitHub
lbl.push(mono(110, 132, "UPSTREAM · ON GITHUB", { size: 20, ls: 5 }));
main.push(rect(110, 178, 570, 226, 16));
// a repository glyph: a book with its spine
det.push(path_(`M${P(144, 212)}L${P(144, 258)}L${P(184, 258)}L${P(184, 212)}ZM${P(152, 212)}L${P(152, 258)}M${P(158, 226)}L${P(176, 226)}`));
lbl.push(mono(204, 246, "github.com/", { size: 26, ls: 1 }));
lbl.push(mono(144, 318, "google-research/timesfm", { size: 34, ls: 0 }));
det.push(writing(146, 352, 470, 3, 16, 5));
lbl.push(note(110, 448, "the README's own example", { size: 24 }));

// ---------------------------------------------------------------- the library: one branch each
lbl.push(mono(900, 132, "THE LIBRARY · A BRANCH EACH", { size: 20, ls: 5 }));
const TX = 954; // the tags' left point
const tag = (y, w) => path_(`M${P(TX, y)}L${P(TX + 20, y - 24)}L${P(TX + w, y - 24)}L${P(TX + w, y + 24)}L${P(TX + 20, y + 24)}Z`) + circle(TX + 22, y, 4);
const rows = [
  [204, "main", 120, "the tool and the index", "main"],
  [272, "attic", 132, "the retired", "main"],
  [356, "google-research/timesfm", 456, "for example", "acc"],
  [440, "owner/repo", 222, null, "det"],
  [500, "owner/repo", 222, null, "det"],
];
// the rack: a spine joining every branch of the one repository
main.push(path_(`M${P(926, 186)}L${P(926, 512)}`));
lbl.push(mono(926, 548, "refs/heads/", { anchor: "middle", size: 18, ls: 2 }));
for (const [y, name, w, gloss, layer] of rows) {
  const into = layer === "acc" ? acc : layer === "det" ? det : main;
  into.push(path_(`M${P(926, y)}L${P(TX, y)}`));
  into.push(tag(y, w));
  lbl.push(mono(TX + 40, y + 8, name, { size: layer === "acc" ? 25 : 24, ls: 0 }));
  if (gloss) lbl.push(note(TX + w + 22, y + 8, gloss, { size: 24 }));
}
lbl.push(note(TX + 300, 512, "and so on, one per project", { size: 22 }));

// ---------------------------------------------------------------- the accent: the same name
acc.push(curveArrow(684, 300, 820, 300, TX - 12, 352, 14));

writePlate("slug", "Branch name = GitHub slug: google-research/timesfm on GitHub is the google-research/timesfm branch", { con, main, det, acc, lbl });

// The arrow's words, a keyed group the scene fades in with the accent.
appendKeyed("slug", { same: { w: 2.4, items: [note(720, 274, "the same name", { size: 24 }).replace("<text ", '<text stroke="none" ')] } });
