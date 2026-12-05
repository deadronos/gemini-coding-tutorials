import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <section className="empty-state">
      <p>Page not found.</p>
      <p>
        <Link to="/">Back to home</Link>
      </p>
    </section>
  );
}
