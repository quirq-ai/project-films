---
format: 1920x1080
duration: 91.7
message: "qtube is where the series' films are watched, shared and embedded: a page, a player and plain links for every film, read from the series itself and shipped one image layer per film."
arc: Hook → Promise → I → II → Close (callback to the hook)
audience: anyone sent a link to one of the films, and developers who want to embed or script them
mode: collaborative
---

# QTUBE · A field guide in plates

**Message.** qtube is the place the series' films live: a home page to find them, a page
for each with its chapters and what plays next, a Share dialog with a link, the embed code and
the file, and a player any page can frame and steer. Underneath are plain addresses, a catalog
read from the series' own files, and an image that ships one layer per film.

**The spine.** One surveyor frame (corner ticks, HUD top left "QTUBE · FIELD GUIDE" with
the chapter, a counter top right, the ruler along the bottom with ~/qtube, I, II, fin). The
counter carries the numbers the narration and screens show (FILMS 41, SHOWN 41/4/11, UP NEXT
40, WAYS TO SHARE 3, REPLIES 1/2/3, OPTIONS 6, FILMS 41, CHAPTERS, FILM LAYERS 41, FILMS 41).
The number 41 threads the film: the hook, the grid, the catalog, the layers and the close.

**Brand.** THEME paper for the hook, chapter I and the close; night plates for chapter II.
Serif display numerals, italic serif notes, mono labels, one accent (the link blue). The
site's own look appears inside its captures, and its mark (the q tile, then an italic "tube")
is drawn on at the close. The name is qtube everywhere (renamed from quirq tube in the deploy
that brought the site to 41 films); the embed's message key `quirqtube` keeps its name.

**Bans.** No fake UI: every screen of the site is a live capture of 10 Dec 2026, taken without
signing in, after the site reported 41 films. No code, path or internal name of the site's
private source on screen; only what the site shows anyone (pages, embed code, JSON as served,
public addresses) and the code's own names and numbers on the plates. No decorative glow, no
gradient text, no em or en dashes in any copy the film adds. This film is never shown on the
site and never said to be there.

**Truthfulness.** Real: every screen of the site and every number (FACTS.md). Our own: the
local test page in frame 06 (served on 127.0.0.1 only, labelled LOCAL TEST PAGE on itself and
in the figure line; the embed in it is the live site's player with the site's own embed code).
Illustrative: the highlighted re-cut layer on plate 4 (an example, not a real re-cut), the
pointer marks over the recordings (they carry no cursor), the faint home page behind the name
in the close.

**Seams.** Cuts inside a chapter; chapter cards (I · Watch, II · Underneath) carry the music's
turns; dusk into the night plates, dawn back to paper for the close.

## Frame 1: Forty-one films (0:00 to 0:07.6)

- scene: the live home page (home-tall), the camera holding on the heading and its count, then
  gliding down the grid; beside it 41 counts up, FILMS, "about what quirq builds", a rule, the
  name qtube, "watch, share a link, or embed" and the day's line ("5 CATEGORIES · 66 MINUTES
  IN ALL")
- duration: 7.63
- transition_in: cut
- voiceover: "Forty-one films about what quirq builds, and one place to watch them. This is qtube."
- src: index.html#s01
- status: rendered

## Frame 2: Chapter I, Watch (0:07.6 to 0:10.2)

- scene: chapter card, gloss "find, follow, share, embed"
- duration: 2.6
- transition_in: light leak
- voiceover: none
- src: index.html#s02
- status: rendered

## Frame 3: Find (0:10.2 to 0:17.7)

- scene: a live recording of the home page (find.mp4): "planet" typed a letter at a time, the
  grid narrowing to the films that say it, then the search cleared and the Games and
  simulations chip picked; the side column echoes the query and names what each step found
- duration: 7.47
- transition_in: cut
- voiceover: "Type to search titles and summaries, or pick a category: the grid narrows without a reload."
- src: index.html#s03
- status: rendered

Notes: the recording runs from 0.4 s in, so the first letter lands just after "Type"; the
query is all in by "summaries" (four films), cleared just before "pick" and the chip clicked
between "pick" and "category" (eleven). The HUD's SHOWN follows: 41, 4, 11. A pointer ring marks
each click (the recording has no cursor).

## Frame 4: Follow (0:17.7 to 0:30.1)

