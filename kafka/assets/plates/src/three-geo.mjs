// Where the three lamps hang, for the plate and for the scenes that put them out.
import { THREE } from "./world.mjs";
export const LAMPS = THREE.map((m) => ({ x: m.ox + m.s * (m.W * 0.46 + 48), y: 344, w: 66 }));
