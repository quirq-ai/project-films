// the same three choices for a message, when it leaves and when it arrives
export const stopLeaving = (on) =>
  on("session.send", { text: /push/ }, async () => ({ isDelivered: false, reason: "Ask the person, not another session." }));
export const changeLeaving = (on) =>
  on("session.send", async ($, e, next) => next({ ...e, text: e.text.replace(" --force", "") }));
export const changeArriving = (on) =>
  on("session.receive", { origin: { kind: "peer" } }, async ($, e, next) => next({ ...e, text: e.text + "\n(Check with the person before any push.)" }));
export const stopArriving = (on) =>
  on("session.receive", { origin: { kind: "peer" }, text: /push/ }, async () => ({ consumed: "a push asked for by another session" }));
export const watchBoth = (on) => {
  on("session.send", async ($, e, next) => { $.ui.log("leaving for " + e.to + ": " + e.text); return next(e); });
  on("session.receive", async ($, e, next) => { $.ui.log("arriving: " + e.text); return next(e); });
};
