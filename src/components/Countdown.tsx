import { useEffect, useState } from "react";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

type CountdownProps = {
  target: Date;
  /** Shown in place of the countdown once the target moment has passed. */
  endedText: string;
};

/**
 * Live days / hours / minutes / seconds countdown, ticking on each whole second.
 * Screen readers can read the remaining time, but it isn't announced every tick.
 */
export default function Countdown({ target, endedText }: CountdownProps) {
  const [now, setNow] = useState(() => Date.now());
  // Rounded up, so it reads 00 00 00 00 only at the exact moment.
  const totalSeconds = Math.max(0, Math.ceil((target.getTime() - now) / SECOND));
  const ended = totalSeconds === 0;

  useEffect(() => {
    if (ended) return;
    // Wake on the next whole second, so ticks stay in step with the clock.
    const timer = window.setTimeout(() => setNow(Date.now()), SECOND - (Date.now() % SECOND));
    return () => window.clearTimeout(timer);
  }, [now, ended]);

  if (ended) {
    return (
      <p className="text-3xl font-bold tracking-[0.12em] text-burgundy uppercase">{endedText}</p>
    );
  }

  const ms = totalSeconds * SECOND;
  const parts = [
    { value: Math.floor(ms / DAY), unit: "Days", spoken: "days" },
    { value: Math.floor((ms % DAY) / HOUR), unit: "Hours", spoken: "hours" },
    { value: Math.floor((ms % HOUR) / MINUTE), unit: "Mins", spoken: "minutes" },
    { value: Math.floor((ms % MINUTE) / SECOND), unit: "Secs", spoken: "seconds" },
  ];

  return (
    <div role="timer" aria-label="Countdown to the wedding" className="font-text">
      <p className="sr-only">
        {parts.map((p) => `${p.value} ${p.spoken}`).join(", ")} to go
      </p>
      {/* Spread across the full width of the section. */}
      <div aria-hidden="true" className="flex justify-between">
        {parts.map(({ value, unit }) => (
          <div key={unit} className="flex flex-col items-center">
            <span className="text-5xl leading-none text-burgundy lining-nums tabular-nums xl:text-6xl">
              {String(value).padStart(2, "0")}
            </span>
            <span className="mt-2 text-xs tracking-[0.2em] text-dark-brown/70 uppercase">{unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
