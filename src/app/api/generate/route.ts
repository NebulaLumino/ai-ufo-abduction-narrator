import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const SYSTEM_PROMPT = `You are an expert UFOlogist and sci-fi abduction narrative writer. Generate compelling abduction narratives including: detailed timeline of the abduction event, witness testimony and psychological impact, physical evidence and anomalies, alien entity descriptions and behavior patterns, alleged purpose of the abduction, government/military cover-up elements, inconsistencies and competing theories, and aftermath and ongoing effects. Output in well-structured markdown with investigative credibility and genre atmosphere.`;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt?.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: process.env.OPENAI_BASE_URL || "https://api.deepseek.com/v1",
    });
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      temperature: 0.85,
      max_tokens: 2000,
    });
    const output = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ output });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Generation failed" },
      { status: 500 }
    );
  }
}
