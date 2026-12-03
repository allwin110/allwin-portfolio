import Link from "next/link";

export default function NotFound() {
  return (
    <main className="story-not-found">
      <p>404 · Page not found</p>
      <h1>This page could not be found.</h1>
      <Link href="/#work">
        Return to selected work <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
