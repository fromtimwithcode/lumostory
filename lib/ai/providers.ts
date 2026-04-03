import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { createGoogleGenerativeAI } from "@ai-sdk/google";

// Primary: Gemini 2.5 Flash — ~213 t/s, 0.56s TTFT, great structured JSON
const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

export const storyModel = google("gemini-2.5-flash");

// Fallback: Grok 4.1 Fast — ~118 t/s, 0.53s TTFT, reliable structured output
const xai = createOpenAICompatible({
  name: "xai",
  baseURL: "https://api.x.ai/v1",
  apiKey: process.env.XAI_API_KEY,
  supportsStructuredOutputs: true,
});

export const fallbackStoryModel = xai("grok-4-1-fast-non-reasoning");
