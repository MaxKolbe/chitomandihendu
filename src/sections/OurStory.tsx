import { storyEntries } from "@/config/story";

/** Our Story content (setup.md §9.2). The text lives in config/story.ts. */
export default function OurStory() {
  return (
    <div className="space-y-10">
      {storyEntries.map(({ heading, body }) => (
        <article key={heading}>
          <h3 className="font-text text-sm font-bold tracking-[0.2em] text-burgundy uppercase">
            {heading}
          </h3>
          <p className="mt-3 max-w-prose text-lg leading-relaxed wide:text-xl">{body}</p>
        </article>
      ))}
    </div>
  );
}
