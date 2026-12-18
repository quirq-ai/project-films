# Minutes: the facts

The single source of truth for the narrator, the plates and every on-screen label. Checked on
18 Dec 2026 against the shallow clone `.src/minutes` (github.com/quirq-ai/minutes, commit
06be6ec1b606ff708ff6c8ee389732a011c60d03, 17 Dec 2026, "Compress recordings to save space")
and against a LOCAL RUN of that commit on this Mac (below). `path:line` is in `.src/minutes/`.
When a README number disagrees with the code or the tests, neither is used.

Minutes has no public live URL. No other running copy of Minutes was
opened or captured. Every screen in the film is the
LOCAL RUN, with a scratch HOME, a scratch data folder and a plainly made-up call.

## Numbers at a glance

| Fact | Value | Checked in |
| --- | --- | --- |
| The made-up call | 28.2 s, 6 lines, 2 invented people | LOCAL RUN, `meta.json` duration 28.2 |
| A piece every second | `MediaRecorder.start(1000)` | `minutes/web/recorder.js:163` |
| Measured gap between uploads | 1.002 to 1.039 s, mean 1.019 s (19 normal gaps) | LOCAL RUN, record log |
| Uploads for the call | 25 requests, 4 refused while the program was stopped | LOCAL RUN, record log |
| Program stopped | 0:06.2 to 0:10.8 of the call | LOCAL RUN, record log |
| On disk while stopped | 6 pieces, "67 KB saved, 25 KB waiting" at 0:09 | LOCAL RUN, `rec-outage` capture |
| Theo's first answer | 0:06.39 to 0:10.53, all of it while the program was stopped | LOCAL RUN, `transcript.json` |
| Waiting pieces sent | in one upload at 0:14.65 (109,933 bytes, offset 66,712) | LOCAL RUN, record log |
| Light speech model | Whisper small, 4 files, 486,212,372 bytes ("486 MB") | `minutes/transcripts.py:28-37`, files on disk |
| Model fetch here | about 73 s, once | LOCAL RUN, transcribe log |
| Transcription here | "Transcribed 28 s of sound in 6 s on 8 processor threads" | LOCAL RUN, server log; `minutes/transcripts.py:229` |
| Threads | `min(8, n // 2)` on a CPU with n cores (8 here) | `minutes/listen.py:107-108` |
| Files of the call | 7: log.txt 209 B, media.m4a 250K, meta.json 1.4K, peaks.json 6.3K, tracks.webm 346K, transcript.json 716 B, transcript.txt 446 B | LOCAL RUN, `ls -lhgo` |

## What it is

"Records your calls, screens and voice notes, and writes down what was said. Runs on your own
computer, with local Whisper transcripts. Windows, Mac or a server." (`projects.json` readme
line; README.md:1-13.) The page in the browser records; a small Python program on the same
computer stores what it records and transcribes it.

## How it works, end to end

1. **Call.** A Call records your microphone and the computer's sound, picked in the browser's
   share dialog; for a call in a browser tab, pick that tab (`minutes/web/recorder.js:9-10`,
   `minutes/web/app.js:131`). The idle page's card reads "Call · You and the other side"
   (capture `idle`).
2. **Two tracks.** "Calls keep the two sides apart: left is your microphone, right is the
   computer." A `ChannelMergerNode` with two inputs feeds a two-channel stream
   (`minutes/web/recorder.js:136-140`, `:213`). The folder keeps them in `tracks.webm`, left
   your microphone, right the computer (`minutes/store.py:3-11`, `minutes/media.py:202-228`);
   `media.m4a` is the sound to play, one channel (ffprobe: aac, 48000 Hz, 1 channel).
3. **Every second.** The browser's MediaRecorder hands over a piece every 1000 ms
   (`recorder.js:163`). The page sends pieces in order with
   `PUT /api/recordings/<id>/chunk?offset=` and "never drops one: what can't be sent waits
   here and is retried" (`recorder.js:39-79`), backing off 0.5 s, 1 s, 2 s, 4 s, at most 5 s
   (`recorder.js:75`). The program appends each piece and flushes it to disk with `os.fsync`
   (`minutes/store.py:109-136`).
4. **The program stops.** When an upload fails, the page says "Minutes has stopped running.
   Start it again. Keep this tab open: it's holding the recording and will save it."
   (`recorder.js:305-310`), and the footer reads "<saved> saved, <waiting> waiting"
   (`app.js:202-203`). LOCAL RUN: shown at 0:09 as "67 KB saved, 25 KB waiting".
5. **A closed tab** (code only, not shown in the film): on pagehide the page asks the program
   to save what has arrived (`recorder.js:368-370`, `/abandon` in `minutes/server.py:201-208`);
   after 150 s of silence a recording is saved without its tab (`minutes/jobs.py:10`).
