import Link from "next/link";
import { SKY } from "../lib/stars.js";
import { Sky } from "../lib/sky.js";

// The list: one link for each constellation.
export default function List() {
  return (
    <ul>
      {SKY.map((c) => (
        <li key={c.slug}>
          <Link href={`/stars/${c.slug}`}>
            <Sky {...c} />
            {c.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
