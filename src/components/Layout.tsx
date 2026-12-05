import { Link, Outlet } from "react-router";

export function Layout() {
  return (
    <div className="shell">
      <header className="topbar">
        <Link to="/" className="brand">
          gemini-coding-tutorials
        </Link>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