6. **Stop and save.** The program turns the pieces into `media.m4a`, `tracks.webm` and
   `peaks.json` (the waveform) in a separate process (`minutes/media.py:1-8`, `:186-234`,
   `:384-399`). The page shows the waveform, You above and Other side below, with the legend
   "You · Other side" (capture `saved`; `app.js:659`).
7. **Transcribe.** The first transcript is asked for by hand; the model is never downloaded
   unasked (`minutes/transcripts.py:121`). The page says "Turns what was said into text, on this
   computer. The speech model is downloaded first, once (486 MB)." (capture `saved`). The
   default model is Best (large-v3-turbo, 1.6 GB) on a computer with 6 or more cores
   (`transcripts.py:59`); Light was chosen under Options before the first transcript (capture
   `options-light`). The model comes from huggingface.co (`transcripts.py:43`), SHA-256 checked.
8. **Who spoke.** "The two sides of a call are stored apart, so each is heard on its own and
   who said what is known, not guessed." (`minutes/listen.py:5-6`). Each side is transcribed,
   phrases the microphone only overheard from the other side are dropped
   (`listen.py:182-194`), and the phrases are put in the order they were said
   (`listen.py:197-206`). Lines are labelled "You" and "Other side" for calls
   (`listen.py:215`, `:239`; `app.js:371`, `:545`).
9. **The limit.** "Several people on the other side are not told apart." (README.md:57). The
   code has one label per side (`listen.py:215`). Also: "Transcripts contain mistakes, above
   all in names and when people talk over each other." (README.md:59).
10. **Play and search.** Each line's time is a button that moves the player there and plays
    (`app.js:546-548`); the line being played is marked (`aria-current`). Search covers
    "titles, notes and transcripts" (`app.js:429`) and shows the first matching line
    (`transcripts.py:277-293`). LOCAL RUN: "rakes" found the call at 0:14.
11. **Ordinary files.** One folder per recording under the data folder (`MINUTES_DATA`, or
    `--data`; `minutes/__main__.py:34`); the folder contents are listed in
    `minutes/store.py:3-11`. LOCAL RUN listing below.
12. **One machine.** The local program listens on 127.0.0.1 only (`__main__.py:67`) and
    refuses any other host or a cross-site request: "Minutes only answers its own page on this
    computer." (`minutes/access.py:61-79`). LOCAL RUN: every request the page made went to
    localhost:47710 (50 requests during the call). The only outside address the local program
    uses is huggingface.co, for the model (`transcripts.py:43`); Clerk is for the server mode
    only (`minutes/accounts.py`).
13. **Windows, Mac or a server.** README.md:13; the tests run on Windows, macOS and Ubuntu in CI
    (`.github/workflows/test.yml:17`). Shown in the close's small print only.

## The made-up call (illustrative, plainly invented)

Two invented people: Maya (the one recording, "You") and Theo (the other side). Voiced on this
Mac with the film engine's Kokoro-82M (`hyperframes tts`): Maya `bf_emma`, Theo `am_michael`,
speed 1.0 (Bella narrates and is not used). Script and timeline: `<scratch>/call/script.json`,
`timeline.json`. Lines, in the order said:

1. Maya: "Hi Theo, thanks for calling back. Are we still on for the garden cleanup?"
2. Theo: "We are, but I moved it to Saturday morning. Sunday looks like rain."
3. Maya: "Saturday is fine. What should I bring?"
4. Theo: "Gloves, and the big rakes if you still have them. Let's meet at nine, by the front gate."
5. Maya: "Nine, by the front gate. I'll bring coffee for everyone."
6. Theo: "Perfect. See you on Saturday."

Maya's side was Chrome's fake microphone playing `you.wav`; Theo's side was a local page,
"Call with Theo", playing `theo.wav`, shared as a tab with its sound. Recorded as a real Call:
not imported with "Add audio or video files".

## LOCAL RUN log (18 Dec 2026, local paths cut)

`<scratch>` is this film's scratch folder; `<film>` is `project-films/minutes`.

