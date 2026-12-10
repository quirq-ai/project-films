---
format: 1920x1080
duration: 67.8
message: "quirq.dev puts every public quirq repository on one desktop: the list comes live from GitHub, the ones with a website become icons that open in windows, and every push to main goes live through Vercel."
arc: Hook → Promise → I The desktop → Close (callback to the hook)
audience: people meeting quirq for the first time, and contributors to quirq-ai/website
mode: automation
---

# QUIRQ.DEV · A field guide in plates

**Message.** quirq.dev is the quirq home base: a desktop that lists every public repository
in the quirq-ai organization, live from GitHub. Repositories with a website become icons;
an icon opens its site, or its repository, in a window keyed by its address; and every push
to main is built, tested and put live by Vercel's GitHub app.

**The spine.** Paper plates and live screens in one surveyor frame. The HUD counter shows
what is on view: ICONS 17 (the hook), REPOS 58, ICONS 17 again as the plate makes them,
WINDOWS 0 to 1 to 2 across the two recordings, DEPLOYS 25, and ICONS 17 at the close. The
ruler runs www.quirq.dev, I, fin.

**Brand.** Series paper theme. The site's own light glass desktop lives only inside the
mounts. Callouts in the link blue. The close carries the quirq q mark and MADE BY QuirqAI.

**Bans.** No mocked or redrawn UI, no invented numbers, no sign-in, no private data, no
dashes in anything written for the film.

**Truthfulness.** Every screen is www.quirq.dev captured live on 10 Dec 2026 without
signing in: the desktop (desk), the Home window (home), two recordings (a click on Docs,
then on the website icon) and the stills taken right after each recording, which sit under
the clips for their last moments. The three plates carry only real code, paths, counts and
timestamps from the clone at d2f2306 and GitHub's records (FACTS.md). Nothing is
illustrative except the plates' drawing itself (window outlines, hatching for page content).
Product text inside the captures is shown as served: it includes arrow glyphs (Run your own,
Open in new tab, View code), hyphenated names and double hyphen CLI flags in the docs page;
no em or en dash is visible in any captured frame used.

**Seams.** Chromatic cuts; 01 to 02 is a cross dissolve; the paper chapter card enters on a
light leak.

## Frame 1: Seventeen icons (0:00.0 to 0:07.3)

- scene: the live desktop whole in a mount (still `desk`); a ring draws round each of the
  seventeen icons, left column then right, while the HUD counts ICONS 0 to 17; on
  "repository" two leaders name quirq-ai/book and quirq-ai/website, and on "website" their
  sites arrive (book.quirq.dev; quirq.dev, this site)
- duration: 7.26
- transition_in: cut
- voiceover: "Seventeen icons on a quiet desktop, each a quirq repository with a website."
- src: index.html#s01
- status: built

Fig line "WWW.QUIRQ.DEV · LIVE, 10 DEC 2026". The hook lands in the first second: the
rings start on "Seventeen".

## Frame 2: This is quirq.dev (0:07.3 to 0:15.3)

- scene: the name draws its outline on "quirq.dev" and fills; README.md line 9 rises under
  it on "home"; right, the live Home window (still `home`); on "fifty-eight" a ring lands
  on its counts (17 Live, 58 Apps, 58 Repos), the pill "github.com/quirq-ai · 58 public
  repositories" rises, and the HUD turns to REPOS and counts to 58
- duration: 8.04
- transition_in: cross
- voiceover: "This is quirq.dev, the quirq home base: all fifty-eight public repositories, in one place."
- src: index.html#s02
- status: built

## Frame 3: Chapter I, The desktop (0:15.3 to 0:17.9)

- scene: card "The desktop", gloss "list · icon · window · deploy"
- duration: 2.6
- transition_in: light leak
- status: built

## Frame 4: From a list to icons (0:17.9 to 0:27.5)

- scene: the catalog plate. The live list (GET /orgs/quirq-ai/repos, read in the visitor's
  browser, again every five minutes, 58 repos on 10 Dec) draws on "live"; the committed
  snapshot (34 repos, 13 Oct) and buildQuirqApps sit in the base; Docs' mapping entry fills
  line by line: "icon" and the tile's glyph on "glyph", "color" and its tint on "colour",
  "launchUrl", the isDesktopApp filter and "the other 41" on "website"; the seventeen icon
  squares, the accent arrow and "17" on "icons", where the HUD turns back to ICONS