- scene: the live watch page for Galaxy Sandbox (watch-tall): down to "In this film", boxed on
  "chapters"; then it dissolves into a live recording of the page's top (countdown.mp4) with Up
  next boxed on "next": Galaxy Sandbox's last moment, the overlay "Up next · Solar System ·
  Starts in 5" counting down, and Solar System loading in the same player; the side column
  counts the seconds with it
- duration: 12.43
- transition_in: cut
- voiceover: "Every film lists its chapters and what comes next. When it ends, the next one starts five seconds later."
- src: index.html#s04
- status: rendered

Notes: the film ends (the overlay appears) a quarter second before "When". The page turns into
Solar System's 5.7 s later (the five seconds and the load); for about a second Galaxy Sandbox's
poster is still in the player under the new name, then Solar System's poster and its film. The
hold after the line (3.8 s) lets the new film play for about a second before the cut.

## Frame 5: Share (0:30.1 to 0:36.4)

- scene: the live Share dialog on Galaxy Sandbox's page (share), opened at 1:02 with "Start at 1:02"
  ticked; the link, the start box, the embed code and the file boxed on their words; the side
  column repeats the three values the dialog shows
- duration: 6.26
- transition_in: cut
- voiceover: "Share gives the link, from this moment if you like, the embed code, and the file."
- src: index.html#s05
- status: rendered

## Frame 6: Any page (0:36.4 to 0:43.4)

- scene: our own local test page (embed-test.mp4, 127.0.0.1, labelled LOCAL TEST PAGE on itself
  and in the figure line): a click pastes the embed code as Share gives it, the live player
  loads in it, then Play, Seek to 0:42 and Pause are sent by postMessage and the player's
  replies are listed: 'ready', 'play', 'pause'
- duration: 7.04
- transition_in: cut
- voiceover: "Paste the code into any page: the film plays there, the page can steer it, and it answers."
- src: index.html#s06
- status: rendered

## Frame 7: Chapter II, Underneath (0:43.4 to 0:46.0)

- scene: chapter card at dusk, gloss "player, addresses, catalog, layers"
- duration: 2.6
- transition_in: dusk
- voiceover: none
- src: index.html#s07
- status: rendered

## Frame 8: The player (0:46.0 to 0:56.6)

- scene: plate 1 (player): the embed address with its six options, each named; any page and the
  player, the orders the page sends and the replies the player posts; captions off by default
  because every film already shows each spoken line
- duration: 10.59
- transition_in: cut
- voiceover: "Options ride on the player's address, the page can send it orders, and captions start off: every film already shows its lines."
- src: index.html#s08
- status: rendered

## Frame 9: The addresses (0:56.6 to 1:07.9)

- scene: plate 2 (routes): /watch/<id> with its preview card, /embed/<id>, /media/<id>.mp4
  .vtt .jpg answered by byte range (206 Partial Content), /api/films.json, /oembed
- duration: 11.30
- transition_in: cut
- voiceover: "Underneath, plain addresses: a page with a preview card, the player, files that seek by byte range, a JSON catalog, and oEmbed."
- src: index.html#s09
- status: rendered

## Frame 10: The catalog (1:07.9 to 1:16.0)

- scene: plate 3 (catalog): the series (each project's entry, its brief, its film's frames and
  chapter cards, the finished film) read into one catalog of 41 films, and what it feeds; the
  HUD counts the chapter entries (511: 430 frames and 81 chapter cards across the 41 films)
- duration: 8.11
- transition_in: cut
- voiceover: "The catalog is read from the series itself: each project's entry, its brief, its chapters."
- src: index.html#s10
- status: rendered

## Frame 11: One layer per film (1:16.0 to 1:22.8)

- scene: plate 4 (layers): node 22 on Alpine at the base, 41 film layers in alphabetical order,
  the server and catalog on top; one re-cut layer lifts out and only it goes up again with the
  small parts on top
- duration: 6.80
- transition_in: cut
- voiceover: "And each film is its own image layer, so a re-cut film re-uploads only itself."
- src: index.html#s11
- status: rendered

## Frame 12: Close (1:22.8 to 1:31.7)

- scene: dawn over a ghost of the home page; 41 FILMS and "a page, a player, a link" on their
  words, then the site's own mark (the q tile, then "tube") drawn and filled on "qtube", the
  site's heading "Films about what quirq builds.", the address tube.quirq.dev, and MADE BY
  QuirqAI with the q mark, held while the music resolves
- duration: 8.88
- transition_in: dawn
- voiceover: "Forty-one films, each with a page, a player and a link. qtube."
- src: index.html#s12
- status: rendered
