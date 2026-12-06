import { useEffect, useRef } from "react";
import type { SiteSection } from "@/config/sections";

type SectionNavProps = {
  sections: readonly SiteSection[];
  active: string;
  onSelect: (id: string) => void;
  /** Shown only once the visitor has scrolled past the carousel. */
  visible: boolean;
};

/**
 * Horizontally scrolling section links that sit under the sticky header (narrow layout).
 * Positioned absolutely, so showing and hiding them causes no layout shift.
 */
export default function SectionNav({ sections, active, onSelect, visible }: SectionNavProps) {
  const listRef = useRef<HTMLUListElement>(null);

  // Keep the active link centred in the strip. This scrolls the strip only, never the page.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>(`[data-section="${active}"]`);
    if (!list || !link) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({
      left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [active]);

  return (
    <nav
      aria-label="Sections"
      className={`absolute inset-x-0 top-full border-b border-blush bg-ivory transition-[opacity,translate,visibility] duration-300 motion-reduce:transition-none ${
        visible ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
      }`}
    >
      <ul
        ref={listRef}
        className="relative flex gap-1 overflow-x-auto px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {sections.map(({ id, label }) => {
          const isActive = id === active;
          return (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                data-section={id}
                aria-current={isActive ? "location" : undefined}
                onClick={() => onSelect(id)}
                className={`block border-b-2 px-3 py-2.5 text-base whitespace-nowrap transition-colors ${
                  isActive
                    ? "border-olive font-semibold text-olive"
                    : "border-transparent hover:text-burgundy"
                }`}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
