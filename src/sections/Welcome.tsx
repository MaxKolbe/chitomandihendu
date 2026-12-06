import Countdown from "@/components/Countdown";
import { WEDDING_DATE_LABEL, WEDDING_START } from "@/config/wedding";

/** Welcome section content (setup.md §9.1). The heading comes from Section. */
export default function Welcome() {
  return (
    <div className="space-y-10">
      <p className="max-w-prose text-lg leading-relaxed wide:text-xl">
        By God's grace, two hearts have found their home in each other. We invite you to
        celebrate with us as we begin this beautiful journey together.
      </p>

      <p className="text-lg font-bold tracking-[0.2em] text-burgundy uppercase lining-nums">
        <time dateTime={WEDDING_START.toISOString()}>{WEDDING_DATE_LABEL}</time>
      </p>

      <Countdown target={WEDDING_START} endedText="IT'S HAPPENING NOW!" />

      <a
        href="#our-story"
        className="group inline-flex items-center gap-2 text-base tracking-[0.2em] text-burgundy uppercase transition-colors hover:text-olive"
      >
        Discover our story
        <span aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-y-0.5">
          &#9662;
        </span>
      </a>
    </div>
  );
}
