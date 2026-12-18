---
format: 1920x1080
duration: 115.6
message: "Minutes records a call on two tracks, saves it every second, and writes down who said what, all on your own computer."
arc: Hook → Promise → I → II → Close (callback to the hook)
audience: people who record calls or voice notes and want them written down without sending them anywhere
mode: autonomous
---

# Minutes · A field guide in plates

**Message.** Minutes is a small program you run on your own computer and use in your
browser. It records a call with your side and the other side on separate tracks, hands every
second to disk as it goes, so a stop in the middle loses nothing, and writes down what was
said with a speech model it fetches once, so every line knows who spoke.

**The spine.** One made-up call, Maya to Theo about Saturday's garden cleanup, followed from
the press of Call to a plain text file. Plates and LOCAL RUN screens share one surveyor
frame; the HUD counts SECONDS SAVED, the call's one-second pieces on disk (0, then 3, 6,
held at 6 while the program is stopped, then 28 once it is back). No badge: no single number
for "one machine" stays true for the whole film. The ruler marks I Record and II Transcribe.

**Brand.** Series paper theme: warm paper ground, ink, one blue accent, Instrument Serif
display, Newsreader body, JetBrains Mono labels. Minutes' own dark UI appears only inside its
captured screens.

**Bans.** No fake UI: every product screen is a capture of the LOCAL RUN. No decorative glow,
gradient text or dashes. Never any other running copy of Minutes, no sign-in, no
emails, tokens, keys, local paths or hostnames other than localhost. The disk-free line in the
rail's footer is cropped out wherever the rail shows.

