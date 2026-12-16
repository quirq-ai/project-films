import { Suspense } from "react";
import { connection } from "next/server";
import { SKY, height } from "../../../lib/stars.js";

async function Up() {
  await connection(); // wait for a visitor: what is up depends on the time
  const now = new Date(process.env.STARS_NOW ?? Date.now());
  const up = SKY.map((c) => ({ ...c, h: height(c.at, now) })).filter((c) => c.h > 0).sort((a, b) => b.h - a.h);
  return (
    <article>
      <h1 elementtiming="title">Tonight</h1>
      <p>Up at {now.toISOString().slice(11, 16)} in Greenwich, highest first.</p>
      <ol>{up.map((c) => <li key={c.slug}>{c.name}</li>)}</ol>
    </article>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<p elementtiming="wait">Opening the page</p>}>
      <Up />
    </Suspense>
  );
}
