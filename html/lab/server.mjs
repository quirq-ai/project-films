// A server on a free port of its own, for one run. Pages are sent as exact bytes, with exactly the type given.
import http from "node:http";
export async function serve(route) {
  const waits = new Map(), log = [];
  const srv = http.createServer(async (q, r) => {
    const chunks = []; for await (const c of q) chunks.push(c);
    const body = Buffer.concat(chunks);
    if (q.url.startsWith("/answer/")) { r.writeHead(204); r.end(); waits.get(q.url.slice(8))?.(JSON.parse(body)); return; }
    log.push(`${q.method} ${q.url}`);
    const a = route(q.url);
    if (!a) { r.writeHead(404, { "content-type": "text/plain" }); return r.end("no such page"); }
    r.writeHead(200, { "content-type": a[0], "cache-control": "no-store" }); r.end(a[1]);
  });
  await new Promise((ok) => srv.listen(0, "127.0.0.1", ok));
  return { base: `http://127.0.0.1:${srv.address().port}`, log, answer: (key) => new Promise((ok) => waits.set(key, ok)), stop: () => { srv.closeAllConnections(); srv.close(); } };
}
