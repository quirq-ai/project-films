---
format: 1920x1080
duration: 101.452
message: "Quirq Wiki is an encyclopedia of quirq-ai's public code that a bot writes once a day: one article per source folder, every file described and linked back to its source."
arc: Hook → Promise → I (the wiki) → II (the bot) → Close (callback to the hook)
audience: developers and builders browsing the quirq-ai portfolio; they know what a repository, a source folder and a GitHub Actions workflow are
mode: automation
---

# Quirq Wiki · A field guide in plates

**Message.** Quirq Wiki (wiki.quirq.dev) is an encyclopedia of quirq-ai's public code. Once a
day a scheduled GitHub workflow tests its generator, asks GitHub for every repository of the
organization, keeps the public ones, clones each one commit deep, and writes one markdown page
per folder, every file described by fixed rules read from the file itself, not by a language
model. The snapshot commit rebuilds the site as static pages and a search index. On 10 Dec
2026 it held 57 repositories, 1,760 articles and 7,202 files (snapshot of 9 Dec 2026).

**The spine.** One surveyor frame throughout: the HUD (QUIRQ WIKI · FIELD GUIDE, the chapter
line), the ruler along the bottom with ticks for I, II and fin, and numbered figures (FIG. 1
to 8). Two running devices: the REPOSITORIES counter (the live 57; it counts up in the hook and
replays the real count of every bot snapshot, 12 to 57, in FIG. 4), and the badge SNAPSHOT ·
9 DEC 2026, which dates every number in the film and glows on "snapshot". The Main Page opens
the film tight on its three numbers and returns, framed the same way, under the close. Part I
(the wiki) is paper and real screens; part II (the bot) is night and engraved plates.

**Brand.** Paper theme: warm paper ground, ink lines, one accent (the link blue) for what
matters on each frame: the callouts, the counted line, the keyed parts of each plate. Night
for chapter II, dawn back to paper for the close. Display serif for the wordmark, italic serif
for the lines, JetBrains Mono (ligatures off) for labels and code. The wiki's own pages appear
only inside mounts, as captured; its globe mark is redrawn as line work from its own source
(`src/components/Wordmark.astro`, same circle, seams and glyphs). Credit: MADE BY QuirqAI with
the quirq mark.

**Bans.** No mocked or redrawn product UI. No decorative glow, no gradient text. No em or en
dashes in anything this film writes. The wiki's own pages use em dashes in a few places (the
featured repository's line on the Main Page, several rows of the directory, an article's See also);
every crop stops short of them, so no product dash is on screen. No private repository, no
email address, no token: the film shows only the Main Page, the directory, one article and
GitHub's signed-out history of that article; GitHub's header is cropped away, and the only
account on screen is github-actions[bot].

**Truthfulness.** Live: F01, F02's ghost, F04, F05, F06's article entry and the close's ghost
are wiki.quirq.dev, captured without signing in on 10 Dec 2026 between 07:38 and 08:08 UTC
(the same snapshot, 9 Dec 2026, read again at 08:26 UTC); F07's page is GitHub's public commit
list for `galileo/src.md`, the target of the article's "View history", captured signed out the
same morning. The counter's 57 is the live count, dated by the badge and on screen in F01 and
F04. Illustrative: F06's code card is `src/files.mjs` of quirq-ai/galileo at 10b5507 set in
type, line for line with its real line numbers (lines 1 to 5 and the six export lines; line 105
runs past the card's edge and fades); F04's list of 57 names is typeset from the live
directory, in its order; the globe in F02 and F13 is redrawn from the wiki's own source; FIG.
4 to 8 are drawings of how it works, every label from the code (FACTS.md). The chart in FIG. 4
plots the repository count read from the manifest of each of the 66 snapshot commits; its fast
replay on the HUD runs 3 Oct to 9 Dec in about two seconds.

**Seams.** Cuts are the engine's chroma spike; F01 to F02 is a cross dissolve (the Main Page
stays and sinks behind the name), F04 to F05 a whip, F05 to F06 a cross (the article reads on
into its file entry). Into chapter II the light drops to dusk (the card, F08); the bot's frames
run at night; dawn returns for the close (F13).

## Frame 1: Fifty-seven (0:00.0 to 0:08.6)

