# Building Chromium: the facts

The one place the voice, the plates and the labels take their claims from. Read and measured on
16 December 2026. Public pages only, no sign-in.

Where things were checked:

- **lab**: `lab/run.sh` on this Mac, output in `lab/out.txt`. It counts the projects credited by the
  Chrome on this Mac, and builds a made-up toy browser on two pretend machines with one shelf.
- **records**: `lab/records.py`, output in `lab/records.txt`. It reads Chromium's public records
  (Gerrit, Gitiles, Buildbucket, the builds' own logs) and prints every number used for the example.
- **source**: Chromium at `3e5b8bf3` (16 Dec 2026), and at `3245701e` (the example, 3 Dec 2026);
  Siso at `782973d2`, the version Chromium pins; goma at `5de52a5e`; reclient's README; the Remote
  Execution API. All read on the web.
- **article**: github.com/sharmasuraj0123/writings, chromium/deps-and-goma, as of 18 September 2026.

"Chromium" is the open code that Chrome is built from. The builds below are Chromium's. The voice
says Chrome, and the screen explains the difference once, in frame 04.

## The example

**Roll PDFium from 5a24338b9bbe to 98cc8bd132c4 (9 revisions)**, Chromium change 8897834.

| When (UTC, 2026) | What |
| --- | --- |
| 2 Dec 21:31 | PDFium `c74b4220`: "Decode eight white or black JBIG2 generic region pixels at once" |
| 3 Dec 09:14:26 | the robot writes the change to the file |
| 3 Dec 09:18:42 | the Linux build begins |
| 3 Dec 09:23:15 | the Linux build is done: 4 min 32.49 s |
| 3 Dec 09:48:05 | the change is in Chromium's main code, as `3245701e`: 33 min 39 s after it was written |
| 11 Dec 16:41 | a new compiler is tried (change 8955669) |
| 11 Dec 20:50 | it lands; at 21:52 it is taken out again (change 8964971) |

## Claims, frame by frame

| Frame | The voice says | The fact | Checked in |
| --- | --- | --- | --- |
| 01 | A separate project draws the page, PDFium | PDFium is Chromium's PDF library, with its own repository and its own changes | pdfium.googlesource.com; credited in this Mac's Chrome |
| 01 | Hundreds more inside | 471 entries, 463 different names on chrome://credits, Chrome 159.0.8154.59 | lab |
| 02 | Ten minutes apart, two different browsers | On 3 Dec the robots wrote a new version into the file 171 times: every 8 min 25 s on average | records |
| 04 | Every version is written down, in one long file | `DEPS`: 4,996 lines, 433 entries on 3 Dec (272 git, 130 packages, 31 stored files) | records |
| 04 | Forty digits, one exact copy | line 347, `'pdfium_revision'`, a git commit | records |
| 04 | Every machine gets the same copy | the toy list gave both machines the same files and the same names | lab |
| 05 | Some scans twice as fast | its author measured more than 2x on one kind of scan, and up to 10% on another. One big file: 1.52 s, now 0.73 s, on their laptop | records |
| 05 | Chrome's file still named the older copy | `5a24338b` is nine changes behind `98cc8bd1`. It was written into the file on 2 Dec 2026 at 09:11:07 UTC (commit `6ddf4009`); PDFium's change came at 21:31, twelve hours later | records |
| 05 | Why it is faster: a scanned letter is mostly white | the change's own rule, followed on screen for a made-up row of 64 dots: a group of eight starts at every eighth dot, and is taken at once when the eight dots, the two rows above and the four dots before are all white (or all black). 64 steps become 29 | source: PDFium `c74b4220` |
| 06 | A robot changed that one line | one line out, one line in, plus the same version in the git link `third_party/pdfium` | records |
| 06 | More than 170 times that day | 1,298 changes that day, 260 by the robots, 171 of those to `DEPS` | records |
| 08 | Eighty thousand files | 82,000 C and C++ files for the Linux builder on 11 Dec, its tests included | records |
| 08 | A whole working day on a laptop | a Chromium engineer about their modern laptop, in a 2023 talk: "seven to eight hours" | source: docs/transcripts/wuwt-e06-open-source.md:887 |
| 09 | Nearly everything else has been compiled before | 44,580 of the 44,686 looked up were on the shelf | records |
| 09 | A name from the command, the compiler and every file | an action's name is the digest of its command and of the files it needs; the compiler is one of those files | source: Remote Execution API, `message Action`; Siso, execute/cmd.go:632 to 649; build/config/siso/clang_unix.star:221 |
| 10 | You know the name before the work; look first; take it | the standard's action cache exists to answer one question, has this been done, and to hand back the result | source: remote_execution.proto:141. Lab: 31 compiled on one machine, 0 on the other |
| 10 | Same versions, same names, on every machine | `pages_1.cc` got the same name on both machines, and 31 of 31 results were the same, byte for byte | lab |
| 11 | goma, a helper, in a language of its own | it stands in front of the compiler and sends the request to a server, in messages of its own, `ExecReq` | source: goma README:19, lib/goma_data.proto:236 |
| 11 | reclient, in an open one, so any company could answer | a client of the Remote Execution API, with a wrapper around each build command; that API is an open standard with several servers | source: reclient README:3 and 30; bazelbuild/remote-apis |
| 11 | The question in the open language | `GetActionResult`, in the service `ActionCache` of the Remote Execution API: "Retrieve a cached execution result" | source: remote_execution.proto:157 to 170, read again on 16 Dec 2026 |
| 11 | goma until May 2024, reclient until October 2026 | goma's public repository was emptied to its README on 21 May 2024 (commit `a7ef82eb`); reclient was taken out of Chromium on 28 October 2026 | source |
| 11 | Siso is the build program, and asks for itself | it replaces Ninja, talks to the shelf natively, and is Chromium's primary build system | source: Siso README:6, 11, 39 |
| 12 | A hundred and six, a hundred of them PDFium's | Linux build 8663447742002201297: 44,686 looked up, 44,580 on the shelf, 106 compiled, 100 in third_party/pdfium | records |
| 13 | Four and a half minutes | 4 min 32.49 s, to compile and link, with other machines helping | records |
| 13 | Thirty-four minutes after the line changed | 09:14:26 to 09:48:05, 33 min 39 s | records |
| 13 | Then its tests, on several systems (screen) | the builder's own steps after "compile" are "isolate tests", the test triggers and their checks, to 09:28:08; Linux, Mac, Windows and ChromeOS builders are all in the change's record | records; `.hyperframes/scratch/steps.py` on build 8663447742002201297 |
| 15 | The file lists the compiler too | `DEPS`, `src/third_party/llvm-build/Release+Asserts`; change 8955669 edits 96 lines of that entry and 2 of `update.py` | source, records |
| 15 | That entry changed, and nothing else | the change holds the compiler's entry in `DEPS` and the same version in one script | records |
| 15 | New compiler, new names | the compiler's version is put into every command on purpose, so that a new compiler recompiles everything | source: build/config/compiler/BUILD.gn:1687 |
| 15 | Seventy-three thousand files | Linux build 8662694718113334769: 73,418 of 82,000 compiled, in 9 min 59 s; 57.8 hours of work, at most 640 files at a time | records |
| 15 | The order of the burn (screen) | every file lights up in the slice of the build in which it was finished: 24 slices of 10.8 s to 561.0 s. 550 s are shown in 4.86 s, about 115 times faster | `assets/map/map.mjs` |
| 16 | Chrome's own shelf is by invitation, and yours starts out empty | "We do not guarantee when you will be invited." Others may use any compatible server of their own | source: docs/linux/build_instructions.md:241 to 297 |
| 16 | A first build at home is always like that | the same talk as 08; the docs ask for 100 GB of disk and allow 30 minutes just to fetch | source: build_instructions.md:18, 99 |

## Text for the screen, exact

- 01: `463 PROJECTS CREDITED IN THE CHROME ON THIS MAC` and `See yours: chrome://credits`. Part names and
  what each does, from its own README: PDFium draws PDF pages, Skia draws shapes, V8 runs JavaScript,
  FFmpeg unpacks video (Chromium's `media/README.md`), HarfBuzz shapes text, SQLite stores data (copied
  into Chromium, `third_party/sqlite/README.chromium`), ANGLE draws in 3D (WebGL runs on it), WebRTC
  makes calls. All are on that page.
- 02: `3 DEC 2026 (UTC), SPED UP`, `08:55 ONE PERSON STARTS`, `09:05 ANOTHER, TEN MINUTES LATER`, `171 NEW
  VERSIONS THAT DAY, ONE EVERY 8 MINUTES`. The versions are the ones in the file at those minutes: ANGLE
  changed at 08:57:04 and WebRTC at 09:01:41, the other six did not.
- 04: `DEPS, 4,996 LINES`, `LINE 347`, `'pdfium_revision': '5a24338b9bbe8c466b1f705a9dd5a67432b3a447',`
  Notes: `Chromium is the open code Chrome is built from.` `Some projects are copied into its own code
  instead, with no line here.`
- 05: `CHROME'S FILE, WRITTEN 2 DEC 2026, 09:11 UTC`, `PDFIUM ITSELF, 2 DEC 2026, 21:31 UTC`, `12 HOURS OLDER`.
  `BEFORE: ONE DOT AT A TIME, 64 STEPS`, `NOW: WHERE ALL IS WHITE, EIGHT AT ONCE, 29 STEPS`, `A scanned letter
  is mostly white paper. (A made-up row of dots, read by PDFium's rule.)` `1.52 s` and `0.73 s`, `ONE BIG SCAN,
  TIMED BY THE CHANGE'S AUTHOR. OTHER SCANS GAIN LESS.`
- 06: the line above with a minus, `'pdfium_revision': '98cc8bd132c4fc7d2e8d2ffce7b231d7a0276474',` with a
  plus, `09:14, 3 DEC 2026 (UTC)`, `THE ROBOT'S NAME: chromium-autoroll`. A ruler of that day with 171 marks, each
  at the minute it landed in the file; PDFium's at 09:48.
- 08: `82,000 FILES, A MARK EACH`, `Chromium's Linux builder, 11 Dec 2026, tests included`. The card of code is the
  toy browser's own file, and the piece shows the first 21 bytes the compiler made of it. Plots by folder, the
  largest first: chrome 14,321; components 11,609; blink 11,490; content 3,039; perfetto 2,875;
  ui 2,818; v8 2,367; services 2,308; dawn 1,841; base 1,745; swiftshader 1,553; PDFium 1,508.
  `"seven to eight hours"`, `A CHROMIUM ENGINEER, ON THEIR LAPTOP, 2023`.
- 09: the label: `THE COMMAND clang++ -std=c++20 -O2 -I. -DCOMPILER_REVISION="one" -c pages/pages_1.cc`, `THE
  COMPILER Apple clang 17.0.0`, `EVERY FILE IT READS 3 of ours, 869 that came with the compiler`, `ITS NAME
  fea5f3f92973f2f2b5...`. `ONE FILE OF A TOY BROWSER, COMPILED ON THIS MAC`. The four machines are drawings.
- 10: `A TOY BROWSER, BUILT TWICE ON THIS MAC, AS TWO MACHINES WOULD`. `31 COMPILED HERE, 0 OFF THE SHELF` and
  `0 COMPILED HERE, 31 OFF THE SHELF`. `THE FILE`, `THE SAME FILE`.
- 11: `CHROME'S SHELF`, `ANOTHER COMPANY'S`. `goma: a helper, in a language of its own, until May 2024`.
  `reclient: a helper, in an open language, until October 2026`. `Siso: the build program itself, same open
  language, now`. `GetActionResult`, `THE REMOTE EXECUTION API, OPEN TO ALL`. The signs over `A LANGUAGE OF ITS
  OWN` are made up.
- 12: `106 COMPILED, ON LINUX`, `Mac 110, Windows 87, ChromeOS 100`. `The rest: 44,580 came off the shared shelf,
  the others were still good on the builder's own disk.` `THE MAP: 11 DEC 2026`, `THE 106: 3 DEC 2026`,
  `Chromium's public build logs`. `100 OF THEM PDFIUM'S`, `6 ELSEWHERE`.
- 13: `09:14 the line changes`, `09:23 built`, `09:48 in Chromium's main code`. `It reaches people with a later
  release.` `4 min 32 s, THE WHOLE BUILD, WITH OTHER MACHINES HELPING`. `then its tests, on several systems`. The line
  of time is to scale.
- 15: `clang-llvmorg-24-init-22876-g87a9299d-3` out, `clang-llvmorg-24-init-25692-g7a561a61-1` in. `73,418 OF
  82,000 COMPILED`. `58 hours of work, done in ten minutes by other machines, up to 640 files at a time.`
  `TRIED ON 11 DEC 2026, TAKEN OUT AGAIN THE SAME DAY`. `in the order they were finished, shown about 115 times
  faster`. Only the top of the entry is shown; the line before the change was checked in the file itself.
- 16: `CHROMIUM'S FILE AND CODE: OPEN TO ALL`. `by invitation`, `"We do not guarantee when you will be invited."`,
  `CHROMIUM'S BUILD INSTRUCTIONS`. `Anyone can run a shelf of their own.` (Any server that speaks the open
  language will do.) The map on the laptop is the builder's of 11 December: a first build at home has fewer
  files, as it has no tests.

## Careful with

- 82,000 was counted on 11 December, 106 on 3 December, on the same builder. Each number carries
  its date. Both builds include the tests, so a build at home has fewer files.
- 106 is for Linux. The voice says "the build", the screen says LINUX.
- Do not set 4.5 minutes beside the laptop's 8 hours as like for like: the builder sends work to other
  machines. The fair pair is 106 files against 73,418, the same builder, eight days apart.
- 44,686 files were looked up, not 82,000. The other 37,000 or so were still good on that machine from
  its last build, so it never had to ask.
- The new compiler found 8,582 files on the shelf. Those were made with the same new compiler, by other
  builds that were trying it. No old piece was used: the compiler's version is in every command.
- The same day, on another Linux builder, the change was built, taken out, and built again: 47,730
  steps on other machines with the new compiler, then 0, with 47,934 off the shelf.
- "Twice as fast" is the author's measurement of one large scan. The Chrome on this Mac is older than
  the change, so nothing on screen may pretend to show it running.
- Siso's summary line also counts grouping steps that do no work. Use counts of C and C++ files only.

## Left out

- How goma, reclient and Siso find the files a source file reads. It is the article's hardest part, and
  the film only needs "every file it reads".
- Submodules, hooks, conditions, the two other kinds of entry in the file, how the compiler is packed.
- Who approves a change and which tests it must pass: chromium-ci tells that.
- Other companies' build times. The article's figure for one of them is a press statement.

## In the articles: out of date, or wrong

- 451 entries is now 427 (16 Dec). They are entries, not projects: packages and compiler files count too.
- reclient was taken out of Chromium on 28 October 2026 (changes 8673238 and 8667768). The article's
  sections 11 and 12 still call it pinned.
- Robots now make 1,583 of 7,249 changes a week (7 to 14 December, counted from Chromium's public list
  of changes), not 940 of 4,513.
- The article says no hit rate was ever published for goma. True, but each of today's builds prints its
  own count in a public log. That is where 106 comes from.

## Words the narrator must say right

| Written | Said | Sent to the voice |
| --- | --- | --- |
| PDFium | P, D, EFF-ee-um, one word with the ending of Chromium | PD effium |
| goma | GOH-ma | goma |
| reclient | re-client | re-client |
| Siso | SHEE-so, like the herb shiso (its README says so) | sheeso |

## Before delivery, look again

Done on 16 December 2026, 05:32 UTC, before the render:

- `DEPS` still has `pdfium_revision`, now on line 350 and at `10c33f1b`, so the robots still write it. (The
  public page with the file's history now asks for a sign-in, so it was not opened.)
- Siso is still described as Chromium's build tool, and its README still gives the name as shiso.
- The compiler's entry is the one of before 11 December again, `22876-g87a9299d-3`. No newer one is in.
