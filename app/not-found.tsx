import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="kicker">404</p>
      <h1>This page doesn’t exist.</h1>
      <Link href="/#work" className="btn btn-primary">Back to the work <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
