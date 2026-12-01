import FlagForm from "@/components/FlagForm";

export const metadata = {
  title: "Reused Pad // CTF",
  description:
    "A one-time pad used twice. Recover the second message and the WiFi password hidden inside it.",
};

const M1 = "all clear tonight meet behind the old clocktower!!";
const C1 =
  "e1a40b2ffe9ca32d37712462ac992ffee5e1230b4f5ed13a720e71d468c3a2ab0379e4cbebe2c3e0ffdb2c57f84f670732af";
const C2 =
  "f4a0022ffb82af383f333f75e28721f0f8e13e0f59598637650238d37fc3e7f05e6abd93b6f598b8a68a7412a50b314625b6";

const STEPS = [
  {
    title: "Cancel the key",
    body: (
      <>
        A one-time pad is only safe <i>once</i>. With the same key twice,{" "}
        <code className="smb-code">c1 ⊕ c2 = (m1 ⊕ k) ⊕ (m2 ⊕ k) = m1 ⊕ m2</code>{" "}
        — the key drops out.
      </>
    ),
  },
  {
    title: "Recover the pad",
    body: (
      <>
        You already know message 1, so the pad falls right out:{" "}
        <code className="smb-code">k = c1 ⊕ m1</code>.
      </>
    ),
  },
  {
    title: "Read message 2",
    body: (
      <>
        Decrypt with that same pad:{" "}
        <code className="smb-code">m2 = c2 ⊕ k</code> (equivalently{" "}
        <code className="smb-code">m2 = c1 ⊕ c2 ⊕ m1</code>).
      </>
    ),
  },
  {
    title: "Grab the password",
    body: (
      <>
        Message 2 spells out the FRITZ!Box WiFi password — the same one you need
        for <a className="smb-link" href="/stealmybitcoin">StealMyBitcoin</a>.
        Submit it wrapped as <code className="smb-code">luh_ctf{"{"}&lt;password&gt;{"}"}</code>.
      </>
    ),
  },
];

export default function ReusedPadPage() {
  return (
    <main className="smb-shell">
      <a className="smb-back" href="/">
        ← Back to CTF_NEXUS
      </a>

      <header className="smb-header">
        <div className="smb-tags">
          <span className="smb-tag smb-tag-crypto">CRYPTO</span>
          <span className="smb-tag smb-tag-key">Key reused</span>
        </div>
        <h1 className="smb-title">Reused Pad</h1>
        <p className="smb-sub">
          Two transmissions were intercepted. The sender encrypted both with the
          same one-time pad — and a pad reused is a pad broken. Recover the
          second message; it carries the WiFi password.
        </p>
      </header>

      <div className="glass-panel">
        <h2 className="smb-h2">The intercept</h2>

        <div className="smb-field">
          <span className="smb-field-label">message 1 — already recovered</span>
          <pre className="smb-pre">{M1}</pre>
        </div>

        <div className="smb-field">
          <span className="smb-field-label">ciphertext 1 (hex)</span>
          <pre className="smb-pre">{C1}</pre>
        </div>

        <div className="smb-field">
          <span className="smb-field-label">ciphertext 2 (hex)</span>
          <pre className="smb-pre">{C2}</pre>
        </div>

        <div className="chal-actions">
          <a className="chal-action" href="/challenges/intercept.txt" download>
            ⬇ intercept.txt
          </a>
        </div>
      </div>

      <div className="glass-panel">
        <h2 className="smb-h2">How to break it</h2>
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
    </main>
  );
}
