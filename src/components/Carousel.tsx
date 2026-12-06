import { useEffect, useRef, useState, type ReactNode } from "react";
import type { CarouselPhoto } from "@/config/carousel";

type CarouselProps = {
  photos: readonly CarouselPhoto[];
  interval: number;
  label: string;
  /** Overlay content (title text, logo). Rendered inside the swipe area. */
  children?: ReactNode;
};

const SWIPE_THRESHOLD = 40;

/**
 * Crossfading photo carousel. It advances on a timer indefinitely, with no pause
 * control (owner decision, setup.md §6.3). Under reduced motion, slides swap
 * without the fade. Fills its parent, so the parent sets the size.
 */
export default function Carousel({ photos, interval, label, children }: CarouselProps) {
  const count = photos.length;
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState<readonly boolean[]>(() => photos.map(() => false));
  const swipeStart = useRef<number | null>(null);

  const next = (index + 1) % count;
  const go = (i: number) => setIndex((i + count) % count);

  // Advance only once the next photo has loaded, so a slow connection never fades to blank.
  useEffect(() => {
    if (!loaded[next]) return;
    const timer = window.setTimeout(() => setIndex(next), interval);
    return () => window.clearTimeout(timer);
  }, [index, next, loaded, interval]);

  const markLoaded = (i: number) =>
    setLoaded((prev) => (prev[i] ? prev : prev.with(i, true)));

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="relative h-full w-full touch-pan-y overflow-hidden bg-blush/40 select-none"
      onPointerDown={(e) => {
        swipeStart.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (swipeStart.current === null) return;
        const dx = e.clientX - swipeStart.current;
        swipeStart.current = null;
        if (Math.abs(dx) > SWIPE_THRESHOLD) go(index + (dx < 0 ? 1 : -1));
      }}
      onPointerCancel={() => {
        swipeStart.current = null;
      }}
    >
      {photos.map((photo, i) => {
        // The first photo loads at high priority. The rest wait until it has loaded.
        const shouldRender = i === 0 || i === index || loaded[0];
        if (!shouldRender) return null;
        const isActive = i === index;
        return (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            aria-hidden={!isActive}
            draggable={false}
            decoding="async"
            loading={i === 0 ? "eager" : undefined}
            fetchPriority={i === 0 ? "high" : "low"}
            onLoad={() => markLoaded(i)}
            style={{ objectPosition: photo.position }}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1200 ease-in-out motion-reduce:transition-none ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          />
        );
      })}

      {/* Bottom shade keeps the overlay text and controls readable on light photos. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-dark-brown/75 via-dark-brown/30 to-transparent" />

      {children}

      <ArrowButton direction="previous" onClick={() => go(index - 1)} />
      <ArrowButton direction="next" onClick={() => go(index + 1)} />

      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show photo ${i + 1} of ${count}`}
            aria-current={i === index ? "true" : undefined}
            className="group grid size-7 place-items-center rounded-full"
          >
            <span
              className={`block size-2 rounded-full border border-ivory transition-colors ${
                i === index ? "bg-ivory" : "bg-transparent group-hover:bg-ivory/50"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function ArrowButton({
  direction,
  onClick,
}: {
  direction: "previous" | "next";
  onClick: () => void;
}) {
  const isNext = direction === "next";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isNext ? "Next photo" : "Previous photo"}
      className={`absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full [@media(max-height:30rem)]:hidden bg-ivory/25 text-ivory backdrop-blur-sm transition-colors hover:bg-ivory/45 ${
        isNext ? "right-3" : "left-3"
      }`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current stroke-[1.5]">
        <path d={isNext ? "M9 5l7 7-7 7" : "M15 5l-7 7 7 7"} />
      </svg>
    </button>
  );
}
