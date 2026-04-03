import { HumeClient } from "hume";
import { z } from "zod/v4";

const audioRequestSchema = z.object({
  text: z.string().min(1).max(5000),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = audioRequestSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { error: "Invalid request", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { text } = parsed.data;

  try {
    const client = new HumeClient({ apiKey: process.env.HUME_API_KEY! });

    const result = await client.tts.synthesizeJson({
      utterances: [
        {
          text,
          description:
            "A warm, gentle storytelling voice — expressive, soothing, with a sense of wonder. Perfect for reading bedtime stories to children.",
        },
      ],
    });

    const generation = result.generations?.[0];
    if (!generation?.audio) {
      return Response.json(
        { error: "No audio generated" },
        { status: 500 }
      );
    }

    return Response.json({
      audio: generation.audio,
      duration: generation.duration,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Audio generation failed";
    return Response.json({ error: message }, { status: 500 });
  }
}
