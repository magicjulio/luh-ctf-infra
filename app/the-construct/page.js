import challenges from "@/challenges.json";

export const metadata = {
  title: "The Construct",
  // Unlisted: reachable only by reading the clue that falls through the rain.
  robots: { index: false, follow: false },
};

// The flag lives in the server-only challenges.json — never hardcoded here.
const secret = challenges.find((c) => c.id === "secret-construct");

export default function Construct() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      <div
        className="glass-panel"
        style={{ maxWidth: "560px", width: "100%", textAlign: "center" }}
      >
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "0.8rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginBottom: "1rem",
          }}
        >
          &gt; loading construct...
        </p>

        <h1
          style={{
            fontSize: "1.8rem",
            color: "var(--accent-color)",
            textShadow: "0 0 20px var(--accent-glow)",
            marginBottom: "1rem",
          }}
        >
          THE CONSTRUCT
        </h1>

        <p
          style={{
            color: "var(--text-primary)",
            lineHeight: 1.6,
            marginBottom: "1.5rem",
          }}
        >
          You actually read the rain. Almost nobody does. Welcome to the
          loading program — there&apos;s nothing here but us and this flag:
        </p>

        <div
          style={{
            fontSize: "1.15rem",
            fontWeight: 700,
            color: "var(--accent-color)",
            background: "rgba(0, 255, 204, 0.06)",
            border: "1px solid rgba(0, 255, 204, 0.3)",
            borderRadius: "10px",
            padding: "1rem",
            wordBreak: "break-all",
            marginBottom: "1.5rem",
          }}
        >
          {secret?.flag}
        </div>

        <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
          Take it back to the{" "}
          <a href="/" style={{ color: "var(--accent-color)" }}>
            CTF_NEXUS
          </a>{" "}
          submission interface. Tell no one how you got here. 🐇
        </p>
      </div>
    </main>
  );
}