- scene: the live Main Page of wiki.quirq.dev, LIVE label with the date; the camera starts
  tight on the welcome box and its three numbers, then pulls back to the whole page
- duration: 8.63
- transition_in: open
- voiceover: "Fifty-seven repositories, seventeen hundred and sixty articles, every file traced back to its source."
- src: index.html#s01
- status: rendered

REPOSITORIES counts up to 57 on "Fifty-seven" with ticks; the 57, the 1,760 and the 7,202 are
underlined on their words; on "every" the camera pulls back to show the page and its sidebar.

## Frame 2: This is Quirq Wiki (0:08.6 to 0:17.8)

- scene: the Main Page sinks to a ghost; the globe draws itself; the name; the home page's
  own line; two tabs for the two chapters
- duration: 9.18
- transition_in: cross
- voiceover: "This is Quirq Wiki: a self-evolving knowledge base, written daily by a bot from quirq-ai's public code."
- src: index.html#s02
- status: rendered

The ring, the seams and the five glyphs of the globe draw on; "Quirq Wiki" draws its outline on
"Quirq" and fills; "The self evolving knowledge base for the Quirq ecosystem." rises on
"self-evolving"; the tab "An article for every source folder · I" on "knowledge", "A bot that
writes them daily · II" on "bot".

## Frame 3: Chapter I, The wiki (0:17.8 to 0:20.4)

- scene: chapter card: CHAPTER I, The wiki, directory · article · source · history
- duration: 2.60
- transition_in: chroma
- voiceover: none (the lift swells through it)
- src: index.html#s03
- status: rendered

## Frame 4: The directory (0:20.4 to 0:28.6)

- scene: FIG. 1, the live All repositories page (intro, stats bar, the table's head and first
  row); beside it the 57 names, A to Z, as the directory lists them
- duration: 8.21
- transition_in: chroma
- voiceover: "The directory lists all fifty-seven: language, articles, files, and a link to each one's source."
- src: index.html#s04
- status: rendered

"57 public repositories" is ringed on "fifty-seven" and the 57 names tick on from "all"; the
Language, Articles, Files and Source columns are boxed on their words; galileo, the next
frame's repository, is picked out at the end.

## Frame 5: One article (0:28.6 to 0:36.3)

- scene: FIG. 2, the live article for galileo's `src` folder; the camera reads down from its
  head to the Files at a glance table
- duration: 7.67
- transition_in: whip
- voiceover: "Each source folder gets one article. Here, galileo's: four files, a few lines each."
- src: index.html#s05
- status: rendered

The breadcrumbs (Main page › galileo › src) are boxed on "folder", the title underlined on
"article", "4 documented files" boxed on "four"; on "files" the camera reads down to the table,
whose four rows are bracketed and each short description underlined on "a few lines each".

## Frame 6: Read from the file (0:36.3 to 0:43.9)

- scene: FIG. 3, above: the article's entry for `files.mjs` (live); below: the file itself,
  quirq-ai/galileo `src/files.mjs` at 10b5507, set as a code card
- duration: 7.59
- transition_in: cross
- voiceover: "This text was read from the file itself: its opening comment, its exports, and a link back."
- src: index.html#s06
- status: rendered

The card rises and types on with keys on "read"; on "opening comment" the comment's paragraph
(lines 2 to 4) and the article's paragraph are boxed and joined; on "exports" the six export
lines and the six chips; on "link back" View source is ringed and points at the file's name.

## Frame 7: History (0:43.9 to 0:54.0)

- scene: FIG. 4, left: the page's history on GitHub (one "[wiki-bot] regenerate org wiki
  snapshot" by github-actions[bot] per day), scrolling back; right: the growth plate, the
  repository count of all 66 bot snapshots, 3 Oct to 9 Dec 2026
- duration: 10.13
- transition_in: chroma
- voiceover: "Its history is public: a bot snapshot almost every day since October, as twelve repositories grew to fifty-seven."
- src: index.html#s07
- status: rendered

The history line is underlined on "history", github-actions[bot] on "bot", the commit title on
"snapshot" (the badge glows), each day's date on "almost every day". The chart's frame engraves
while the page is read; on "twelve" the HUD rewinds to 12 and the first snapshot is marked; the
line is revealed left to right through its clip while the HUD replays every step; 57 is marked
on "fifty-seven".

