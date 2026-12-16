// The second tower (frame 16): an AI whose numbers anyone can open up. Thirty-four floors, for the
// thirty-four layers of the model David Louapre read.
export const T2 = { x0: 850, x1: 1090, wall: 12, top: 224, ground: 850, shaft: [962, 978], n: 34, mid: 970 };
/** The slab of floor n, 1 at the bottom, 34 at the top. */
export const y2 = (n) => 836 - 18 * (n - 1);
/** The floors "Spiders" led on. */
export const LIT2 = [22, 24];
