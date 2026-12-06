import logo from "@/assets/images/wedding-logo-01.png";

/**
 * The C&I monogram. The source file has about 20% empty margin on each side,
 * so the image is enlarged inside a clipped box to crop the margin away.
 * The parent sets the size through className.
 */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`relative block overflow-hidden ${className}`}>
      <img
        src={logo}
        alt="Chitom & Ihendu monogram"
        width={2000}
        height={2000}
        className="absolute top-1/2 left-1/2 w-[165%] max-w-none -translate-x-1/2 -translate-y-1/2"
      />
    </span>
  );
}