## Frame 8: Chapter II, The bot (0:54.0 to 0:56.6)

- scene: chapter card at dusk: CHAPTER II, The bot, schedule · find · write · build
- duration: 2.60
- transition_in: dusk
- voiceover: none (the dusk swell)
- src: index.html#s08
- status: rendered

## Frame 9: The daily run (0:56.6 to 1:05.1)

- scene: FIG. 5, `.github/workflows/wiki-sync.yml`: what starts it (schedule, cron "0 6 * * *",
  "the daily safety net"; repository_dispatch quirq-wiki-sync; workflow_dispatch) and the job
  generate with its six steps
- duration: 8.44
- transition_in: chroma
- voiceover: "Once a day, a scheduled GitHub workflow tests the generator, then runs it across the organization."
- src: index.html#s09
- status: rendered

The schedule is outlined on "scheduled", with its record: 67 runs, 3 Oct to 9 Dec 2026, all
started by the schedule, 66 succeeded, median 48 s, queued late (median 12:47 UTC). Step 4 (Test
generator) rings on "tests", step 5 (Generate wiki markdown) on "runs", step 6 (Commit snapshot,
to main) after "organization".

## Frame 10: Finding the repositories (1:05.1 to 1:13.9)

- scene: FIG. 6, ask GitHub (GET /orgs/quirq-ai/repos, type=all, not the search API), keep the
  public ones (a funnel: private never listed, archived skipped, the wiki itself), clone each
- duration: 8.80
- transition_in: chroma
- voiceover: "It asks GitHub for every quirq-ai repository, keeps the public ones, and clones each, one commit deep."
- src: index.html#s10
- status: rendered

ALL arrives on "every"; the three drops and "57 KEPT, 2 OF THEM PUBLIC FORKS" on "keeps"; the
57 folders draw on "clones"; the newest commit and "--depth 1", with "history left behind", on
"one commit deep".

## Frame 11: One folder, one page (1:13.9 to 1:21.8)

- scene: FIG. 7, galileo's folders each becoming one page (24 names skipped, such as .git and
  node_modules); the page for src with its four entries and link lines; the fixed rules per
  kind of file with the snapshot's counts
- duration: 7.98
- transition_in: chroma
- voiceover: "Each folder becomes one page, every file described by fixed rules, not a language model."
- src: index.html#s11
- status: rendered

The page names arrive on "becomes", src.md's page is outlined on "page", its four entries on
"every file", the counts (code 6,487 to empty 48, 7,202 FILES) on "fixed rules", and the stamp
NO LANGUAGE MODEL ("a rewrite needs an API key; the daily run sets none") on "not", with a
seal.

## Frame 12: The site (1:21.8 to 1:29.5)

- scene: FIG. 8, the snapshot commit on main (33aaa76), the Vercel build (npm ci, npm run
  build = astro build && pagefind --site dist), dist served as files at wiki.quirq.dev
- duration: 7.65
- transition_in: chroma
- voiceover: "A snapshot commit rebuilds the site: static pages, a search index, and no database."
- src: index.html#s12
- status: rendered

The commit lands and its arrow reaches the build on "commit"; astro build is outlined with
"static HTML" on "static", pagefind with "search index" on "search"; NOT NEEDED (server
function, database, sign-in) is struck through and the database crossed on "no database";
last, how quickly: ecf8a46 committed 21:45:48 UTC, live at 21:46:37, 49 s later.

## Frame 13: Close (1:29.5 to 1:41.5)

- scene: dawn; the Main Page returns framed as in F01, then sinks to a ghost; the globe, the
  name, the site's own line, the address, the credit
- duration: 11.96
- transition_in: dawn
- voiceover: "Fifty-seven repositories, read again each day. Quirq Wiki: built from the source, open for everyone."
- src: index.html#s13
- status: rendered

The 57 is underlined again on "Fifty-seven"; on "read again each day" the page pulls back and
sinks; the globe draws and "Quirq Wiki" draws its outline on "Quirq" and fills; "Built from the
source. Open for everyone." (the sidebar's own line) lands on "built", the wiki.quirq.dev pill
on "open"; MADE BY QuirqAI settles after the last word; then stillness while the music
resolves.
