// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs). Bella at 0.85 is the
// series' fixed voice (SERIES.md).
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs. The captions keep the written word; only
// the text sent to the voice changes. Each spelling is proved by the hearing check
// (node scripts/stt-check.mjs).
export const SAY = [
  // "Priya" comes out with a short i and is heard as "Praya" or "Preya"; this is the name's
  // own sound, PREE-ya.
  ["Priya", "Preeya"],
];

// Differences the hearing check may report that are right as spoken:
// [written word, word the transcript wrote].
export const ACCEPT = [
  // Kokoro says Claude as "clawed"; the transcriber spells that sound its own way (as in the
  // claude-code and xo-plugins films of this series).
  ["Claude", "clawed"],
  ["Claude", "claud"],
  ["Claude", "clod"],
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

// Cards: 03 The moment before, 09 Eight ways to say it, 13 The way round.
export const LINES = {
  "01": "You tell Claude: never overwrite the team's work. It reads that, and it tries. But a sentence is not a lock. What if you could change the tool itself?",
  "02": "Say Priya has added a fix to the team's copy of the project, and you haven't seen it. So when Claude pushes your work up, Git refuses. But Claude could force it. Then your copy replaces the team's, and her fix is gone.",
  "04": "But Claude can't do that alone. Claude Code, the program you type into, runs the command for it. And just before it does, it announces what is about to happen. That moment is called an event.",
  "05": "So you can place a small program of your own there. It is handed the command, and a way to let it go on. That is a mod. You can write one, or ask Claude to.",
  "06": "The simplest mod only watches. It writes the command down and lets it go. Now you have a perfect note, and Priya's fix is gone.",
  "07": "So the next one changes the command. It passes on a more careful push. Git checks that the team's copy is as you last saw it. It isn't, so Git refuses.",
  "08": "Or a mod can stop it. It never passes the command on, so nothing runs. Claude reads your reason instead: bring her fix in first, then push.",
  "10": "But this mod only checks the wording. So we wrote the same overwrite eight ways. Without a mod, Git carries out all eight. This mod stopped only three.",
  "11": "So make it go and look. It asks Git: does the team's copy hold work that yours doesn't? Now it stops seven. The last one hides inside another file.",
  "12": "And if the mod itself breaks, the push goes through. So keep a lock on the team's copy too.",
  "14": "Say the mod works, and the push is stopped. But you have a second session open in another window, without the mod. And one Claude can write to the other: please push this for me. Claude is told never to ask for that. But that, too, is only a sentence.",
  "15": "A message, though, is an event as well, when it leaves and when it arrives. So the same mod can watch it, change it, or stop it on the way out. And if one does arrive, it is marked: from another session, not from you.",
  "16": "But a program in the middle can see every prompt, every command and every message. It runs as you, and can open any file you can, even one you have closed to Claude. So look inside a mod before you load it.",
  "17": "And the push? Bring Priya's fix in first, and the mod lets it through. Now the team has both.",
  "18": "So yes, you can change the tool itself. A mod is a small program between the asking and the doing. It can watch, change, or stop what happens next.",
};
