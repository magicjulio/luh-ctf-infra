"use client";

import { useState, useEffect, useRef } from "react";
import { getPusherClient } from "@/lib/pusherClient";
import ChallengePanel from "./ChallengePanel";
import MatrixRain from "./MatrixRain";

export default function Home() {
  const [username, setUsername] = useState("");
  const [isUsernameSet, setIsUsernameSet] = useState(false);
  const [flagInput, setFlagInput] = useState("");
  const [submissions, setSubmissions] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [globalAnimation, setGlobalAnimation] = useState(null);
  const [submitError, setSubmitError] = useState(null);
  
  // Ref for submissions to avoid stale closures in Pusher callback
  const submissionsRef = useRef(submissions);
  
  useEffect(() => {
    submissionsRef.current = submissions;
  }, [submissions]);

  useEffect(() => {
    // Load username from localStorage
    const savedUsername = localStorage.getItem("ctf_username");
    if (savedUsername) {
      setUsername(savedUsername);
      setIsUsernameSet(true);
    }

    // Fetch initial submissions feed
    fetch("/api/feed")
      .then((res) => res.json())
      .then((data) => {
        if (data.submissions) {
          setSubmissions(data.submissions);
        }
      })
      .catch(console.error);

    // Initialize Pusher Client
    const pusher = getPusherClient();
    if (pusher) {
      const channel = pusher.subscribe("ctf-feed");
      channel.bind("flag-submitted", (data) => {
        // Trigger global animation for everyone
        triggerGlobalAnimation(data.username, data.challengeName);
        
        // Add to feed
        setSubmissions((prev) => [data, ...prev].slice(0, 50));
      });

      return () => {
        pusher.unsubscribe("ctf-feed");
      };
    }
  }, []);

  const triggerGlobalAnimation = (triggeringUser, challengeName) => {
    // Set animation state with unique ID to force re-render if multiple happen quickly
    setGlobalAnimation({ id: Date.now(), user: triggeringUser, challengeName });
    
    // Clear it after 3 seconds (matches CSS animation duration)
    setTimeout(() => {
      setGlobalAnimation(null);
    }, 3000);
  };

  const handleSetUsername = (e) => {
    e.preventDefault();
    if (username.trim().length > 0) {
      localStorage.setItem("ctf_username", username.trim());
      setIsUsernameSet(true);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("ctf_username");
    setUsername("");
    setIsUsernameSet(false);
  };

  const handleSubmitFlag = async (e) => {
    e.preventDefault();
    if (!flagInput.trim()) return;

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          flag: flagInput.trim(),
        }),
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setFlagInput("");
      } else {
        setSubmitError(data.error || "Failed to submit flag");
      }
    } catch (err) {
      console.error(err);
      setSubmitError("Network error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <MatrixRain />
      <div className="scanline"></div>

      <ChallengePanel />

      {globalAnimation && (
        <div className="global-animation-overlay">
          <div className="hack-text" key={globalAnimation.id}>
            &gt; <span className="hack-user">{globalAnimation.user}</span> solved 
            <br/><span style={{fontSize: "0.6em", color: "#fff"}}>{globalAnimation.challengeName}</span>
          </div>
        </div>
      )}

      <main className="container">
        <header className="header">
          <h1 className="title">CTF_NEXUS</h1>
          <p className="subtitle">Global Flag Submission Interface</p>
        </header>

        {!isUsernameSet ? (
          <div className="glass-panel">
            <form onSubmit={handleSetUsername} className="form-group">
              <label htmlFor="username">Enter your handle</label>
              <input
                id="username"
                type="text"
                className="input-field"
                placeholder="h4ck3r_99"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoFocus
                required
              />
              <button type="submit" className="submit-btn" style={{ marginTop: "1rem" }}>
                Initialize Session
              </button>
            </form>
          </div>
        ) : (
          <>
            <div className="glass-panel">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ fontFamily: 'JetBrains Mono', color: 'var(--accent-color)' }}>
                  Logged in as: <strong>{username}</strong>
                </div>
                <button onClick={handleLogout} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontFamily: 'JetBrains Mono', fontSize: '0.8rem', textDecoration: 'underline' }}>
                  [LOGOUT]
                </button>
              </div>

              <form onSubmit={handleSubmitFlag} className="form-group">
                <label htmlFor="flag">Submit Flag</label>
                <input
                  id="flag"
                  type="text"
                  className="input-field"
                  placeholder="CTF{...}"
                  value={flagInput}
                  onChange={(e) => setFlagInput(e.target.value)}
                  disabled={isSubmitting}
                  required
                />
                <button type="submit" className="submit-btn" disabled={isSubmitting} style={{ marginTop: "1rem" }}>
                  {isSubmitting ? "Transmitting..." : "Submit Flag"}
                </button>
                {submitError && (
                  <div style={{ color: 'var(--error-color)', marginTop: '0.5rem', fontFamily: 'JetBrains Mono', fontSize: '0.9rem', textAlign: 'center' }}>
                    {submitError}
                  </div>
                )}
              </form>
            </div>

            <div className="glass-panel">
              <div className="feed-title">
                <div className="pulse-dot"></div>
                Live Feed
              </div>
              
              {submissions.length === 0 ? (
                <div style={{ color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono', fontSize: '0.9rem', textAlign: 'center', padding: '2rem 0' }}>
                  Awaiting transmissions...
                </div>
              ) : (
                <div className="submission-list">
                  {submissions.map((sub, idx) => (
                    <div key={sub.id || idx} className="submission-item">
                      <div>
                        <span className="submission-user">{sub.username}</span>
                        <span style={{ color: 'var(--text-secondary)', margin: '0 0.5rem' }}>captured</span>
                        <span className="submission-flag">{sub.challengeName || "Unknown Challenge"}</span>
                      </div>
                      <div className="submission-time">
                        {new Date(sub.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </>
  );
}
