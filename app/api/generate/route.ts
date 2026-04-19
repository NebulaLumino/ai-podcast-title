import { NextRequest, NextResponse } from "next/server";
import type OpenAI from "openai";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const OpenAI = (await import("openai")).default;
    const { topic, guest, tone, episodeNum, duration } = await req.json();
    const fields = Object.entries({ topic, guest, tone, episodeNum, duration })
      .filter(([, v]) => v?.trim())
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");

    const prompt = `You are an expert podcast copywriter. Given the following podcast episode details, generate:

1. **Episode Title Options** (3-5 creative, click-worthy titles)
2. **Opening Hook** (a compelling 2-3 sentence hook to start the episode that grabs listeners in the first 30 seconds)
3. **Timestamped Segment Preview** (brief outline of key segments)

Rules:
- Titles should be SEO-friendly, curiosity-driven, and under 60 characters
- The hook should create urgency and promise value
- Match the specified tone: ${tone || "Engaging & Curiosity-Driven"}

Episode Details:
${fields}

Output in clean markdown format with clear headers.`;

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
      max_tokens: 800,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
