"use client";

import { useEffect, useRef } from "react";

// Matrix-style falling green digit rain, rendered on a fixed full-screen
// canvas that sits behind all page content (see .matrix-rain in globals.css).
export default function MatrixRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Respect users who prefer reduced motion — render nothing animated.
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const ctx = canvas.getContext("2d");
    const chars = "0123456789".split("");
    const fontSize = 16;
    const speed = 0.8; // digit rows per frame (<1 keeps trails continuous; calmer fall)
    const frameInterval = 1000 / 30; // 30fps throttle: spares weak GPUs

    // Easter egg: every so often, one column abandons the random digits and
    // rains down this string instead — a clue hidden in plain sight. Reading
    // it top-to-bottom points at the unlisted "/the-construct" challenge page.
    // The clue is bigger, greener, glowing and slower than the digits so it's
    // actually spottable, while still living in the background.
    const secret = "/the-construct".split("");
    const msgFontSize = fontSize; // clue glyphs match the digits so it blends in
    const msgSpeed = 0.22; // ...but falls slower, so the clue lingers and reads
    const spawnEveryFrames = 30 * 16; // a clue roughly every ~16s
    let messages = []; // active clue columns: { col, top } (top = row of secret[0])
    let spawnCountdown = 30 * 4; // first one shows ~4s in

    let columns = 0;
    let drops = [];
    let dpr = 1;

    const setup = () => {
      // Cap DPR so HiDPI/Retina screens don't paint 4x the pixels on old hardware.
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const { innerWidth: w, innerHeight: h } = window;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      columns = Math.floor(w / fontSize);
      // Stagger initial drop positions so the rain doesn't start as one line.
      drops = Array.from({ length: columns }, () =>
        Math.floor((Math.random() * h) / fontSize)
      );
      messages = []; // clue columns are tied to a layout; drop them on resize
    };

    setup();

    let frameId;
    let lastTime = 0;
    const draw = (now) => {
      frameId = requestAnimationFrame(draw);

      // Skip frames until enough time has passed to hold ~30fps.
      if (now - lastTime < frameInterval) return;
      lastTime = now;

      const { innerWidth: w, innerHeight: h } = window;

      // Translucent fill over the previous frame creates the fading trails.
      ctx.fillStyle = "rgba(5, 5, 5, 0.08)";
      ctx.fillRect(0, 0, w, h);

      ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Brighter leading glyph, softer teal-green trail behind it.
        ctx.fillStyle = "rgba(190, 255, 235, 0.9)";
        ctx.fillText(text, x, y);
        ctx.fillStyle = "rgba(0, 255, 170, 0.55)";
        ctx.fillText(text, x, y - fontSize);

        // Reset column to the top at random once it falls off screen.
        if (y > h && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += speed;
      }

      // Spawn a new clue column now and then (never more than one at a time).
      spawnCountdown -= 1;
      if (spawnCountdown <= 0 && messages.length === 0 && columns > 0) {
        messages.push({
          col: Math.floor(Math.random() * columns),
          top: -secret.length, // start above the top edge, scroll in
        });
        spawnCountdown = spawnEveryFrames;
      }

      // Render the clue last — bigger, bold, glowing green — so it sits on top
      // of the digits and is spottable, while the low canvas opacity keeps it
      // in the background behind the panels.
      ctx.font = `${msgFontSize}px 'JetBrains Mono', monospace`;
      for (const m of messages) {
        const x = m.col * fontSize;
        const topRow = Math.floor(m.top); // snap to whole rows (crisp, no smear)

        // Wipe a thin strip around the clue with the opaque background so its
        // own fading trail doesn't leave shadow-letters behind it. Reaches a
        // few rows above the word to erase the just-vacated positions.
        const clearTop = Math.max(0, (topRow - 4) * msgFontSize);
        const clearBottom = (topRow + secret.length) * msgFontSize;
        ctx.fillStyle = "#050505";
        ctx.fillRect(x - 1, clearTop, msgFontSize, clearBottom - clearTop);

        for (let k = 0; k < secret.length; k++) {
          const y = (topRow + k) * msgFontSize;
          if (y < 0 || y > h + msgFontSize) continue;
          // Match the digit rain exactly: bright head, soft green body.
          ctx.fillStyle =
            k === secret.length - 1
              ? "rgba(190, 255, 235, 0.9)"
              : "rgba(0, 255, 170, 0.55)";
          ctx.fillText(secret[k], x, y);
        }
        m.top += msgSpeed;
      }
      // Retire a clue once its top glyph has dropped past the bottom edge.
      messages = messages.filter((m) => m.top * msgFontSize <= h);
    };

    frameId = requestAnimationFrame(draw);
    window.addEventListener("resize", setup);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", setup);
    };
  }, []);

  return <canvas ref={canvasRef} className="matrix-rain" aria-hidden="true" />;
}
