import { NextResponse } from "next/server";
import { AI_PROVIDERS } from "@/lib/ai";

export async function GET() {
  const status = AI_PROVIDERS.map((p) => ({
    name: p.name,
    model: p.model,
    keyConfigured: Boolean(p.key),
  }));

  return NextResponse.json({
    message: "API test endpoint",
    providers: status,
    envCheck: {
      supabase: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
      livekit: Boolean(process.env.NEXT_PUBLIC_LIVEKIT_URL),
    },
  });
}