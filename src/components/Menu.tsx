import { useRef, useState } from "react";
import type { SiteSection } from "@/config/sections";

type MenuProps = {
  sections: readonly SiteSection[];
  active: string;
  onSelect: (id: string) => void;
};

/**
 * Hamburger button (top-left, always visible) and the slide-in navigation panel.
 * The native modal <dialog> provides the focus trap, Esc to close, an inert page
 * behind it, and focus returning to the button when it closes.
 */
export default function Menu({ sections, active, onSelect }: MenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const openMenu = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };
  const closeMenu = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={openMenu}
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="site-menu"
        className="fixed top-2 left-3 z-50 grid size-10 place-items-center rounded-full bg-ivory/90 text-burgundy shadow-sm backdrop-blur-sm transition-colors hover:bg-ivory wide:top-6 wide:left-6 wide:size-12"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current stroke-[1.5]">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      <dialog
        id="site-menu"
        ref={dialogRef}
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // A click on the backdrop lands on the <dialog> itself.
          if (e.target === e.currentTarget) closeMenu();
        }}
        className="m-0 h-dvh max-h-none w-[min(22rem,85vw)] max-w-none bg-ivory p-0 text-dark-brown shadow-xl transition-transform duration-300 ease-out backdrop:bg-dark-brown/50 motion-reduce:transition-none starting:open:-translate-x-full"
      >
        <div className="flex h-full flex-col overflow-y-auto px-8 py-6">
          <div className="mb-10 flex items-start justify-between gap-4">
            <p className="pt-1 font-heading text-4xl text-burgundy">Chitom &amp; Ihendu</p>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="grid size-10 shrink-0 place-items-center rounded-full text-burgundy transition-colors hover:bg-blush/50"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current stroke-[1.5]">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav aria-label="Sections">
            <ul className="space-y-1">
              {sections.map(({ id, label }) => {
                const isActive = id === active;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => {
                        onSelect(id);
                        closeMenu();
                      }}
                      className={`block border-l-2 py-2 pl-4 text-2xl transition-colors ${
                        isActive
                          ? "border-olive font-semibold text-olive"
                          : "border-transparent hover:border-blush hover:text-burgundy"
                      }`}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </dialog>
    </>
  );
}
