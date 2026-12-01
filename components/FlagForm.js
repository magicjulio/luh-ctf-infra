"use client";

import { useState, useEffect } from "react";

// Shared flag entry for the standalone challenge pages. It only *validates* a
// flag: it POSTs to /api/submit (which checks challenges.json and broadcasts to
// the live NEXUS feed via Pusher). Nothing exploitable or secret lives here —
// the answer flags stay in the server-only challenges.json.
export default function FlagForm({ placeholder = "luh_ctf{...}" }) {
  const [username, setUsername] = useState("");
  const [handleInput, setHandleInput] = useState("");
  const [flagInput, setFlagInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [solved, setSolved] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("ctf_username");
    if (saved) setUsername(saved);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Reuse the handle from the NEXUS session, or let the player set one here.
    let handle = username;
    if (!handle) {
      handle = handleInput.trim();
      if (!handle) {
        setError("Enter a handle first.");
        return;
      }
      localStorage.setItem("ctf_username", handle);
      setUsername(handle);
    }

    if (!flagInput.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: handle, flag: flagInput.trim() }),
      });
      const data = await res.json();
      if (res.ok) {
        setSolved(true);
        setFlagInput("");
      } else {
        setError(data.error || "Failed to submit flag");
      }
    } catch (err) {
      console.error(err);
      setError("Network error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (solved) {
    return (
      <div className="smb-solved">
        <div className="smb-solved-mark">✓</div>
        <p className="smb-solved-title">Flag accepted</p>
        <p className="smb-solved-sub">
          Nice work{username ? `, ${username}` : ""} — your capture is on the{" "}
          <a href="/">live NEXUS feed</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="form-group" style={{ marginBottom: 0 }}>
      {!username && (
        <>
          <label htmlFor="ff-handle">Your handle</label>
          <input
            id="ff-handle"
            type="text"
            className="input-field"
            placeholder="h4ck3r_99"
            value={handleInput}
            onChange={(e) => setHandleInput(e.target.value)}
            style={{ marginBottom: "1rem" }}
          />
        </>
      )}

      <label htmlFor="ff-flag">Submit the flag</label>
      <input
        id="ff-flag"
        type="text"
        className="input-field"
        placeholder={placeholder}
        value={flagInput}
        onChange={(e) => setFlagInput(e.target.value)}
        disabled={isSubmitting}
        required
      />
      <button
        type="submit"
        className="submit-btn"
        disabled={isSubmitting}
        style={{ marginTop: "1rem" }}
      >
        {isSubmitting ? "Transmitting..." : "Submit Flag"}
      </button>
      {error && (
        <div
          style={{
            color: "var(--error-color)",
            marginTop: "0.5rem",
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "0.9rem",
            textAlign: "center",
          }}
        >
          {error}
        </div>
      )}
    </form>
  );
}
