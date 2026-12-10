---
format: 1920x1080
duration: 97.852
message: "Liftoff keeps each Launchpad app's push password encrypted on your computer and runs login, build and push for you, then asks the registry whether it really holds the image you pushed."
arc: Hook → Promise → I (one click) → II (under the hood) → Close (callback to the hook)
audience: builders who deploy docker apps to XO Launchpad; they know docker login, build and push, and what a registry is
mode: automation
---

# Liftoff · A field guide in plates

**Message.** Every Launchpad app comes with three docker commands and a push password of its
own. Liftoff takes the commands once, keeps the password encrypted on your computer, and
from then on deploys in one click or one command: login, build, push, and a check that the
registry really holds what was pushed. Every deploy is kept. Under the hood: the password is
sealed with AES-256-GCM and a key file (DPAPI on Windows), reaches docker only over stdin
inside throwaway config folders, and only the pushed digest counts as verified.

**The spine.** One surveyor frame throughout: the HUD (LIFTOFF · FIELD GUIDE, the chapter
line), the ruler along the bottom with ticks for I, II and fin, and numbered figures (FIG. 1
to 7). Two running devices: the DEPLOYS KEPT counter (My App's deploys in the local run: 0
while it is added, 6, then 7 when Deploy is pressed, then 8 when the terminal deploy starts)
and the hook card of three commands, which sinks behind the name in F02 and comes back
stamped PASTED ONCE in the close. Part I is paper and real screens; part II is night and
engraved plates.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for what
matters on each frame: the password's path, the callouts, the registry check, the VERIFIED
seal. Night for chapter II, dawn back to paper for the close. Display serif for the wordmark,
italic serif for callouts, JetBrains Mono for labels and terminals (ligatures off, so `==>`
prints as typed). Liftoff's own UI appears only inside mounts, as captured. Credit: MADE BY
QuirqAI with the quirq mark.

**Bans.** No mocked or redrawn product UI. No decorative glow, no gradient text. No em or en
dashes in anything this film writes; the product's own en dash (empty cells of the History
table) is never on screen, because the History table is shown only after #7 finished. No
real registry, no real password, no requester data: every account, password and app is made
up, and no password appears on any screen (the slip in F01 and the plate in F09 show dots).
No claim about registry.xo.builders beyond the README's example commands.

**Truthfulness.** Local run: F04 to F07 are the real code at 4f2c068 on this Mac, with a
scratch HOME, the repo's own stand-in docker and stub registries on loopback, and three
made-up apps; labelled LOCAL RUN on screen, with STAND-IN DOCKER (F05, F07), MADE-UP HISTORY
(F06) and README EXAMPLE (F04, whose dialog holds the README's commands, never saved). The
history is made up: deploy #3 was made to fail its check by having the stand-in registry
serve another image. The terminal card in F07 is real output, abridged with "…". The plates
(F09 to F11) are drawings of the code; their bytes and digests are the local run's. The hook
card (F01) is the README's example, labelled README; the slip's dots stand for a password and
spell nothing. The Source card in F05 shows the scratch folder's path (no name or secret in
it).

**Seams.** Cuts are the engine's chroma spike; F01 to F02 is a cross dissolve (the card stays
and sinks behind the name). Into chapter II the light drops to dusk (F08), the under-the-hood
frames run at night, and dawn returns for the close (F12). The bed closes in (low-pass, 2 dB
down) through the vault, F09.

## Frame 1: Three commands (0:00.0 to 0:06.8)

- scene: an engraved terminal card types the README's three docker commands; README kicker
- duration: 6.76
- transition_in: open
- voiceover: "Every Launchpad app comes with three docker commands, and a push password of its own."
- src: index.html#s01
- status: rendered

The commands type within the first 3 s (keys). On "push" the PUSH PASSWORD slip stamps under
the card, its dots on "password"; on "own" two more cards slide out behind (every app its own
account). Must not show a real password or a real app.

## Frame 2: Liftoff (0:06.8 to 0:17.1)

- scene: the card sinks to a ghost and fades; the name "Liftoff" draws and fills; the README's
  first line; the promise as pills
- duration: 10.32
- transition_in: cross
- voiceover: "Liftoff keeps those passwords encrypted on your computer, and runs login, build and push for you, then checks the registry."
- src: index.html#s02
- status: rendered

"Liftoff" draws on "Liftoff"; the dek follows; "Passwords kept encrypted on your computer" on
"encrypted"; 1 Login, 2 Build, 3 Push on their words; 4 Check the registry, in the accent,
on "checks".

## Frame 3: Chapter I, One click (0:17.1 to 0:19.7)

- scene: chapter card, paste · deploy · keep
- duration: 2.60
- transition_in: chroma
- voiceover: none
- src: index.html#s03
- status: rendered

## Frame 4: Paste (0:19.7 to 0:29.4)

- scene: FIG. 1, the real Add an app dialog with the README's three commands pasted
- duration: 9.71
- transition_in: chroma
- voiceover: "Paste the three commands. Liftoff reads the registry, the push account and the image, and asks for the password once."
- src: index.html#s04
- status: rendered

