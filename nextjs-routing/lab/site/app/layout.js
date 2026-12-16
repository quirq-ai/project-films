import Link from "next/link";
import "./site.css";

export const metadata = { title: "Star Guide" };

// The frame around every page: the name, one link, and a search box.
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <Link href="/">Star Guide</Link>
          <Link href="/stars/tonight">Tonight</Link>
          <input name="find" placeholder="Find a star" autoComplete="off" />
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
