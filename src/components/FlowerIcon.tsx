const PETAL_ANGLES = [0, 72, 144, 216, 288];

/** Simple five-petal flower, drawn in the current text colour. Decorative only. */
export default function FlowerIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <g fill="currentColor">
        {PETAL_ANGLES.map((angle) => (
          <ellipse key={angle} cx="12" cy="6.6" rx="3.3" ry="5" transform={`rotate(${angle} 12 12)`} />
        ))}
      </g>
      <circle cx="12" cy="12" r="2.4" className="fill-ivory" />
    </svg>
  );
}
