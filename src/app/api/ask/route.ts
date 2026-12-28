import { NextRequest, NextResponse } from "next/server";
import { AI_PROVIDERS, SYSTEM_PROMPT } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const { question, context } = await req.json();

    if (!question || typeof question !== "string") {
      return NextResponse.json({ error: "Question is required" }, { status: 400 });
    }

    const userMessage = context
      ? `Context:\n${context}\n\nQuestion: ${question}`
      : question;

    for (const provider of AI_PROVIDERS) {
      if (!provider.key) continue;

      try {
        const res = await fetch(provider.url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${provider.key}`,
          },
          body: JSON.stringify({
            model: provider.model,
            messages: [
              { role: "system", content: SYSTEM_PROMPT },
              { role: "user", content: userMessage },
            ],
            temperature: 0.2,
          }),
        });

        if (!res.ok) continue;

        const data = await res.json();
        const answer = data?.choices?.[0]?.message?.content;

        if (answer) {
          return NextResponse.json({ answer, model: provider.name });
        }
      } catch {
        continue;
      }
    }

    return NextResponse.json(
      { answer: "AI is busy right now, please try again in a moment." },
      { status: 503 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}