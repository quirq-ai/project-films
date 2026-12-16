import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SKY, find } from "../../../lib/stars.js";
import { Sky } from "../../../lib/sky.js";

// The names to make ahead of time, one page each.
export function generateStaticParams() {
  return SKY.map((c) => ({ name: c.slug }));
}

async function Star({ params }) {
  const c = find((await params).name);
  if (!c) notFound();
  return (
    <article>
      <h1 elementtiming="title">{c.name}</h1>
      <p>{c.means}. Brightest star: {c.brightest}.</p>
      <Sky {...c} />
    </article>
  );
}

export default function Page({ params }) {
  return (
    <Suspense fallback={<p elementtiming="wait">Opening the page</p>}>
      <Star params={params} />
    </Suspense>
  );
}
