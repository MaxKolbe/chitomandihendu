import { useEffect, useRef, useState, type ReactNode } from "react";
import Carousel from "@/components/Carousel";
import Logo from "@/components/Logo";
import Menu from "@/components/Menu";
import SectionNav from "@/components/SectionNav";
import { CAROUSEL_INTERVAL, carouselPhotos } from "@/config/carousel";
import { sectionIds, sections } from "@/config/sections";
import { useActiveSection } from "@/hooks/useActiveSection";

/** Height of the narrow-layout sticky header (Tailwind h-14). */
const HEADER_HEIGHT_PX = 56;

/**
 * Responsive page frame (setup.md §6).
 * Wide: a sticky carousel panel (~60%) beside the scrolling content (~40%). The logo
 * floats at the carousel's top right, level with the hamburger.
 * Narrow: sticky header (logo on the right), then the carousel in normal flow,
 * then the content. The section nav appears once the carousel has scrolled away.
 */
export default function SiteShell({ children }: { children: ReactNode }) {
  const [active, select] = useActiveSection(sectionIds);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [pastCarousel, setPastCarousel] = useState(false);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPastCarousel(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { rootMargin: `-${HEADER_HEIGHT_PX}px 0px 0px 0px` },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Deep links (/#gallery): the sections don't exist until React renders, so jump
  // once on mount, then again after the web fonts load and change text heights.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const jump = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    jump();
    document.fonts?.ready.then(jump);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-16 focus:z-50 focus:rounded-sm focus:bg-ivory focus:px-4 focus:py-2 wide:focus:top-7 wide:focus:left-20"
      >
        Skip to content
      </a>

      <Menu sections={sections} active={active} onSelect={select} />

      <header className="sticky top-0 z-40 h-14 border-b border-blush bg-ivory wide:hidden">
        <div className="flex h-full items-center justify-end px-3">
          <Logo className="size-12" />
        </div>
        <SectionNav sections={sections} active={active} onSelect={select} visible={pastCarousel} />
      </header>

      <div className="wide:grid wide:grid-cols-[60fr_40fr]">
        <div
          ref={carouselRef}
          className="aspect-4/5 max-h-[calc(100svh-3.5rem)] w-full wide:sticky wide:top-0 wide:h-dvh wide:max-h-none wide:self-start wide:aspect-auto"
        >
          <Carousel
            photos={carouselPhotos}
            interval={CAROUSEL_INTERVAL}
            label="Photos of Chitom & Ihendu"
          >
            {/* Wide only: centred on the hamburger's row (top-6 + half its 48px = 48px). */}
            <div className="absolute top-4 right-6 hidden rounded-full bg-ivory/90 p-1.5 shadow-sm backdrop-blur-sm wide:block">
              <Logo className="size-13" />
            </div>

            {/* pb clears the dot indicators along the bottom edge. */}
            <div className="absolute inset-x-0 bottom-0 px-6 pb-12 text-white sm:px-10 wide:px-12 wide:pb-16">
              <h1 className="font-heading text-4xl drop-shadow-sm sm:text-6xl wide:text-7xl [@media(max-height:30rem)]:text-4xl">
                Chitom &amp; Ihendu
              </h1>
              <p className="mt-3 max-w-md text-lg leading-snug text-white/90 drop-shadow-sm wide:text-xl [@media(max-height:30rem)]:mt-1 [@media(max-height:30rem)]:max-w-xl [@media(max-height:30rem)]:text-base">
                We're honoured to celebrate our big day with you. Help us capture every
                moment with Joy.
              </p>
            </div>
          </Carousel>
        </div>

        <main id="main" tabIndex={-1} className="min-w-0 outline-none">
          {children}
        </main>
      </div>
    </>
  );
}
