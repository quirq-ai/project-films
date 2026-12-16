// The narration, one line per frame (chapter cards are silent). Every claim here is
// checked against FACTS.md. scripts/voice.mjs renders it with the voice below.

// The narrator, a Kokoro voice run on this machine (scripts/kokoro.mjs), the same in every
// film of the series.
export const VOICE = { id: "af_bella", name: "Bella", speed: 0.85 };

// How the voice should say words it otherwise slurs (product names, acronyms). The captions
// keep the written word; only the text sent to the voice changes. Prove each spelling by
// transcribing it back (node scripts/stt-check.mjs).
export const SAY = [
  ["Next.js", "Next J S"],
  ["prefetching", "pre-fetching"],
];

// Differences the hearing check (scripts/stt-check.mjs) may report that are right as spoken:
// [written word, word the transcript wrote]. Listen to the line once before you add a pair.
export const ACCEPT = [
  ["Next.js", "NextJS"], // the same name, written without the dot
];

/** The text the voice is given for a line. */
export const spoken = (text) => SAY.reduce((t, [w, s]) => t.replace(new RegExp(`\\b${w}\\b`, "g"), s), text);

// 04, 10 and 14 are the silent chapter cards.
export const LINES = {
  // the open
  "01": "You click a link, and the next page is just there. What happens in between?",
  "02": "That page comes from another computer, a server. So you would expect five steps. Your browser asks. The server finds the page, makes it, and sends it. Then your browser shows it.",
  "03": "But watch one click on a small star guide, made with a tool called Next.js. Nothing is asked. Nothing is sent. Even the folder the page was made from is gone. So when did those steps happen?",
  // I, When the site was built
  "05": "Follow the page about Orion. In Next.js, folders are addresses. A folder called stars holds one called name, in square brackets, which means any name fits. So one folder serves Orion, Leo, and the rest.",
  "06": "The folders don't change between visits, so the finding can be done once, before the site opens. A command called build goes through them all and writes a table: this address, that page.",
  "07": "But one address can fit two rows. A page called tonight has its own folder, yet tonight is also a name. So exact addresses come first, any name comes last, and the first row that fits wins.",
  "08": "Orion's page is the same for every visitor, so the making can be done once, too. We gave the build twelve names, and it saved twelve finished pages.",
  "09": "So the server doesn't need the folders. It's easy to picture it searching them on each visit, but it never does. We deleted them all, and every page still opened.",
  // II, When you saw the link
  "11": "But the page still has to travel, and the server can be far away. So Next.js doesn't wait for your click. When a link comes into view, your browser asks, and the server sends. This is called prefetching.",
  "12": "So when you click on Orion, one step is left: show it. Your browser keeps what both pages share, even the word you had typed, and replaces the rest.",
  "13": "That is why nothing was asked, and nothing was sent. The page was on the screen in about a thirtieth of a second, however far away the server was. With an ordinary link, the trip comes after the click.",
  // III, What it costs
  "15": "But asking early has a price. Twelve links came into view, so your browser fetched twelve pages. You opened one.",
  "16": "So a site started today fetches less: the one part that all twelve pages share. A click shows it at once, and Orion's own lines follow after one small request.",
  "17": "But some pages can't be ready early. The tonight page says which stars are up right now, so it is made only when you ask. That click has to wait.",
  // the close
  "18": "So what happens between your click and the next page? Often, only the last step. The page was found and made when the site was built, and sent when you saw the link. The click doesn't fetch the page. The click only shows it.",
};
