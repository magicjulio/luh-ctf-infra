import { headers } from "next/headers";
import challenges from "@/challenges.json";

export const metadata = {
  title: "Trial 3 — The Terminal",
};

/*
 * PART 3: the flag is only served if the request's User-Agent header
 * contains "Windows 95". `headers()` is async in this Next.js and reading
 * it opts the route into dynamic (per-request) rendering, so the check
 * runs on every visit. The solver has to forge their User-Agent (curl -A,
 * a browser dev-tools network-conditions override, an extension, etc).
 */
export default async function Terminal() {
  const headersList = await headers();
  const ua = headersList.get("user-agent") || "";
  const worthy = ua.includes("Windows 95");

  if (!worthy) {
    return (
      <div className="bsod">
        {/* the gatekeeper reads your User-Agent; it must speak of Windows 95 */}
        <div className="bsod-box">
          <p className="bsod-title">SYSTEM NOTICE</p>
          <p>Error: Insecure Operating System Detected</p>
          <p>Please upgrade to Windows 95 or newer to continue.</p>
          <p>
            _ This service refuses connections from unrecognized machines.
          </p>
          <p>
            Press <span className="key">F5</span> to retry once your system has
            been upgraded.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="retro-shell">
      <h1 className="retro-title">💾 THE TERMINAL 💾</h1>
      <p className="retro-sub retro-success">
        Welcome, time traveler. Your machine checks out.
      </p>

      <div className="retro-marquee">
        <span>
          🕹️ C:\&gt; ACCESS_GRANTED.EXE running... a fellow child of 1995
          detected... loading final payload... 🕹️
        </span>
      </div>

      <div className="retro-panel">
        <h2>🏁 FINAL FLAG</h2>
        <p>
          You convinced the server you were browsing from Windows 95 by forging
          your <b>User-Agent</b> header. Servers should never trust it — but
          this one does, and now it owes you a flag:
        </p>
        <div className="retro-flag">
          {challenges.find((c) => c.id === "web-3")?.flag}
        </div>
        <p>
          🎉 That's all three trials. Transmit your flags at the{" "}
          <a href="/">CTF_NEXUS submission interface</a>.
        </p>
      </div>

      <hr className="retro-hr" />
      <div className="retro-footer">
        <p className="retro-badge">
          Detected agent: {ua.slice(0, 80)}
          {ua.length > 80 ? "…" : ""}
        </p>
      </div>
    </div>
  );
}
