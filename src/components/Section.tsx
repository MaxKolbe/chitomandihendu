import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  label: string;
  children: ReactNode;
};

/** Anchor target for one page section, with its heading. */
export default function Section({ id, label, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="px-6 py-14 sm:px-10 wide:px-12 wide:py-16"
    >
      <h2 id={headingId} className="mb-8 text-5xl text-burgundy sm:text-6xl">
        {label}
      </h2>
      {children}
    </section>
  );
}
