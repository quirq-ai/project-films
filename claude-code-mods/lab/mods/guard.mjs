// one mod, two events: the command, and the message on its way out
import { register as look } from "./look.mjs";
export function register(on) {
  look(on);
  on("session.send", { text: /push/ }, async () => ({ isDelivered: false, reason: "Do not pass a push on. Ask the person." }));
}
