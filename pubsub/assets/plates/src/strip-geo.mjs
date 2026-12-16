// The log as a strip of paper: one cell for each message, numbered. The items are the lab's
// (lab/redis.sh): sale 5,000 is the kettle.
const ITEMS = ["mug", "lamp", "teapot", "blanket", "candle", "plate", "broom", "basket", "clock", "jar"];
export const item = (n) => (n === 5000 ? "kettle" : ITEMS[n % 10]);
export const num = (n) => n.toLocaleString("en-US");
// frame 14: the strip on its table, the place where the pen writes, and the cells it writes
export const L = { y: 618, h: 172, cell: 192, pen: 1262, first: 4989, last: 5003, n0: 4994, table: 806, floor: 866 };