- duration: 9.57
- transition_in: chroma
- voiceover: "The list comes live from GitHub. Each repository gets a glyph and a colour; those with a website become icons."
- src: index.html#s04
- status: built

## Frame 5: Click (0:27.5 to 0:32.9)

- scene: the recording `open-docs.mp4` from 1.1 s in the mount of 01 (still `win-docs`
  under it): the click on Docs lands on "Docs", the window opens and docs.quirq.dev loads in
  it; a ring on the icon with "/launch/docs, its own address"; on "window" the window's
  outline and "docs.quirq.dev, framed in a window"; on "dock" a ring on Open windows and
  its badge, "the dock counts 1"; the HUD counts WINDOWS 0 to 1 at the click
- duration: 5.47
- transition_in: chroma
- voiceover: "Click Docs, and its site opens in a window. The dock counts it."
- src: index.html#s05
- status: built

## Frame 6: One address, one window (0:32.9 to 0:42.6)

- scene: the windows plate. "/launch/docs" draws on "address", its underline (the accent)
  on "window", with windowKey = element.props.location.pathname; the NO branch and a new window on top
  (zIndex: windows.length + 1) on "new"; the YES branch and an open window brought forward
  (bringToFront) on "come forward"; the "Oops, it's incompatible" card with Open in new tab
  on "refused", beside the trusted origins and /api/frame-check
- duration: 9.65
- transition_in: chroma
- voiceover: "Each address is one window: new ones open on top, open ones come forward, and refused frames offer a new tab."
- src: index.html#s06
- status: built

## Frame 7: Side by side (0:42.6 to 0:50.2)

- scene: the recording `open-second.mp4` from 1.0 s (still `win-two-web` under its last
  1.7 s): Docs is open; the click on the website icon lands on "another" and its repository
  window opens beside Docs; the ring on the icon fades as the window covers it and the label
  names "quirq-ai/website, its repository window"; numbered badges on "two" and outlines on
  "share"; on "dock", "Home", "Projects" and "search" rings land on those dock buttons,
  named at the left; the HUD counts WINDOWS 1 to 2
- duration: 7.63
- transition_in: chroma
- voiceover: "Open another, and the two share the row. The dock keeps Home, Projects and search a click away."
- src: index.html#s07
- status: built

## Frame 8: From a push to live (0:50.2 to 0:59.4)

- scene: the deploy plate. main as a line of commits (48a073c, 5 Oct, to d2f2306, 14 Oct);
  the push splits into two lanes on "push"; GitHub Actions' qq website-postsubmit steps
  fill on "built" (drift check, pnpm install, pnpm build with its prebuild checks) and on
  "tested" (pnpm test, result sink, 25 runs for 24 pushes, all passed; it deploys nothing);
  vercel.json's three build settings and the Production deployment by vercel[bot] on
  "Vercel's"; the accent arrow and www.quirq.dev on "live"; on "twenty-five" the 25
  production deploys tick onto a 5 to 15 Oct axis at their real times while the HUD counts
  DEPLOYS 0 to 25
- duration: 9.14
- transition_in: chroma
- voiceover: "Every push to main is built and tested, and Vercel's GitHub app puts it live: twenty-five deploys so far."
- src: index.html#s08
- status: built

## Frame 9: Close (0:59.4 to 1:07.8)

- scene: the desktop's two icon columns return as a ghost; "quirq.dev" draws its outline
  from the first moment and fills on "quirq.dev"; the site's own line "Everything quirq builds. One little space."
  (README.md:7, the Home window's greeting) on "everything"; the live address pill
  www.quirq.dev on "space"; after the line, MADE BY QuirqAI with the q mark, then
  "DESKTOP INTERFACE ADAPTED FROM POSTHOG.COM" (README.md:30, LICENSING.md); the HUD
  counts ICONS 0 to 17, the callback to the open; the frame holds about 3 s while the music
  resolves
- duration: 8.40
- transition_in: chroma
- voiceover: "quirq.dev: everything quirq builds, in one little space."
- src: index.html#s09
- status: built
