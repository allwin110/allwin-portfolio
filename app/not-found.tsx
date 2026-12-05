import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>This page doesn’t exist</h1>
      <p>Error 404. The link may be old, or the address mistyped.</p>
      <Link href="/#work" className="btn btn-primary">Back to the work</Link>
    </main>
  );
}
