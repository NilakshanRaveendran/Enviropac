"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Intro.module.css";

// Seconds before the end when the dissolve starts, so the footage is still
// moving as the site comes through. FADE_MS matches the CSS transition.
const LEAD = 1.3;
const FADE_MS = 1300;

/** Full-screen video shown before the site, once per browser session.
    The inline script in the layout sets html[data-intro] before first paint;
    without it this stays hidden. */
export function Intro() {
  const video = useRef<HTMLVideoElement>(null);
  const skip = useRef<HTMLButtonElement>(null);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const [muted, setMuted] = useState(false);

  const finish = () => setLeaving(true);

  useEffect(() => {
    const root = document.documentElement;
    const player = video.current;
    if (!player || !("intro" in root.dataset)) return;

    // Tells the inline script's failsafe that the app has taken over.
    root.dataset.intro = "playing";
    skip.current?.focus();

    player.src = "/intro.mp4?v=2";
    // Try with sound. Most browsers block that until the visitor has interacted
    // with the site, so fall back to muted and offer the sound button.
    // AbortError only means the load was restarted, e.g. a re-run in development.
    const play = () =>
      player.play().catch((error: Error) => {
        if (error.name === "AbortError") return;
        if (error.name !== "NotAllowedError" || player.muted) return finish();
        player.muted = true;
        play();
      });
    play();

    // Never hold the visitor on a slow connection.
    const stalled = setTimeout(() => player.currentTime === 0 && finish(), 4000);
    const limit = setTimeout(finish, 12000);
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && finish();
    document.addEventListener("keydown", onKey);

    return () => {
      clearTimeout(stalled);
      clearTimeout(limit);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!leaving) return;
    // The site starts its entrance animations as the video fades out.
    try {
      sessionStorage.setItem("intro-seen", "1");
    } catch {}
    delete document.documentElement.dataset.intro;
    // The site's entrance starts once the video has begun to thin out.
    const enter = setTimeout(() => window.dispatchEvent(new Event("intro:done")), FADE_MS * 0.35);
    const remove = setTimeout(() => setGone(true), FADE_MS);
    // Lower the sound along with the picture, so skipping never cuts it off.
    const player = video.current;
    const step = player ? player.volume / 20 : 0;
    const quieten = setInterval(() => {
      if (player) player.volume = Math.max(0, player.volume - step);
    }, FADE_MS / 20);
    return () => {
      clearTimeout(enter);
      clearTimeout(remove);
      clearInterval(quieten);
    };
  }, [leaving]);

  if (gone) return null;

  return (
    <div className={styles.intro} data-leaving={leaving || undefined}>
      <video
        ref={video}
        playsInline
        preload="none"
        onVolumeChange={({ currentTarget }) => setMuted(currentTarget.muted)}
        onTimeUpdate={({ currentTarget: v }) => v.duration - v.currentTime <= LEAD && finish()}
        onEnded={finish}
        onError={finish}
        aria-hidden
      />
      <div className={styles.controls}>
        <button
          type="button"
          className={`label ${styles.button}`}
          onClick={() => {
            if (video.current) video.current.muted = !muted;
          }}
        >
          {muted ? "Turn sound on" : "Turn sound off"}
        </button>
        <button ref={skip} type="button" className={`label ${styles.button}`} onClick={finish}>
          Skip intro
        </button>
      </div>
    </div>
  );
}
