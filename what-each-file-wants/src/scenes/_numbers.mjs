// Every measured number on the screen, in one place. They come from lab/out.txt (FACTS.md says
// which step): lab/run.sh on the film's first full cut. The pictures out of the film come from
// the same cut (lab/shots.py), and the screen says so. 07 types two of them again in its motion,
// which cannot read this file.
export const N = {
  cut: "MEASURED ON THE CUT BEFORE THIS ONE",
  words: { bytes: 23231, zip: 4507, times: 5.2, others: "5.9 TO 6.8", wrong: 92.5, notes: 1688, back: 22030, kept: 1201 },
  cat: { bytes: 405900, jpeg: 27852, times: 14.6, changed: 94.8, by: 2.4, most: 42, zip: 1.3 },
  film: { pictures: 6150, dots: 38257920000, bytes: 41074694, times: 931, zip: 3.7, others: 7.9, whole1: 281675449, wholeTimes: 136 },
  kinds: { whole: 28, gap: 250, middle: 3075, since: 79, bigger: 9.7 },
  newer: { percent: 38.8, score: 96.4, ours: 94.3 },
  log: { bytes: 826946, lines: 6150, one: 115622, times: 7.2, garbled: 92.9, hundred: 124621, more: 7.8, before: 411956, piece: 10258, pieces: 62 },
  folder: { before: 41231694, after: 41067103, percent: 0.4 },
  again: { bytes: 42840145, percent: 4.3, score: 93.0 },
  master: { bytes: 401477692, times: 9.8 },
};
export const com = (n) => n.toLocaleString("en-US");
export const MB = (b) => Math.round(b / 1e6);
