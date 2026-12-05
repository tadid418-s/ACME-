"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type ComparisonContextValue = {
  position: number;
  setPosition: (value: number) => void;
  containerRef: React.RefObject<HTMLDivElement | null>;
  isDragging: React.MutableRefObject<boolean>;
};

const ComparisonContext = React.createContext<ComparisonContextValue | null>(null);

function useComparison() {
  const context = React.useContext(ComparisonContext);
  if (!context) {
    throw new Error("Comparison components must be used within <Comparison>.");
  }
  return context;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

const Comparison = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { defaultPosition?: number }
>(({ className, children, defaultPosition = 50, ...props }, ref) => {
  const [position, setPositionState] = React.useState(defaultPosition);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const isDragging = React.useRef(false);
  const hasAnimated = React.useRef(false);

  const setPosition = React.useCallback((value: number) => {
    setPositionState(clamp(value, 0, 100));
  }, []);

  React.useImperativeHandle(ref, () => containerRef.current as HTMLDivElement);

  const updateFromClientX = React.useCallback(
    (clientX: number) => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      if (rect.width === 0) return;
      const next = ((clientX - rect.left) / rect.width) * 100;
      setPosition(next);
    },
    [setPosition],
  );

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    // Only primary button for mouse.
    if (event.pointerType === "mouse" && event.button !== 0) return;
    isDragging.current = true;
    (event.currentTarget as HTMLDivElement).setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = false;
    if ((event.currentTarget as HTMLDivElement).hasPointerCapture(event.pointerId)) {
      (event.currentTarget as HTMLDivElement).releasePointerCapture(event.pointerId);
    }
  };

  // Intro sweep animation when scrolled into view.
  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        // Sweep: 50 -> 85 -> 35 -> 50
        const steps = [50, 85, 35, 50];
        let i = 0;
        const run = () => {
          i += 1;
          if (i >= steps.length) return;
          setPositionState(steps[i]);
          window.setTimeout(run, 350);
        };
        window.setTimeout(run, 150);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <ComparisonContext.Provider value={{ position, setPosition, containerRef, isDragging }}>
      <div
        ref={containerRef}
        className={cn(
          "relative isolate w-full select-none overflow-hidden touch-none",
          className,
        )}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        {...props}
      >
        {children}
      </div>
    </ComparisonContext.Provider>
  );
});
Comparison.displayName = "Comparison";

const ComparisonItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { position: "start" | "end" }
>(({ className, children, position, style, ...props }, ref) => {
  const { position: sliderPosition } = useComparison();
  const isStart = position === "start";

  return (
    <div
      ref={ref}
      className={cn("absolute inset-0 h-full w-full", !isStart && "relative", className)}
      style={{
        ...style,
        ...(isStart
          ? { clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`, zIndex: 2 }
          : { zIndex: 1 }),
      }}
      aria-hidden={isStart ? undefined : undefined}
      {...props}
    >
      {children}
    </div>
  );
});
ComparisonItem.displayName = "ComparisonItem";

const ComparisonHandle = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, ...props }, ref) => {
  const { position, setPosition } = useComparison();

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition(position - 2);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition(position + 2);
    } else if (event.key === "Home") {
      event.preventDefault();
      setPosition(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setPosition(100);
    }
  };

  return (
    <button
      ref={ref}
      type="button"
      role="slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      aria-label={props["aria-label"] ?? "Comparison slider"}
      className={cn(
        "absolute top-0 bottom-0 z-10 flex -translate-x-1/2 cursor-ew-resize items-center justify-center p-0 text-white outline-none focus-visible:ring-2 focus-visible:ring-white/80",
        "bg-transparent border-0",
        className,
      )}
      style={{ left: `${position}%` }}
      onKeyDown={handleKeyDown}
      {...props}
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/90 shadow-[0_0_0_1px_rgba(0,0,0,0.25)]" />
      <span
        aria-hidden="true"
        className="relative z-10 flex size-10 items-center justify-center rounded-full border border-white/80 bg-black/35 text-white shadow-lg backdrop-blur-sm"
      >
        {children ?? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="14 7 9 12 14 17" />
            <polyline points="10 7 15 12 10 17" />
          </svg>
        )}
      </span>
    </button>
  );
});
ComparisonHandle.displayName = "ComparisonHandle";

export { Comparison, ComparisonItem, ComparisonHandle };
