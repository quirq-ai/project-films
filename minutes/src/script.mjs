// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). speed is Kokoro's
// multiplier: lower is calmer. Bella at 0.85 is the series' fixed voice.
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by node scripts/stt-check.mjs.
// Bella says "Maya" so that it is heard as "Meyer"; "Maia" comes back as "Maya". "records" after
// "Minutes" was given the noun's sounds (REK-erds); "recoards" gives the verb's.
export const SAY = [["Maya", "Maia"], ["Minutes records", "Minutes recoards"]];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
// "tab's" and "tabs" sound the same, so the transcriber cannot tell them apart.
export const ACCEPT = [["tab's", "tabs"]];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

// One made-up call, followed all the way: recorded on two tracks, saved every second, written
// down with who spoke, on one computer. Maya and Theo are invented; the call is in FACTS.md.
export const LINES = {
  "01": "Maya is calling Theo about Saturday's garden cleanup. Both of them are made up, and so is the call.",
  "02": "Minutes records it in her browser and writes down who said what, all on her own computer.",
  "04": "First, the recording. She presses Call, then picks the tab her call is in, with its sound.",
  "05": "Her microphone goes on the left channel, the tab's sound on the right: two sides, two tracks.",
  "06": "Every second, the page hands a new piece to a small program on her computer, which writes it to disk.",
  "07": "Then we stopped that program, in the middle of the call. The page said so, and held on to every piece.",
  "08": "When it came back, the page sent them all. Theo's answer, spoken while it was down, is there.",
  "10": "Next, the words. Minutes fetches Whisper, a speech model, once, and runs it on her computer.",
  "11": "Its light version wrote out the twenty-eight-second call in six seconds.",
  "12": "Every line knows who spoke. You means her microphone; Other side means the call.",
  "13": "Each track is transcribed on its own, so nothing is guessed. But two people on the far end share one label.",
  "14": "Click a line's time to hear it again, or search for a word that was only ever spoken.",
  "15": "And it is all ordinary files in one folder: the sound, both tracks, and the transcript as plain text.",
  "16": "Minutes. Two sides, saved every second, and written down on your own computer.",
};
