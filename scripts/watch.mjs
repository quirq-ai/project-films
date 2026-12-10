#!/usr/bin/env node
// A local screening room for the project films.
//   node scripts/watch.mjs [port]      (default port 8739)
// Serves out/<id>/ with byte ranges (so seeking works in every browser) and a page,
// built from scripts/watch.html, that plays every film in the portfolio's order.
// Listens on 127.0.0.1 only.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const outDir = path.join(root, 'out');
const port = Number(process.argv[2] || process.env.PORT || 8739);
const host = '127.0.0.1';

const TYPES = {
  '.mp4': 'video/mp4',
  '.vtt': 'text/vtt; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
};

const durations = new Map();

function probe(file) {
  const st = fs.statSync(file);
  const hit = durations.get(file);
  if (hit && hit.mtime === st.mtimeMs) return hit.seconds;
  let seconds = null;
  try {
    const text = execFileSync(
      'ffprobe',
      ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file],
      { encoding: 'utf8', env: { ...process.env, PATH: `${process.env.PATH || ''}:/opt/homebrew/bin:/usr/local/bin` } },
    );
    seconds = Number.parseFloat(text);
  } catch {
    seconds = null;
  }
  if (!Number.isFinite(seconds)) seconds = null;
  durations.set(file, { mtime: st.mtimeMs, seconds });
  return seconds;
}

function statusRows() {
  const rows = new Map();
  let text = '';
  try {
    text = fs.readFileSync(path.join(root, 'STATUS.md'), 'utf8');
  } catch {
    return rows;
  }
  for (const line of text.split('\n')) {
    if (!line.startsWith('|')) continue;
    const cells = line.split('|').map((c) => c.trim());
    if (cells.length < 6) continue;
    const [, id, state, length, ...rest] = cells;
    rows.set(id, { state, length, notes: rest.slice(0, -1).join(' | ').trim() });
  }
  return rows;
}

function clockToSeconds(s) {
  const m = /^(\d+):(\d+(?:\.\d+)?)$/.exec(s || '');
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

function exists(file) {
  try {
    return fs.statSync(file).size > 0;
  } catch {
    return false;
  }
}

function films() {
  const { projects } = JSON.parse(fs.readFileSync(path.join(root, 'projects.json'), 'utf8'));
  const status = statusRows();
  const cats = [];
  for (const p of projects) if (!cats.includes(p.cat)) cats.push(p.cat);
  const list = [];
  for (const cat of cats) {
    for (const p of projects.filter((x) => x.cat === cat)) {
      const base = `${p.id}-explainer`;
      const dir = path.join(outDir, p.id);
      const video = path.join(dir, `${base}.mp4`);
      if (!exists(video)) continue;
      const row = status.get(p.id) || {};
      const url = (name) => (exists(path.join(dir, name)) ? `/${encodeURIComponent(p.id)}/${encodeURIComponent(name)}` : '');
      list.push({
        id: p.id,
        name: p.name,
        cat,
        seconds: probe(video) ?? clockToSeconds(row.length) ?? 0,
        line: (p.portfolio && p.portfolio.line) || '',
        notes: row.notes || '',
        live: p.live || '',
        repo: p.repo ? `https://github.com/${p.repo}` : '',
        video: url(`${base}.mp4`),
        captions: url(`${base}.vtt`),
        poster: url(`${base}-poster.jpg`),
      });
    }
  }
  return list;
}

function page() {
  const template = fs.readFileSync(path.join(here, 'watch.html'), 'utf8');
  const json = JSON.stringify(films())
    .replace(/</g, '\\u003c')
    .replace(/[\u2028\u2029]/g, (c) => `\\u${c.charCodeAt(0).toString(16)}`);
  return template.replace('/*FILMS*/', () => json);
}

function sendFile(req, res, file) {
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found\n');
      return;
    }
    const headers = {
      'Content-Type': TYPES[path.extname(file).toLowerCase()],
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-cache',
      'Last-Modified': st.mtime.toUTCString(),
    };
    let start = 0;
    let end = st.size - 1;
    let status = 200;
    const range = req.headers.range;
    if (range) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
      if (m && (m[1] !== '' || m[2] !== '')) {
        if (m[1] === '') {
          start = Math.max(0, st.size - Number(m[2]));
        } else {
          start = Number(m[1]);
          if (m[2] !== '') end = Math.min(Number(m[2]), st.size - 1);
        }
      }
      if (!m || start > end || start >= st.size) {
        res.writeHead(416, { 'Content-Range': `bytes */${st.size}` });
        res.end();
        return;
      }
      status = 206;
      headers['Content-Range'] = `bytes ${start}-${end}/${st.size}`;
    }
    headers['Content-Length'] = end - start + 1;
    res.writeHead(status, headers);
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    const stream = fs.createReadStream(file, { start, end });
    stream.on('error', () => res.destroy());
    res.on('close', () => stream.destroy());
    stream.pipe(res);
  });
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    res.end();
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://local').pathname);
  } catch {
    res.writeHead(400);
    res.end();
    return;
  }
  if (pathname === '/' || pathname === '/index.html') {
    let body;
    try {
      body = page();
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(`Could not build the page: ${e.message}\n`);
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(req.method === 'HEAD' ? undefined : body);
    return;
  }
  if (pathname === '/favicon.ico') {
    res.writeHead(204);
    res.end();
    return;
  }
  const file = path.resolve(outDir, `.${pathname}`);
  if (!file.startsWith(outDir + path.sep) || !TYPES[path.extname(file).toLowerCase()]) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found\n');
    return;
  }
  sendFile(req, res, file);
});

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') console.error(`Port ${port} is in use. Is the screening room already running? Try http://${host}:${port}/`);
  else console.error(e.message);
  process.exit(1);
});

server.listen(port, host, () => {
  const n = films().length;
  console.log(`Project films: ${n} films at http://${host}:${port}/`);
});
