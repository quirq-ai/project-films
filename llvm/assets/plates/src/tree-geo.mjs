// The tree clang builds for sum.c: the 29 parts of lab/out.txt, step 3, in its order and with its
// own names for them. `tok` is the word of the file the part stands for (its place among the 41 of
// step 2, from 0); the six without one are reads the compiler adds itself (ImplicitCastExpr).
// col and level place it: shared by the tree plate, the chain plate and frames 05 and 06.

const N = (id, parent, kind, tok, level, col) => ({ id, parent, kind, tok, level, col });
export const NODES = [
  N("fn", null, "FunctionDecl", 1, 0),
  N("a", "fn", "ParmVarDecl", 5, 1, 0),
  N("n", "fn", "ParmVarDecl", 8, 1, 1),
  N("body", "fn", "CompoundStmt", 10, 1),
  N("ds", "body", "DeclStmt", 11, 2, 2),
  N("vs", "ds", "VarDecl", 12, 3, 2),
  N("s0", "vs", "IntegerLiteral", 14, 4, 2),
  N("for", "body", "ForStmt", 16, 2),
  N("di", "for", "DeclStmt", 18, 3, 3),
  N("vi", "di", "VarDecl", 19, 4, 3),
  N("i0", "vi", "IntegerLiteral", 21, 5, 3),
  N("lt", "for", "BinaryOperator", 24, 3),
  N("r1", "lt", "ImplicitCastExpr", null, 4, 4),
  N("li", "r1", "DeclRefExpr", 23, 5, 4),
  N("r2", "lt", "ImplicitCastExpr", null, 4, 5),
  N("ln", "r2", "DeclRefExpr", 25, 5, 5),
  N("inc", "for", "UnaryOperator", 28, 3, 6),
  N("ii", "inc", "DeclRefExpr", 27, 4, 6),
  N("add", "for", "CompoundAssignOperator", 31, 3),
  N("as", "add", "DeclRefExpr", 30, 4, 7),
  N("r3", "add", "ImplicitCastExpr", null, 4),
  N("idx", "r3", "ArraySubscriptExpr", 33, 5),
  N("r4", "idx", "ImplicitCastExpr", null, 6, 8),
  N("aa", "r4", "DeclRefExpr", 32, 7, 8),
  N("r5", "idx", "ImplicitCastExpr", null, 6, 9),
  N("ai", "r5", "DeclRefExpr", 34, 7, 9),
  N("ret", "body", "ReturnStmt", 37, 2, 10.3),
  N("r6", "ret", "ImplicitCastExpr", null, 3, 10.3),
  N("rs", "r6", "DeclRefExpr", 38, 4, 10.3),
];
if (NODES.length !== 29) throw new Error(`the tree has ${NODES.length} parts, the lab says 29`);
const by = Object.fromEntries(NODES.map((n) => [n.id, n]));
const kids = (id) => NODES.filter((n) => n.parent === id);
const place = (n) => (n.col ??= (([c]) => (c.length ? c.reduce((a, b) => a + b, 0) / c.length : 0))([kids(n.id).map(place)]));
NODES.forEach(place);

export const TREE = { x: 96, dx: 141, y: 196, dy: 84 }; // plate units
export const pos = (n, g = TREE) => [g.x + n.col * g.dx, g.y + n.level * g.dy];
export const node = (id) => by[id];
/** The adding: the += and everything under it. */
export const ADDING = new Set(["add", "as", "r3", "idx", "r4", "aa", "r5", "ai"]);
/** The text of a part: its word, with the sign that closes it where there is one. */
export const text = (n, words) => (n.tok === null ? "" : { "{": "{ }", "[": "[ ]" }[words[n.tok]] ?? words[n.tok]);
