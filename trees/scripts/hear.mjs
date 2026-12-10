// The ear: transcribes a take on this machine with `hyperframes transcribe` (Parakeet when it is
// installed, else whisper.cpp small.en; the first run downloads the model) and lines the heard
// words up with the words that were sent to the voice. voice.mjs uses the word timings for
// captions and scene cues; stt-check.mjs uses the transcript to find words the voice got wrong.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { hf } from "./hf.mjs";

/** Transcribe one audio file: { text, words: [{ text, start, end }], engine }. */
export async function transcribe(file) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "hear-"));
  try {
    const out = await hf(["transcribe", file, "--json", "--dir", dir]);
    const words = JSON.parse(fs.readFileSync(out.transcriptPath ?? path.join(dir, "transcript.json"), "utf8"))
      .filter((w) => w.text?.trim())
      .map((w) => ({ text: w.text.trim(), start: +w.start, end: +w.end }));
    return { text: words.map((w) => w.text).join(" "), words, engine: [out.engine, out.model].filter(Boolean).join(" ") };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

// Number words become digits ("thirty" and "30" match): transcribers write digits.
const UNITS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
function numbers(words) {
  const out = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i], u = UNITS.indexOf(w), t = TENS.indexOf(w);
    if (t > 1) {
      const next = UNITS.indexOf(words[i + 1] ?? "");
      if (next > 0 && next < 10) { out.push(String(t * 10 + next)); i++; } else out.push(String(t * 10));
    } else if (u >= 0) out.push(String(u));
    else out.push(w);
  }
  return out;
}
/** Comparable tokens: compatibility forms folded (NFKC: the subscript in CO₂ reads as 2), lower case, no punctuation, hyphens split, number words as digits. */
export const norm = (s) => numbers(s.normalize("NFKC").toLowerCase().replace(/(\d),(\d)/g, "$1$2").replace(/-/g, " ").replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean));

/** Longest common subsequence of two token lists, as matched index pairs. */
export function lcs(a, b) {
  const m = a.length, n = b.length, L = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const pairs = [];
  let i = 0, j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) { pairs.push([i, j]); i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) i++;
    else j++;
  }
  return pairs;
}

/**
 * Timings for the words of `said` (the text sent to the voice) from the heard words. A word
 * the transcriber matched takes its heard timing; a run it did not (a slurred name, "two
 * hundred and four" heard as "204") shares the time between its matched neighbours, split by
 * length, so every word still gets a place for captions and cues.
 */
export function timings(said, heard, duration) {
  const words = said.split(/\s+/).filter(Boolean);
  const tok = [], owner = [];
  words.forEach((w, i) => norm(w).forEach((t) => { tok.push(t); owner.push(i); }));
  const htok = [], howner = [];
  heard.forEach((w, i) => norm(w.text).forEach((t) => { htok.push(t); howner.push(i); }));
  const out = words.map((text) => ({ text, start: null, end: null }));
  for (const [a, b] of lcs(tok, htok)) {
    const w = out[owner[a]], h = heard[howner[b]];
    w.start = w.start == null ? h.start : Math.min(w.start, h.start);
    w.end = w.end == null ? h.end : Math.max(w.end, h.end);
  }
  // Fill each unmatched run between its neighbours' edges.
  for (let i = 0; i < out.length; i++) {
    if (out[i].start != null) continue;
    let j = i;
    while (j < out.length && out[j].start == null) j++;
    const from = i ? out[i - 1].end : (heard[0]?.start ?? 0);
    const to = j < out.length ? out[j].start : Math.max(from, heard.length ? heard[heard.length - 1].end : duration);
    const run = out.slice(i, j);
    const total = run.reduce((n, w) => n + w.text.length, 0) || 1;
    let t = from;
    for (const w of run) {
      const d = ((to - from) * w.text.length) / total;
      w.start = t;
      w.end = t += d;
    }
    i = j - 1;
  }
  return out.map((w) => ({ text: w.text, start: +w.start.toFixed(3), end: +w.end.toFixed(3) }));
}
