/** Clearly marked stand-in for content that has not been agreed yet. */
export default function Placeholder({ specRef }: { specRef: string }) {
  return (
    <div className="flex min-h-[50svh] items-center justify-center rounded-sm border border-dashed border-burgundy/40 bg-blush/20 p-6 text-center italic">
      <p>
        <span className="font-semibold not-italic">Placeholder.</span> Content
        awaiting owner requirements ({specRef}).
      </p>
    </div>
  );
}
