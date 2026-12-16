// The traced run on one ruler: plate x for a time in ms since Enter (lab/out.txt, section 2).
export const X0 = 330, MS = 10.8;
export const xAt = (ms) => X0 + ms * MS;
export const LANE = { docker: 252, dockerd: 312, containerd: 372, helper: 432, runc: 492, shell: 562, none: 664, under: 764 };