Callouts on their words: the pasted commands on "Paste", the registry part of the image on
"registry", the push username on "push account", the repository and tag on "image", the
empty password field and its hint on "password". Nothing typed into the password field.

## Frame 5: Deploy (0:29.4 to 0:37.1)

- scene: FIG. 2, My App's page: after #6, then #7 with the build running, then #7 verified
- duration: 7.70
- transition_in: chroma
- voiceover: "Press Deploy, and every step runs in order: checks, login, build, push, and verify."
- src: index.html#s05
- status: rendered

The Deploy button ringed on "Deploy" ("one click"), the page crossfades to deploy #7; each
stage underlined on its word; the Verified badge ringed after "verify". DEPLOYS KEPT 6, then 7.

## Frame 6: History (0:37.1 to 0:45.4)

- scene: FIG. 3, the History table (7 deploys) in a mount; caption block 7 DEPLOYS KEPT
- duration: 8.31
- transition_in: chroma
- voiceover: "Every deploy is kept on your computer, with its commit and its image, even the one the registry check caught."
- src: index.html#s06
- status: rendered

SOURCE column on "commit", IMAGE column on "image", the "Failed at verify" row on "caught".

## Frame 7: From a terminal (0:45.4 to 0:53.8)

- scene: FIG. 4, a terminal card with the real output of deploy #8
- duration: 8.44
- transition_in: chroma
- voiceover: "Or deploy from a terminal. A script, or an AI agent, can run it without ever seeing the password."
- src: index.html#s07
- status: rendered

The command types on "deploy"; the output arrives over three seconds; DEPLOYS KEPT ticks to
8 as it starts; `echo $?` and 0 with the pill "exit code 0 only when it worked"; on
"password" the two lines that show where it came from are underlined (read from the vault,
--password-stdin).

## Frame 8: Chapter II, Under the hood (0:53.8 to 0:56.4)

- scene: chapter card at dusk, sealed · piped · verified
- duration: 2.60
- transition_in: dusk
- voiceover: none
- src: index.html#s08
- status: rendered

## Frame 9: The vault (0:56.4 to 1:06.0)

- scene: FIG. 5, the vault plate
- duration: 9.57
- transition_in: chroma
- voiceover: "At rest, each password is sealed with AES. The key sits in a file beside it; on Windows, your account guards it."
- src: index.html#s09
- status: rendered

The frame engraves; the PUSH PASSWORD tag's dots and their arrow into the seal on
"password"; the AES-256 GCM ring, its arrow and the blob's outline in the accent on
"sealed"; IV, TAG and CIPHERTEXT with the local run's bytes, then IV: 12 RANDOM BYTES and the
vault.json lines, on "AES"; vault.key (MODE 0600 · MADE ONCE) on "key"; the ~/.liftoff folder,
"anyone who can read both files can read the password" and OBSCURED, NOT OS-PROTECTED on
"beside"; ON WINDOWS DPAPI, NO KEY FILE on "Windows"; TIED TO YOUR WINDOWS ACCOUNT on
"account".

## Frame 10: Four steps (1:06.0 to 1:16.0)

- scene: FIG. 6, the steps plate
- duration: 10.03
- transition_in: chroma
- voiceover: "When it deploys, the password is piped into docker, inside a throwaway folder that is deleted right after."
- src: index.html#s10
- status: rendered

Checks and the four stations with their commands and stop conditions engrave; STDIN from the
vault into LOGIN on "piped" (accent), "over stdin, never on a command line" on "docker"; the
two throwaway config folders on "throwaway"; the push's own config.json route on "folder";
the strikes and DELETED on "deleted"; your own docker login never changed on "right", and the
scrubbed output as the line ends. Held 1.2 s for reading.

## Frame 11: The proof (1:16.0 to 1:26.8)

- scene: FIG. 7, the proof plate
- duration: 10.72
- transition_in: chroma
- voiceover: "Then it asks the registry what the tag points to now. Only the digest it pushed counts as verified."
- src: index.html#s11
- status: rendered

The HEAD request on "asks"; the latest tag on "tag"; the answer with the digest on "now"; the
pushed digest underlined on "pushed"; the two joined on "counts"; the VERIFIED seal (accent)
on "verified"; then the three other answers and what each makes of the deploy. Held 2.2 s.

## Frame 12: Close (1:26.8 to 1:37.9)

- scene: dawn; the opening card returns and PASTED ONCE stamps on it; the name, the tagline,
  the address, the credit
- duration: 11.10
- transition_in: dawn
- voiceover: "Three commands, pasted once. Liftoff: one click to deploy, and proof that it landed."
- src: index.html#s12
- status: rendered

The stamp lands on "pasted"; the card fades as "Liftoff" draws and fills; the tagline arrives
word by word as it is spoken; github.com/quirq-ai/liftoff after the last word; MADE BY
QuirqAI settles under it; then stillness while the music resolves.
