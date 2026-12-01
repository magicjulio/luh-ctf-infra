export const metadata = {
  title: "Welcome to The Cyber Zone",
};

export default function WebLanding() {
  return (
    <div className="retro-shell">
      <h1 className="retro-title">✦ THE CYBER ZONE ✦</h1>
      <p className="retro-sub blink">~ * ~ You are visitor number 000001 ~ * ~</p>

      <div className="retro-marquee">
        <span>
          🌐 WELCOME l33t traveler! Three trials guard the old web. Solve one to
          find the next. Grab a flag at each stop and submit it back at the
          NEXUS. Good luck! 🌐
        </span>
      </div>

      <div className="retro-panel">
        <h2>Ye Olde Rules</h2>
        <p>
          Three challenges lie ahead. Each hides a flag in the shape{" "}
          <code>CTF{"{"}...{"}"}</code>. Every trial, once beaten, whispers where
          the next one hides — so read carefully.
        </p>
        <p>1. 📜 <b>The Archive</b> — the webmaster is careless with secrets.</p>
        <p>2. 🔒 <b>The Gate</b> — a password stands between you and the truth.</p>
        <p>3. 💾 <b>The Terminal</b> — some doors only open for the worthy machine.</p>
        <p>
          Collect all three flags, then transmit them at the{" "}
          <a href="/">CTF_NEXUS submission interface</a>.
        </p>
      </div>

      <a className="retro-btn" href="/web/archive">
        ▶ ENTER THE FIRST TRIAL ▶
      </a>

      <hr className="retro-hr" />

      <div className="retro-footer">
        <p>
          <span className="retro-counter">00042</span> hits since 1997
        </p>
        <p className="retro-badge">
          Best viewed in Netscape Navigator 3.0 @ 800×600
        </p>
      </div>
    </div>
  );
}
