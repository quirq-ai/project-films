// The two icons of the film's two ideas, drawn in frame 02 and again in frame 18 ("the same two
// steps"): a drawer that takes a sheet, and a tag that steps from one commit to the next. Both
// are 250 x 210; every shape has pathLength 100 for k.draw.

const s = `pathLength="100"`;
export const iconCss = (sc) => `
${sc} .ic { overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
${sc} .ic path, ${sc} .ic rect, ${sc} .ic circle { stroke-dasharray: 100 110; }
${sc} .ic .a { stroke: var(--link); stroke-width: 3.4; }
${sc} .ic .d { stroke: var(--ink2); stroke-width: 1.5; }
`;
export const STORE = `
    <path ${s} d="M44 92V28H150L176 54V92"/><path ${s} d="M150 28V54H176"/>
    <path ${s} class="d" d="M62 92V16H196V92"/>
    <rect ${s} x="14" y="92" width="222" height="104" rx="4"/>
    <rect ${s} class="d" x="84" y="112" width="82" height="30" rx="3"/>
    <circle ${s} cx="125" cy="168" r="9"/>
    <path ${s} class="d" d="M24 186H226M226 104V186"/>
    <path ${s} class="a" d="M110 2V70M96 54L110 70L124 54"/>
`;
/** id: the element that steps 144 units to the right. */
export const POINTER = (id) => `
    <circle ${s} cx="52" cy="152" r="34"/><circle ${s} class="d" cx="52" cy="152" r="24"/>
    <circle ${s} cx="196" cy="152" r="34"/><circle ${s} class="d" cx="196" cy="152" r="24"/>
    <path ${s} d="M158 152H94M106 144L94 152L106 160"/>
    <g id="${id}"><path ${s} class="a" d="M14 20H90V66H14ZM52 66V108M43 96L52 108L61 96"/></g>
`;
