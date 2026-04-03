import { streamObject } from "ai";
import type { LanguageModel } from "ai";
import Replicate from "replicate";
import { storyModel, fallbackStoryModel } from "@/lib/ai/providers";
import {
  storyOptionsSchema,
  generatedStorySchema,
  READING_LEVELS,
  type SSEEvent,
  type StoryPage,
} from "@/lib/types/story";

const replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN });

function sseEncode(event: SSEEvent): string {
  return `data: ${JSON.stringify(event)}\n\n`;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = storyOptionsSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Invalid options", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { readingLevel, theme, customPrompt } = parsed.data;
  const config = READING_LEVELS[readingLevel];

  const { readable, writable } = new TransformStream();
  const writer = writable.getWriter();
  const encoder = new TextEncoder();
  let writerClosed = false;

  const write = async (event: SSEEvent) => {
    if (writerClosed) return;
    try {
      await writer.write(encoder.encode(sseEncode(event)));
    } catch {
      writerClosed = true;
    }
  };

  const closeWriter = async () => {
    if (writerClosed) return;
    writerClosed = true;
    try {
      await writer.close();
    } catch {
      // already closed
    }
  };

  (async () => {
    try {
      const systemPrompt = `You are a master storyteller creating an illustrated children's story.

Reading level: ${config.label}
Target: ${config.pageCount} pages, approximately ${config.wordsPerPage} words per page.

Guidelines:
- Use vocabulary and sentence complexity appropriate for ${config.label}
- Each page should have a clear scene that can be illustrated
- Create a compelling narrative arc across all pages
- The story should have a satisfying beginning, middle, and ending

imagePrompt rules (CRITICAL — follow these exactly):
- The imagePrompt is sent directly to an AI image generator. It must be a self-contained visual scene description.
- It must describe the EXACT scene from that page's story text — the same action, same setting, same moment.
- NEVER use character names in the imagePrompt. Instead, always write out the full physical description: "a small orange fox wearing a blue knitted scarf" not "Maple".
- Repeat the COMPLETE physical appearance of every character on every page (fur/hair color, clothing, body type, distinguishing features).
- Describe: character poses, facial expressions, what they are doing with their hands/paws, spatial layout (who is where), environment details (trees, buildings, weather, time of day, lighting), key objects in the scene.
- NEVER include any text, words, letters, signs, labels, titles, speech bubbles, captions, or writing of any kind in the imagePrompt. The image must be purely visual with zero text elements.
- Write it as a single dense paragraph of visual description. Example quality: "A small orange fox wearing a blue knitted scarf sits on a mossy log in a sunlit forest clearing, paws clasped together, looking up with wide curious eyes at a tall grey owl perched on a low oak branch above, golden afternoon light filtering through green maple leaves, scattered wildflowers in purple and yellow across the foreground, no text no words no letters"

Theme: ${theme}${customPrompt ? `\nAdditional direction: ${customPrompt}` : ""}

Return a JSON object with a "title" and a "pages" array where each page has "pageNumber" (starting at 1), "text" (the story text), and "imagePrompt" (the illustration description).`;

      // Try primary model, fall back to Anthropic if it fails
      const models: { model: LanguageModel; name: string }[] = [
        { model: storyModel, name: "gemini-2.5-flash" },
        { model: fallbackStoryModel, name: "grok-4-1-fast" },
      ];

      let streamSucceeded = false;

      for (const { model, name } of models) {
        if (streamSucceeded || writerClosed) break;

        console.log(`[story] Trying ${name}...`);
        const t0 = Date.now();

        try {
          const result = streamObject({
            model,
            schema: generatedStorySchema,
            prompt: systemPrompt,
            temperature: 0.9,
          });

          let metaSent = false;
          const seenPages = new Set<number>();
          let referenceUrl: string | null = null;

          for await (const partial of result.partialObjectStream) {
            if (writerClosed) break;

            if (!metaSent && partial.title && partial.pages?.length) {
              metaSent = true;
              console.log(`[story] ${name} first token in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
              await write({
                type: "story-meta",
                title: partial.title,
                totalPages: config.pageCount,
              });
            }

            if (partial.pages) {
              for (const page of partial.pages) {
                if (writerClosed) break;
                const p = page as Partial<StoryPage>;
                if (
                  p.pageNumber &&
                  p.text &&
                  p.imagePrompt &&
                  !seenPages.has(p.pageNumber)
                ) {
                  seenPages.add(p.pageNumber);

                  console.log(`[page ${p.pageNumber}] text: ${p.text.slice(0, 80)}...`);
                  console.log(`[page ${p.pageNumber}] imagePrompt: ${p.imagePrompt.slice(0, 120)}...`);

                  await write({
                    type: "page-text",
                    pageNumber: p.pageNumber,
                    text: p.text,
                    imagePrompt: p.imagePrompt,
                  });

                  const imageUrl = await generateImage(p.imagePrompt, referenceUrl, p.text);

                  if (imageUrl) {
                    await write({
                      type: "page-image",
                      pageNumber: p.pageNumber,
                      imageUrl,
                    });

                    if (!referenceUrl) {
                      referenceUrl = imageUrl;
                      console.log("[image] Reference URL set, waiting 1s for propagation...");
                      await sleep(1000);
                    }
                  } else {
                    console.error(`[image] Page ${p.pageNumber}: all models failed`);
                  }
                }
              }
            }
          }

          console.log(`[story] ${name} completed in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
          streamSucceeded = true;
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          console.error(`[story] ${name} failed: ${msg.slice(0, 150)}`);
          // Continue to fallback model
        }
      }

      if (!streamSucceeded) {
        throw new Error("All story models failed");
      }

      await write({ type: "complete" });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Story generation failed";
      await write({ type: "error", message });
    } finally {
      await closeWriter();
    }
  })();

  return new Response(readable, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}

// ── Image generation ────────────────────────────────────────────────────────

const NO_TEXT_RULE =
  "ABSOLUTELY NO TEXT, NO WORDS, NO LETTERS, NO NUMBERS, NO WRITING, NO SIGNS, NO LABELS, NO SPEECH BUBBLES, NO CAPTIONS ANYWHERE IN THE IMAGE.";

const NEGATIVE_PROMPT =
  "text, words, letters, numbers, writing, signs, labels, captions, speech bubbles, watermarks, signatures, titles, subtitles, typography, font, alphabet, handwriting";

async function generateImage(
  imagePrompt: string,
  referenceUrl: string | null,
  storyText?: string
): Promise<string | null> {
  // No-text rule FIRST, then scene description, then context as visual direction (not quoted)
  const parts = [
    NO_TEXT_RULE,
    imagePrompt,
  ];
  if (storyText) {
    // Rephrase as visual direction — never quote the text directly or the model renders it
    parts.push(`The scene depicts: ${storyText.replace(/["']/g, "")}`);
  }
  parts.push("Style: children's book illustration, whimsical watercolor. Pure illustration only, no text.");
  const prompt = parts.join("\n\n");

  console.log(`[image] Final prompt: ${prompt.slice(0, 200)}...`);

  // Primary: flux-kontext-dev (~1.7s, purpose-built for character consistency)
  const url = await tryFluxKontext(prompt, referenceUrl);
  if (url) return url;

  // Fallback: flux-2-dev (~2.5s, multi-reference support)
  console.log("[image] flux-kontext-dev failed, trying flux-2-dev...");
  return await tryFlux2Dev(prompt, referenceUrl);
}

async function tryFluxKontext(
  prompt: string,
  referenceUrl: string | null
): Promise<string | null> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const input: Record<string, unknown> = {
        prompt,
        aspect_ratio: "4:3",
        output_format: "jpg",
      };

      if (referenceUrl) {
        input.input_image = referenceUrl;
      }

      console.log(
        `[image] flux-kontext-dev (attempt ${attempt + 1}, ref: ${referenceUrl ? "yes" : "no"})`
      );

      const t0 = Date.now();
      const output = await replicate.run("black-forest-labs/flux-kontext-dev", { input });
      console.log(`[image] flux-kontext-dev completed in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
      const url = String(output);
      if (url.startsWith("http")) return url;
      console.error("[image] flux-kontext-dev: non-URL output");
      return null;
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      if (msg.includes("429") && attempt === 0) {
        console.log("[image] flux-kontext-dev rate limited, waiting 6s...");
        await sleep(6000);
        continue;
      }
      console.error("[image] flux-kontext-dev error:", msg.slice(0, 150));
      return null;
    }
  }
  return null;
}

async function tryFlux2Dev(
  prompt: string,
  referenceUrl: string | null
): Promise<string | null> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const input: Record<string, unknown> = {
        prompt,
        aspect_ratio: "4:3",
        output_format: "jpg",
      };

      if (referenceUrl) {
        input.input_image = referenceUrl;
      }

      console.log(
        `[image] flux-2-dev (attempt ${attempt + 1}, ref: ${referenceUrl ? "yes" : "no"})`
      );

      const t0 = Date.now();
      const output = await replicate.run("black-forest-labs/flux-2-dev", { input });
      console.log(`[image] flux-2-dev completed in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
      const url = String(output);
      if (url.startsWith("http")) return url;
      console.error("[image] flux-2-dev: non-URL output");
      return null;
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      if (msg.includes("429") && attempt === 0) {
        console.log("[image] flux-2-dev rate limited, waiting 6s...");
        await sleep(6000);
        continue;
      }
      console.error("[image] flux-2-dev error:", msg.slice(0, 150));
      return null;
    }
  }
  return null;
}