```
git -C .src/minutes archive HEAD | tar -x -C <scratch>/src
env -i PATH=/usr/bin:/bin:/usr/sbin:/sbin HOME=<scratch>/home PIP_CONFIG_FILE=/dev/null \
  python3.12 -m venv <scratch>/venv                     # the installed Python 3.12.7
env -i ... <scratch>/venv/bin/python -m pip install --no-cache-dir \
  -r src/requirements.txt -r src/requirements-transcripts.txt   # exit 0, 35 s, about 61 MB of wheels
env -i ... HOME=<scratch>/home TMPDIR=<scratch>/tmp <scratch>/venv/bin/python -m unittest \
  tests.test_minutes tests.test_transcripts tests.test_compress  # Ran 50 tests in 24.414s, OK
node <scratch>/tools/voice-call.mjs <film> <scratch>/call       # the call: 28.753 s per side
PORT=47710 <scratch>/tools/server.sh start
  # = cd <scratch>/src && env -i PATH=... HOME=<scratch>/home TMPDIR=<scratch>/tmp \
  #   MINUTES_DATA=<scratch>/data <scratch>/venv/bin/python -m minutes --port 47710 --no-browser
<scratch>/tools/chrome.sh    # Google Chrome 159, --headless=new, scratch profile, remote debugging
  # on 47720, --use-fake-device-for-media-stream, --use-file-for-fake-audio-capture=you.wav%noloop,
  # --auto-select-tab-capture-source-by-title="Call with Theo", audio service sandbox off so the
  # fake microphone can read the WAV, background throttling off; microphone granted to
  # http://localhost:47710 over the debugging protocol
node <scratch>/tools/setup.mjs        # captures idle, options-best; picks Light; options-light
  # settings after: model = small, transcribe = true, language = auto
node <scratch>/tools/record.mjs 47710 1 1   # the Call, with the program stopped mid-call
node <scratch>/tools/transcribe.mjs 20261218-071257-c0ca   # Transcribe: fetch Light, then text
node <scratch>/tools/explore.mjs 20261218-071257-c0ca      # transcript-tall, line-play, search
<scratch>/tools/server.sh stop ; Chrome closed
```

A test run of the same steps went to a separate data folder on port 47711 first (to find the
headless settings), was never transcribed, and is not in the film.

Record log (`<scratch>/logs/record-47710.json`), seconds from the start of the recording:
title typed 1.5; uploads accepted at 1.015, 2.033, 3.053, 4.074, 5.093 and 6.114 (offsets 0 to
55,986); program stopped 6.23; uploads refused at 7.13, 7.64, 8.65; program started
10.75 (that upload also refused, the program was still starting); the waiting 109,933 bytes went
in one upload at 14.65; moment marked 18.1 ("[0:17] Saturday at nine, front gate"); Stop and
save 28.2. All 50 requests went to http://localhost:47710.

Transcribe log: "Getting the speech model" from 0.1 s to 73.4 s, "Transcribing" at 73.4 s,
transcript shown at 79.5 s. Server log line: `Transcribed 28 s of sound in 6 s on 8 processor
threads`. Model files: config.json 2,370; tokenizer.json 2,203,239; vocabulary.txt 459,861;
model.bin 483,546,902 bytes.

The call's folder, from the data folder:

```
$ ls
models
recordings
settings.json
$ ls -lhgo recordings/20261218-071257-c0ca
total 1248
-rw-r--r--@ 1    209B Dec 18 07:15 log.txt
-rw-r--r--@ 1    250K Dec 18 07:13 media.m4a
-rw-r--r--@ 1    1.4K Dec 18 07:15 meta.json
-rw-r--r--@ 1    6.3K Dec 18 07:13 peaks.json
-rw-r--r--@ 1    346K Dec 18 07:13 tracks.webm
-rw-r--r--@ 1    716B Dec 18 07:15 transcript.json
-rw-r--r--@ 1    446B Dec 18 07:15 transcript.txt
$ cat recordings/20261218-071257-c0ca/transcript.txt
[0:01] You: Hi Theo, thanks for calling back. Are we still on for the garden cleanup?

[0:06] Other side: We are, but I moved it to Saturday morning. Sunday looks like rain.

[0:11] You: Saturday is fine, what should I bring?

[0:14] Other side: Gloves and the big rakes if you still have them. Let's meet at 9 by the front gate.

[0:20] You: 9 by the front gate, I'll bring coffee for everyone.

[0:25] Other side: Perfect, see you on Saturday.
```

The transcript matches the script word for word, apart from punctuation and "9" for "nine".

## Captures (all LOCAL RUN, 1600 x 1000 at 2x, light colour scheme)

`idle`, `options-best`, `options-light`, `rec-maya` (0:03), `rec-outage` (0:09), `rec-theo`
(0:15), `rec-notes` (0:21), `saved`, `model-getting` (30%), `transcribing`, `transcript`,
`transcript-tall` and `line-play` (1600 x 1400), `search`. The footer line with the disk's
free space is cropped out of every frame.

## Left out

- README speeds ("9 minutes for an hour, even on a single fast core") and the compression
  table (570 MB to 134 MB in 3 min): the project's own measurements, not checked by a test or
  measured here. Compression is not in the film.
- The Best model (1.6 GB): not downloaded (not approved for this film).
- Sign-in tests (`tests/test_accounts.py`): need `pyjwt` from requirements-server.txt, not
  installed. The server mode is not shown.
- The closed-tab path is code only (item 5) and is not claimed in the film.

## Words the narrator must say right

- Minutes: the product, "MIN-its". "Minutes records" is respelled "Minutes recoards" so the
  verb is said (scripts/sounds.mjs).
- Maya: respelled "Maia" for the voice (heard back as "Maya").
- Whisper: the speech model's name (OpenAI's Whisper, run through faster-whisper).
