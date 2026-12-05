import { Link } from "react-router";
import { challenges } from "../challenges/registry";

export function HomePage() {
  if (challenges.length === 0) {
    return (
      <section className="empty-state">
        <p>
          No challenges yet. Add a subpage in <code>src/challenges/registry.ts</code>.
        </p>
      </section>
    );
  }

  return (
    <section>
      <ul className="challenge-list">
        {challenges.map((challenge) => (
          <li key={challenge.slug}>
            <Link to={`/challenges/${challenge.slug}`} className="challenge-card">
              <h2 className="challenge-title">{challenge.title}</h2>
              <p className="challenge-summary">{challenge.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
