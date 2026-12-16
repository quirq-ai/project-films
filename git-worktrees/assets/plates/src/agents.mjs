// agents: the five of them, one in each column, login first. They stand behind the tables.
//
//   node assets/plates/src/agents.mjs

import { CX, JOBS } from "./stage-geo.mjs";
import { agent, writeStage } from "./stage.mjs";

writeStage("agents", "Five agents, one for each job", Object.fromEntries(JOBS.map((j, i) => [`g-${j}`, agent(CX[i])])));
