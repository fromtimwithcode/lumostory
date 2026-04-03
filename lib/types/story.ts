import { z } from "zod/v4";

// ── Reading Levels ──────────────────────────────────────────────────────────

export const READING_LEVELS = {
  "3-5": { label: "Ages 3–5", pageCount: 5, wordsPerPage: 30 },
  "6-8": { label: "Ages 6–8", pageCount: 7, wordsPerPage: 60 },
  "9-12": { label: "Ages 9–12", pageCount: 8, wordsPerPage: 100 },
  "13-17": { label: "Ages 13–17", pageCount: 10, wordsPerPage: 150 },
  "18+": { label: "Adults", pageCount: 10, wordsPerPage: 200 },
} as const;

export type ReadingLevel = keyof typeof READING_LEVELS;

// ── Themes ──────────────────────────────────────────────────────────────────

export const STORY_THEMES = [
  "Adventure",
  "Friendship",
  "Mystery",
  "Fantasy",
  "Space",
  "Animals",
  "Fairy Tale",
  "Silly & Funny",
  "Bedtime & Calm",
  "Superheroes",
] as const;

export type StoryTheme = (typeof STORY_THEMES)[number];

// ── Zod Schemas ─────────────────────────────────────────────────────────────

export const storyOptionsSchema = z.object({
  readingLevel: z.enum(
    Object.keys(READING_LEVELS) as [ReadingLevel, ...ReadingLevel[]]
  ),
  theme: z.enum(STORY_THEMES as unknown as [string, ...string[]]),
  customPrompt: z.string().max(500).optional(),
});

export type StoryOptions = z.infer<typeof storyOptionsSchema>;

export const storyPageSchema = z.object({
  pageNumber: z.number(),
  text: z.string(),
  imagePrompt: z.string(),
});

export const generatedStorySchema = z.object({
  title: z.string(),
  pages: z.array(storyPageSchema),
});

export type GeneratedStory = z.infer<typeof generatedStorySchema>;
export type StoryPage = z.infer<typeof storyPageSchema>;

// ── SSE Events ──────────────────────────────────────────────────────────────

export type SSEEvent =
  | { type: "story-meta"; title: string; totalPages: number }
  | { type: "page-text"; pageNumber: number; text: string; imagePrompt: string }
  | { type: "page-image"; pageNumber: number; imageUrl: string }
  | { type: "complete" }
  | { type: "error"; message: string };

// ── Client State ────────────────────────────────────────────────────────────

export interface ClientPage {
  pageNumber: number;
  text: string;
  imagePrompt: string;
  imageUrl: string | null;
  imageLoading: boolean;
  audioUrl: string | null;
}

export type GenerationStatus = "idle" | "generating" | "complete" | "error";

export interface ClientStoryState {
  status: GenerationStatus;
  title: string | null;
  totalPages: number;
  pages: ClientPage[];
  error: string | null;
}

export const initialStoryState: ClientStoryState = {
  status: "idle",
  title: null,
  totalPages: 0,
  pages: [],
  error: null,
};
