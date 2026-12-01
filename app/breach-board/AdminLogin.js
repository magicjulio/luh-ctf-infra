"use client";

import { useState } from "react";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null); // { flag }

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/breach-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setResult(data);
      } else {
        setError(data.error || "Login failed.");
      }
    } catch {
      setError("Network error — try again.");
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <div className="bb-card bb-success">
        <h2>✔ Welcome back, admin</h2>
        <p>Administrative session established. Your flag:</p>
        <div className="bb-flag">{result.flag}</div>
        <p style={{ color: "#8da3bd", fontSize: "0.85rem" }}>
          Submit it back on CTF_NEXUS. Lesson: a fast, unsalted hash plus a
          password in every wordlist is no protection at all.
        </p>
      </div>
    );
  }

  return (
    <div className="bb-card">
      <h2>Administrator sign-in</h2>
      <form onSubmit={onSubmit}>
        <div className="bb-field">
          <label htmlFor="bb-user">Username</label>
          <input
            id="bb-user"
            className="bb-input"
            autoComplete="off"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="admin"
          />
        </div>
        <div className="bb-field">
          <label htmlFor="bb-pass">Password</label>
          <input
            id="bb-pass"
            className="bb-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>
        <button className="bb-btn" type="submit" disabled={loading}>
          {loading ? "Checking…" : "Sign in"}
        </button>
        {error && <div className="bb-error">{error}</div>}
      </form>
    </div>
  );
}
