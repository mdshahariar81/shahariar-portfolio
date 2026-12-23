
"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const WarpFieldBackground = dynamic(
  () =>
    import("@designcodeio/threeui/components/WarpFieldBackground").then(
      (mod) => mod.WarpFieldBackground
    ),
  { ssr: false }
);

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({
  onComplete,
}: PreloaderProps) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 2300);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, 3000);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`portfolio-preloader ${
        fading ? "portfolio-preloader--fade" : ""
      }`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="portfolio-preloader__background">
        <WarpFieldBackground
          variant="streaks"
          speed={15}
          streakOpacity={0.6}
          tileOpacity={0.9}
          fov={75}
          hue={0}
          saturation={1}
          brightness={1}
        />
      </div>

      <div className="portfolio-preloader__content">
        <div className="portfolio-preloader__brand">
          SHAHARIAR<span>.</span>
        </div>

        <div className="portfolio-preloader__status">
          INITIALIZING EXPERIENCE
        </div>

        <div className="portfolio-preloader__progress">
          <div className="portfolio-preloader__progress-bar" />
        </div>
      </div>
    </div>
  );
}
