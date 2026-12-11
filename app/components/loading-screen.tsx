"use client";

import * as React from "react";

type Bubble = {
  id: number;
  size: number;
  left: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
  wobble: number;
  tint: "white" | "amber";
  pop: boolean;
};

const STORAGE_KEY = "fudi_loader_seen";
const MIN_DURATION_MS = 1500;
const MAX_DURATION_MS = 4000;
const EXIT_DURATION_MS = 800;

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function makeBubbles(count: number): Bubble[] {
  // Bias toward small bubbles for a premium, subtle feel.
  return Array.from({ length: count }, (_, i) => {
    const small = Math.random() < 0.72;
    const size = small ? rand(8, 28) : rand(28, 70);
    const speedFactor = (78 - size) / 70; // smaller => faster
    const duration = rand(4.2, 7.8) - speedFactor * 1.2;
    return {
      id: i,
      size,
      left: rand(4, 96),
      duration: Math.min(8, Math.max(4, duration)),
      delay: rand(0, 2.2),
      drift: rand(-28, 28),
      opacity: rand(0.15, 0.42),
      wobble: rand(8, 26) * (Math.random() > 0.5 ? 1 : -1),
      tint: Math.random() < 0.22 ? "amber" : "white",
      pop: false,
    };
  });
}

function LogoMark() {
  return (
    <div className="fudi-loader-logo flex flex-col items-center gap-5" aria-label="FUDI">
      <div className="fudi-loader-mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" width="72" height="72" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="1" y="1" width="62" height="62" rx="18" fill="#F5F1EC" />
          <path d="M20 18H39L33 30H43L24 50L30 35H20V18Z" fill="#0D0A09" />
          <path d="M39 18L33 30H43L24 50L30 35H20" stroke="#0D0A09" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="flex flex-col items-center gap-3">
        <span className="fudi-loader-wordmark text-[28px] font-semibold tracking-[0.28em] text-white sm:text-[32px]">
          FUDI
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.55em] text-white/45 sm:text-[11px]">
          Car Detailing
        </span>
      </div>
    </div>
  );
}

export function LoadingScreen() {
  const [status, setStatus] = React.useState<"boot" | "show" | "exit" | "done">("boot");
  const [bubbles, setBubbles] = React.useState<Bubble[]>([]);
  const [popping, setPopping] = React.useState(false);
  const [progressDone, setProgressDone] = React.useState(false);
  const exitTimerRef = React.useRef<number | null>(null);
  const maxTimerRef = React.useRef<number | null>(null);
  const minTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    let cancelled = false;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }

    if (seen) {
      setStatus("done");
      return;
    }

    // Mark as seen for this session immediately so reloads within session skip it.
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }

    const count =
      typeof window !== "undefined" && window.innerWidth < 640
        ? Math.floor(rand(10, 15))
        : Math.floor(rand(18, 26));

    setBubbles(reduced ? [] : makeBubbles(count));
    setStatus("show");

    // Lock scroll
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyTouchAction = body.style.touchAction;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.touchAction = "none";

    const restoreScroll = () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.touchAction = prevBodyTouchAction;
    };

    let minElapsed = false;
    let ready = false;
    let exiting = false;

    const maybeExit = () => {
      if (cancelled || exiting || !minElapsed || !ready) return;
      exiting = true;
      setProgressDone(true);
      setPopping(true);
      // Let the "pop" read for a moment, then lift the overlay.
      window.setTimeout(() => {
        if (cancelled) return;
        setStatus("exit");
        exitTimerRef.current = window.setTimeout(() => {
          if (cancelled) return;
          restoreScroll();
          setStatus("done");
        }, EXIT_DURATION_MS);
      }, reduced ? 150 : 350);
    };

    minTimerRef.current = window.setTimeout(() => {
      minElapsed = true;
      maybeExit();
    }, reduced ? 500 : MIN_DURATION_MS);

    const markReady = () => {
      ready = true;
      maybeExit();
    };

    if (document.readyState === "complete") {
      // Page already loaded (fast cache) - still respect min time.
      markReady();
    } else {
      window.addEventListener("load", markReady, { once: true });
    }

    // Safety cap: never trap the user.
    maxTimerRef.current = window.setTimeout(() => {
      minElapsed = true;
      ready = true;
      maybeExit();
    }, MAX_DURATION_MS);

    return () => {
      cancelled = true;
      window.removeEventListener("load", markReady);
      if (minTimerRef.current) window.clearTimeout(minTimerRef.current);
      if (maxTimerRef.current) window.clearTimeout(maxTimerRef.current);
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
      restoreScroll();
    };
  }, []);

  if (status === "done") return null;

  const isExiting = status === "exit";

  return (
    <div
      className={`fudi-loader ${isExiting ? "fudi-loader--exit" : ""}`}
      aria-hidden={isExiting ? "true" : undefined}
      role="status"
      aria-label="Loading"
      aria-live="polite"
    >
      <span className="sr-only">Loading FUDI</span>

      <div className="fudi-loader-glow" aria-hidden="true" />

      <div className="fudi-loader-bubbles" aria-hidden="true">
        {bubbles.map((b, index) => {
          const isPop = popping && index % 4 === 0;
          return (
            <span
              key={b.id}
              className={`fudi-bubble ${b.tint === "amber" ? "fudi-bubble--amber" : ""} ${isPop ? "fudi-bubble--pop" : ""}`}
              style={
                {
                  "--size": `${b.size}px`,
                  "--left": `${b.left}%`,
                  "--duration": `${b.duration}s`,
                  "--delay": `${b.delay}s`,
                  "--drift": `${b.drift}px`,
                  "--wobble": `${b.wobble}px`,
                  "--opacity": b.opacity,
                } as React.CSSProperties
              }
            />
          );
        })}
      </div>

      <div className={`fudi-loader-center ${status === "show" || status === "exit" ? "fudi-loader-center--visible" : ""}`}>
        <LogoMark />
        <div className="fudi-loader-progress" aria-hidden="true">
          <span className={`fudi-loader-progress-bar ${status === "show" || isExiting ? "fudi-loader-progress-bar--fill" : ""} ${progressDone ? "fudi-loader-progress-bar--done" : ""}`} />
        </div>
      </div>
    </div>
  );
}