**Truthfulness.** Real: every screen (LOCAL RUN of 06be6ec on this Mac), the upload times,
offsets and sizes (record log), the model size (486,212,372 bytes) and the 6 s transcription
(the program's own line, Light on 8 threads), the folder listing and transcript text.
Made up: Maya, Theo, their call and its words (Kokoro voices bf_emma and am_michael, played
into the recording as a real Call), and the call's tab page "Call with Theo". The outage was
deliberate: we stopped the program at 0:06 and started it at 0:10.75. The README's speed and
compression figures are not shown (FACTS.md, "Left out").

**Seams.** Default chromatic cuts; cards on a light leak; the score closes in while the
program is stopped (frame 07) and opens again for frame 08.

## Frame 1: One made-up call (0:00 to 0:08)

- scene: plate `call`: Maya's laptop and microphone, Theo's laptop, the call between them,
  "Saturday's garden cleanup", stamp EXAMPLE · A MADE-UP CALL
- duration: 8.36
- transition_in: cut
- voiceover: "Maya is calling Theo about Saturday's garden cleanup. Both of them are made up, and so is the call."
- src: index.html#s01
- status: built

Maya draws on "Maya", Theo on "Theo", the call on "Saturday's", the stamp on "made".

## Frame 2: This is Minutes (0:08 to 0:16)

- scene: LOCAL RUN start page: wordmark, dek, the page's own line "written to this computer
  every second ... never leave it", tabs for chapters I and II
- duration: 7.27
- transition_in: chroma
- voiceover: "Minutes records it in her browser and writes down who said what, all on her own computer."
- src: index.html#s02
- status: built

Wordmark fills on "Minutes"; tab I on "browser", tab II on "writes"; underline on "own".

## Frame 3: Chapter I, Record (0:16 to 0:18)

- scene: card "I · Record", gloss "two tracks · every second"
- duration: 2.6
- transition_in: leak
- voiceover: none
- src: index.html#s03
- status: built

## Frame 4: Press Call (0:18 to 0:25)

- scene: LOCAL RUN rail: the Call card is ringed, then the recorder at 0:03 wipes down over it;
  right: Call, "You and the other side", YOU her microphone, COMPUTER the tab she picks, and
  the picked tab "Call with Theo" filling its dashed place
- duration: 7.24
- transition_in: chroma
- voiceover: "First, the recording. She presses Call, then picks the tab her call is in, with its sound."
- src: index.html#s04
- status: built

Ring on "Call"; the tab chip on "tab"; lines from both meters; counter to 3.

## Frame 5: Two sides, two tracks (0:25 to 0:33)

- scene: plate `tracks` (fig. 2): microphone and the tab's sound into ChannelMergerNode, LEFT ·
  YOU and RIGHT · OTHER SIDE out to tracks.webm, the source line from recorder.js
- duration: 8.28
- transition_in: chroma
- voiceover: "Her microphone goes on the left channel, the tab's sound on the right: two sides, two tracks."
- src: index.html#s05
- status: built

Mic on "microphone", LEFT on "left", tab on "tab's", RIGHT on "right", file and quote on "two".

## Frame 6: A piece every second (0:33 to 0:41)

- scene: plate `pieces` (fig. 3): the page, six one-second pieces on a belt, the sixth PUT with
  offset 55986, the program's window (empty until its word), DISK append then fsync,
  "measured here: one every 1.02 s"
- duration: 7.92
- transition_in: chroma
- voiceover: "Every second, the page hands a new piece to a small program on her computer, which writes it to disk."
- src: index.html#s06
- status: built

Pieces land one a second from "second" with the counter 4, 5, 6; PUT on "hands"; the program
on "program"; disk on "writes".

## Frame 7: The program stops (0:41 to 0:49)

- scene: LOCAL RUN recorder at 0:09 with the page's notice and footer "67 KB saved, 25 KB
  waiting"; right: 0:06 THE PROGRAM STOPS, "Theo is still answering", the uploads of the first
  9 seconds from the record log (six accepted, three refused), "6 seconds on disk, 25 KB held
  in the tab"
- duration: 7.98
- transition_in: chroma
- voiceover: "Then we stopped that program, in the middle of the call. The page said so, and held on to every piece."
- src: index.html#s07
- status: built

Stamp and the three refusals on "stopped"; line from Theo's meter on "middle"; ring on the
notice on "said"; footer underline on "held". Counter stays 6.

## Frame 8: Nothing lost (0:49 to 0:57)

- scene: LOCAL RUN saved recording's waveform (0:00 to 0:28): the stop window 0:06 to 0:10,
  the 0:14 send of the waiting 110 KB, Theo's answer ringed
- duration: 7.92
- transition_in: chroma
- voiceover: "When it came back, the page sent them all. Theo's answer, spoken while it was down, is there."
- src: index.html#s08
- status: built

Band at the start; "back" tick; "sent" line and counter 14; ring on "Theo's"; counter 28 on
"there".

## Frame 9: Chapter II, Transcribe (0:57 to 1:00)

- scene: card "II · Transcribe", gloss "who spoke · play · search"
- duration: 2.6
- transition_in: leak
- voiceover: none
- src: index.html#s09
- status: built

## Frame 10: A speech model, fetched once (1:00 to 1:07)

- scene: three LOCAL RUN strips: Options with Light chosen ("Uses Whisper small."), the
  Transcript section's own words about the download, and "Getting the speech model, 30%";
  note MEASURED HERE: 486,212,372 BYTES, ABOUT 73 S, ONCE
- duration: 7.64
- transition_in: chroma
- voiceover: "Next, the words. Minutes fetches Whisper, a speech model, once, and runs it on her computer."
- src: index.html#s10
- status: built

Underlines on "Whisper", "once", "computer"; the download strip fills its place on "fetches".

## Frame 11: Six seconds (1:07 to 1:13)

- scene: terminal card from the LOCAL RUN program window (data folder path cut to "…"), the
  line "Transcribed 28 s of sound in 6 s on 8 processor threads"; figures 28s and 6s
- duration: 6.06
- transition_in: chroma
- voiceover: "Its light version wrote out the twenty-eight-second call in six seconds."
- src: index.html#s11
- status: built

28s on "twenty-eight-second"; 6s and the underline on "six".

## Frame 12: Who spoke (1:13 to 1:20)

- scene: LOCAL RUN transcript: three You lines and three Other side lines; keys YOU / her
  microphone, OTHER SIDE / the call
- duration: 6.55
- transition_in: chroma
- voiceover: "Every line knows who spoke. You means her microphone; Other side means the call."
- src: index.html#s12
- status: built

Rings on the You labels on "You", the Other side labels on "Other".

## Frame 13: Known, not guessed (1:20 to 1:29)

- scene: plate `sides` (fig. 9): each track on its own time axis, merged in time order into
  labelled lines; the limit: two people on one track, one label
- duration: 8.9
- transition_in: chroma
- voiceover: "Each track is transcribed on its own, so nothing is guessed. But two people on the far end share one label."
- src: index.html#s13
- status: built

## Frame 14: Play and search (1:29 to 1:36)

- scene: LOCAL RUN: the 0:14 line, the player at 0:16 / 0:28, and a search for "rakes" finding
  the call by what was said
- duration: 6.71
- transition_in: chroma
- voiceover: "Click a line's time to hear it again, or search for a word that was only ever spoken."
- src: index.html#s14
- status: built

Ring on 0:14 on "Click"; arrow and "playing from 0:14" on "hear"; ring on the search box on
"search"; underline and label on "word".

## Frame 15: Ordinary files (1:36 to 1:45)

- scene: terminal card of the LOCAL RUN data folder: `ls -lhgo` of the recording's folder
  (verbatim) and the first three lines of transcript.txt (the rest cut to "…")
- duration: 9.31
- transition_in: chroma
- voiceover: "And it is all ordinary files in one folder: the sound, both tracks, and the transcript as plain text."
- src: index.html#s15
- status: built

Listing by "ordinary"; underlines on media.m4a ("sound"), tracks.webm ("tracks"),
transcript.txt ("transcript"); the cat output, then the bar on "plain".

## Frame 16: Close (1:45 to 1:56)

- scene: the call plate's drawing as a ghost; wordmark Minutes; the README's promise; the
  address github.com/quirq-ai/minutes; MADE BY QuirqAI with the q mark
- duration: 10.24
- transition_in: chroma
- voiceover: "Minutes. Two sides, saved every second, and written down on your own computer."
- src: index.html#s16
- status: built
