import FlagForm from "@/components/FlagForm";

export const metadata = {
  title: "StealMyBitcoin // CTF",
  description:
    "PHP challenge based on a real, published CVE. Brief, adapt a public PoC, and capture the flag.",
};

// Static briefing + a client flag-entry island. This is a server component so
// it can export `metadata` (metadata is Server-Component-only in the App Router).
const STEPS = [
  {
    title: "Join the lab network",
    body: (
      <>
        Connect to the Wi-Fi router <b>FRITZ!Box 7412</b>. The password is
        posted in the event <b>Discord</b>.
      </>
    ),
  },
  {
    title: "Find the target",
    body: (
      <>
        Open the service running on the lab network:{" "}
        <code className="smb-code">http://192.168.178.26:18166/</code>
      </>
    ),
  },
  {
    title: "Grab the public PoC",
    body: (
      <>
        Download the proof-of-concept for the CVE:{" "}
        <a
          className="smb-link"
          href="https://github.com/KillaBoi/StealMyBitcoin-PoC"
          target="_blank"
          rel="noreferrer noopener"
        >
          github.com/KillaBoi/StealMyBitcoin-PoC
        </a>
      </>
    ),
  },
  {
    title: "Patch the exploit",
    body: <>Patch it so it works against the target.</>,
  },
  {
    title: "Capture the flag",
    body: <>Run your patched exploit, recover the flag, and submit it below.</>,
  },
];

export default function StealMyBitcoinPage() {
  return (
    <main className="smb-shell">
      <a className="smb-back" href="/">
        ← Back to CTF_NEXUS
      </a>

      <header className="smb-header">
        <div className="smb-tags">
          <span className="smb-tag smb-tag-php">PHP</span>
          <span className="smb-tag smb-tag-cve">Based on a real CVE</span>
        </div>
        <h1 className="smb-title">StealMyBitcoin</h1>
        <p className="smb-sub">
          A PHP service built on a library with a real, published
          vulnerability. Your job: study it and turn a public proof-of-concept
          into a working capture.
        </p>
      </header>

      <div className="glass-panel">
        <h2 className="smb-h2">How to play</h2>
        <ol className="smb-steps">
          {STEPS.map((s, i) => (
            <li className="smb-step" key={i}>
              <span className="smb-step-num">{i + 1}</span>
              <div className="smb-step-body">
                <p className="smb-step-title">{s.title}</p>
                <p className="smb-step-text">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="glass-panel">
        <h2 className="smb-h2">Got it? Prove it.</h2>
        <FlagForm placeholder="luh_ctf{...}" />
      </div>

      <div className="glass-panel">
        <h2 className="smb-h2">Learn more</h2>
        <a
          className="smb-video"
          href="https://www.youtube.com/watch?v=VhNiMWtOutw"
          target="_blank"
          rel="noreferrer noopener"
        >
          <span className="smb-video-thumb">
            <img
              src="https://i.ytimg.com/vi/VhNiMWtOutw/maxresdefault.jpg"
              alt="How the $2,000 php2shell Challenge Was Solved"
              loading="lazy"
            />
            <span className="smb-video-play" aria-hidden="true">
              ▶
            </span>
          </span>
          <span className="smb-video-meta">
            <span className="smb-video-title">
              How the $2,000 php2shell Challenge Was Solved
            </span>
            <span className="smb-video-chan">LiveOverflow · YouTube</span>
          </span>
        </a>
      </div>
    </main>
  );
}
