"use client";

import { useEffect, useState } from "react";
import { challengeMeta } from "@/lib/challengeMeta";

const TAG_COLORS = {
  rev: "#b26bff",
  osint: "#00d4ff",
  crypto: "#ffa94d",
  web: "#00ffcc",
  pwn: "#ff3366",
  php: "#f6c343",
  crack: "#ff6ec7",
};

const HINT_COOLDOWN_MS = 60_000;
const HINT_STORAGE_KEY = "ctf:hints";

const hintsOf = (c) => c.hints ?? (c.hint ? [c.hint] : []);

const DIFF_COLORS = {
  easy: "#3ad07a",
  medium: "#ffcc4d",
  hard: "#ff5c7a",
};

export default function ChallengePanel() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [showArchived, setShowArchived] = useState(false);
  // Per challenge: { shown: number of revealed hints, at: time of last reveal }.
  // Saved locally so a reload neither hides hints nor resets the cooldown.
  const [hintState, setHintState] = useState({});
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(HINT_STORAGE_KEY));
      if (saved && typeof saved === "object") setHintState(saved);
    } catch {}
    setNow(Date.now());
  }, []);

  const coolingDown = Object.values(hintState).some(
    (s) => now - s.at < HINT_COOLDOWN_MS
  );

  useEffect(() => {
    if (!coolingDown) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [coolingDown]);

  const revealHint = (id) => {
    const at = Date.now();
    setNow(at);
    setHintState((prev) => {
      const next = { ...prev, [id]: { shown: (prev[id]?.shown ?? 0) + 1, at } };
      try {
        localStorage.setItem(HINT_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const toggleItem = (id) => {
    setSelected(selected === id ? null : id);
  };

  const active = challengeMeta.filter((c) => !c.archived);
  const archived = challengeMeta.filter((c) => c.archived);

  const renderHints = (c) => {
    const hints = hintsOf(c);
    if (hints.length === 0) return null;
    const { shown = 0, at = 0 } = hintState[c.id] ?? {};
    const wait =
      shown > 0 ? Math.ceil((at + HINT_COOLDOWN_MS - now) / 1000) : 0;
    const multi = hints.length > 1;

    return (
      <>
        {hints.slice(0, shown).map((h, i) => (
          <p className="chal-hint" key={i}>
            💡 {multi && `${i + 1}/${hints.length} `}
            {h}
          </p>
        ))}
        {shown < hints.length &&
          (wait > 0 ? (
            <button className="chal-hint-btn" disabled>
              Next hint in {wait}s
            </button>
          ) : (
            <button
              className="chal-hint-btn"
              onClick={() => revealHint(c.id)}
            >
              {shown === 0 ? "Show hint" : `Show hint ${shown + 1}/${hints.length}`}
            </button>
          ))}
      </>
    );
  };

  const renderItem = (c) => (
    <div className="chal-item" key={c.id}>
      <button
        className="chal-item-head"
        onClick={() => toggleItem(c.id)}
        aria-expanded={selected === c.id}
      >
        <span className="chal-name">{c.name}</span>
        <span className="chal-badges">
          <span
            className="badge"
            style={{
              color: TAG_COLORS[c.tag],
              borderColor: TAG_COLORS[c.tag],
            }}
          >
            {c.tag}
          </span>
          <span
            className="badge"
            style={{
              color: DIFF_COLORS[c.difficulty],
              borderColor: DIFF_COLORS[c.difficulty],
            }}
          >
            {c.difficulty}
          </span>
        </span>
      </button>

      {selected === c.id && (
        <div className="chal-detail">
          <p className="chal-desc">{c.description}</p>

          {renderHints(c)}

          {(c.url || c.urlAlt || (c.files && c.files.length > 0)) && (
            <div className="chal-actions">
              {c.url && (
                <a
                  className="chal-action chal-open"
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  ▶ Open challenge
                </a>
              )}
              {c.urlAlt && (
                <a
                  className="chal-action chal-open"
                  href={c.urlAlt}
                  target="_blank"
                  rel="noreferrer"
                >
                  ▶ Open challenge (mirror)
                </a>
              )}
              {c.files &&
                c.files.map((f) => (
                  <a
                    className="chal-action"
                    key={f}
                    href={`/challenges/${f}`}
                    download
                  >
                    ⬇ {f}
                  </a>
                ))}
            </div>
          )}
        </div>
      )}
    </div>
  );

  return (
    <>
      <button
        className="drawer-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle challenge list"
      >
        ☰ CHALLENGES
      </button>

      {open && (
        <div className="drawer-backdrop" onClick={() => setOpen(false)} />
      )}

      <aside className={`challenge-drawer ${open ? "open" : ""}`}>
        <div className="drawer-header">
          <span className="drawer-title">CHALLENGE_INDEX</span>
          <button
            className="drawer-close"
            onClick={() => setOpen(false)}
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <p className="drawer-note">
          {active.length === 1
            ? "Live challenge — this is the one that counts right now"
            : `${active.length} live challenges — pick one to begin`}
        </p>

        <div className="chal-list">{active.map(renderItem)}</div>

        {archived.length > 0 && (
          <div className="chal-archive">
            <button
              className="chal-archive-toggle"
              onClick={() => setShowArchived((v) => !v)}
              aria-expanded={showArchived}
            >
              {showArchived ? "▾" : "▸"} Past CTF — {archived.length} archived
              challenge{archived.length === 1 ? "" : "s"}
            </button>
            {showArchived && (
              <>
                <p className="drawer-note chal-archive-note">
                  This CTF has ended. These stay playable, but they&apos;re no
                  longer the main event.
                </p>
                <div className="chal-list">{archived.map(renderItem)}</div>
              </>
            )}
          </div>
        )}
      </aside>
    </>
  );
}
