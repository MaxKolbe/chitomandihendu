export type StoryEntry = {
  /** Small heading, e.g. a chapter title or, for a Q&A, the question. */
  heading: string;
  /** The paragraph under it, e.g. the story text or the answer. */
  body: string;
};

/**
 * Our Story content (setup.md §9.2), shown in this order.
 *
 * PLACEHOLDER: lorem ipsum until the real story arrives. Replace the text below.
 * For a Q&A, copy the entry once per question (question → heading, answer → body).
 */
export const storyEntries: readonly StoryEntry[] = [
  {
    heading: "Lorem ipsum dolor sit amet",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
];
