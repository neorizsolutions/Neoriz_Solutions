import { useEffect, useRef, useState } from "react";

const portraitQuery = "(max-width: 640px)";

export default function HeroBackgroundLoop({ videoSrc = import.meta.env.VITE_HERO_VIDEO_URL }) {
  const background = useRef(null);
  const video = useRef(null);
  const [source, setSource] = useState("");
  const [visible, setVisible] = useState(false);
  const [finished, setFinished] = useState(false);
  const [playingSource, setPlayingSource] = useState("");

  // A poster loads first. Keep the video URL out of the DOM until motion is appropriate.
  useEffect(() => {
    if (finished || !window.IntersectionObserver) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const portrait = window.matchMedia(portraitQuery);
    const connection = navigator.connection;
    let inView = false;

    function update() {
      const active = inView && !document.hidden;
      setVisible(active);
      if (motion.matches || connection?.saveData || ["slow-2g", "2g", "3g"].includes(connection?.effectiveType)) {
        setSource("");
        setPlayingSource("");
      } else if (active) {
        setSource(videoSrc || (portrait.matches ? "/videos/dusk-portrait.mp4" : "/videos/dusk.mp4"));
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(background.current);
    motion.addEventListener("change", update);
    portrait.addEventListener("change", update);
    connection?.addEventListener?.("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      portrait.removeEventListener("change", update);
      connection?.removeEventListener?.("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [videoSrc, finished]);

  const enabled = Boolean(source) && !finished;
  useEffect(() => {
    const player = video.current;
    if (!enabled || !visible) return;

    let cancelled = false;
    player.play().catch(() => {
      // A browser can block even muted autoplay. Leave the photograph in place.
      if (!cancelled) setFinished(true);
    });
    return () => {
      cancelled = true;
      player.pause();
    };
  }, [enabled, source, visible]);

  return (
    <div className="hero-landscape-bg" aria-hidden="true" ref={background}>
      <picture>
        <source media={portraitQuery} srcSet="/videos/dusk-portrait.webp" />
        <img src="/videos/dusk.webp" alt="" fetchPriority="high" width="1280" height="720" />
      </picture>
      {enabled && (
        <video
          key={source}
          ref={video}
          src={source}
          className={playingSource === source ? "is-playing" : ""}
          muted
          playsInline
          preload="none"
          onPlaying={() => setPlayingSource(source)}
          onEnded={() => setFinished(true)}
          onError={() => setFinished(true)}
        />
      )}
    </div>
  );
}
