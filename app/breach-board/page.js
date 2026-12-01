import "./breach.css";
import AdminLogin from "./AdminLogin";

export const metadata = {
  title: "BreachBoard // Admin",
  description: "BreachBoard administrator portal.",
};

export default function BreachBoardPage() {
  return (
    <main className="bb-shell">
      <a className="bb-back" href="/">
        ← Back to CTF_NEXUS
      </a>

      <div className="bb-brand">
        <div className="bb-logo">🛡️</div>
        <h1 className="bb-title">BreachBoard</h1>
      </div>
      <p className="bb-sub">
        Administrator portal — authorized staff only.
      </p>

      <AdminLogin />

      <div className="bb-foot">
        BreachBoard Community Edition · build <code>nightly-20240317</code>
        <br />
        Having trouble? Ops keeps automated DB snapshots on the web node.
      </div>
    </main>
  );
}
