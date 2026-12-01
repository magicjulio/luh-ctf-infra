export const metadata = {
  title: "Trial 2 — The Gate",
};

/*
 * PART 2: the password IS the flag, and it's validated entirely in the
 * browser. To keep the check easy to find (instead of buried in Next's
 * bundled chunks), the validation is written as a plain INLINE <script>
 * that ships verbatim in this page's HTML. The password is split into
 * slices compared, out of order, against plain string literals -- read
 * them back in index order to rebuild it.
 */
const GATE_SCRIPT = `
(function () {
  function checkPassword(pw) {
    if (pw.length !== 30) return false;
    if (pw.slice(12, 23) !== "1d3_1s_n0t_") return false;
    if (pw.slice(0, 6)   !== "CTF{cl")      return false;
    if (pw.slice(23, 30) !== "s3cur3}")     return false;
    if (pw.slice(6, 12)  !== "13nt_s")      return false;
    return true;
  }

  var form = document.getElementById("gate-form");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var pw = document.getElementById("gate-pw").value;
    var denied = document.getElementById("gate-denied");
    if (checkPassword(pw)) {
      document.getElementById("gate-prompt").style.display = "none";
      document.getElementById("gate-flag").textContent = pw;
      document.getElementById("gate-granted").style.display = "block";
    } else {
      denied.style.display = "block";
    }
  });
})();
`;

export default function Gate() {
  return (
    <div className="retro-shell">
      <h1 className="retro-title">🔒 THE GATE 🔒</h1>
      <p className="retro-sub">Members-only zone. Password required.</p>

      <div className="retro-marquee">
        <span>
          🔐 MEMBERS ONLY 🔐 this lock is ancient and does all of its thinking
          out loud... 🔐
        </span>
      </div>

      <div id="gate-prompt" className="retro-panel">
        <h2>Enter Password</h2>
        <form id="gate-form">
          <input
            id="gate-pw"
            type="text"
            className="retro-input"
            placeholder="password"
            autoComplete="off"
            autoFocus
          />
          <div>
            <button type="submit" className="retro-btn">
              UNLOCK ▶
            </button>
          </div>
        </form>
        <p id="gate-denied" className="retro-error" style={{ display: "none" }}>
          ✖ ACCESS DENIED — wrong password.
        </p>
      </div>

      <div id="gate-granted" className="retro-panel" style={{ display: "none" }}>
        <h2 className="retro-success">✔ ACCESS GRANTED</h2>
        <p>
          The password you entered <b>is</b> the flag. That's the whole lesson:
          never trust the client to keep a secret.
        </p>
        <div id="gate-flag" className="retro-flag"></div>
        <p>
          🎉 One trial remains. The final door is a{" "}
          <a href="/web/terminal">terminal at /web/terminal</a> — but it's picky
          about who it lets in.
        </p>
      </div>

      <hr className="retro-hr" />
      <div className="retro-footer">
        <p className="retro-badge">Secured by ClientSideSecurity™ v0.1</p>
      </div>

      {/* inline validation script -- shipped verbatim in the page source */}
      <script dangerouslySetInnerHTML={{ __html: GATE_SCRIPT }} />
    </div>
  );
}
