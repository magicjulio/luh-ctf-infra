import challenges from "@/challenges.json";

export const metadata = {
  title: "Trial 1 — The Archive",
};

/*
 * PART 1: the flag is hidden in the server-rendered HTML.
 * JSX comments ({/* ... *\/}) are stripped and never reach the browser,
 * so we inject a REAL HTML comment via dangerouslySetInnerHTML. It shows
 * up in "View Source" / the Elements panel but not on the page. The same
 * comment tells the solver where Trial 2 lives.
 */
const HIDDEN_NOTE =
  "<!--\n" +
  "  webmaster's private notes -- do NOT ship to prod (oops)\n" +
  `  flag: ${challenges.find((c) => c.id === "web-1")?.flag}\n` +
  "  TODO: the guest gate is still live at /web/gate -- password protect it!\n" +
  "-->";

export default function Archive() {
  return (
    <div className="retro-shell">
      <h1 className="retro-title">📜 THE ARCHIVE 📜</h1>
      <p className="retro-sub">The dusty corner of the web nobody maintains.</p>

      <div className="retro-marquee">
        <span>
          🚧 UNDER CONSTRUCTION 🚧 pardon our dust 🚧 sign the guestbook 🚧
          the webmaster is a bit sloppy with their notes... 🚧
        </span>
      </div>

      <div className="retro-panel">
        <h2>Guestbook</h2>
        <p>&gt; xXx_netsurfer_1998: cool site!!!</p>
        <p>&gt; webmaster: thanks, still tidying up the HTML :)</p>
        <p>&gt; anonymous: is it me or is there something in the walls...</p>
      </div>

      <div className="retro-panel">
        <p>
          There is no flag printed on this page. But pages are more than what
          the browser <i>draws</i> for you.
        </p>
        <p className="blink">
          🔎 Hint: try <b>View Source</b> (Ctrl+U) or open the Inspector.
        </p>
      </div>

      {/* real HTML comment injected into the DOM for the solver to find */}
      <div dangerouslySetInnerHTML={{ __html: HIDDEN_NOTE }} />

      <hr className="retro-hr" />
      <div className="retro-footer">
        <p className="retro-badge">© 1998 GeoZone Communities</p>
      </div>
    </div>
  );
}
