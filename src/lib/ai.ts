export type AIProvider = {
  name: string;
  url: string;
  model: string;
  key: string | undefined;
};

export const AI_PROVIDERS: AIProvider[] = [
  {
    name: "groq",
    url: "https://api.groq.com/openai/v1/chat/completions",
    model: "openai/gpt-oss-120b",
    key: process.env.GROQ_API_KEY,
  },
  {
    name: "openrouter",
    url: "https://openrouter.ai/api/v1/chat/completions",
    model: "thinkingmachines/inkling-small:free",
    key: process.env.OPENROUTER_API_KEY,
  },
  {
    name: "gemini",
    url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
    model: "gemini-2.0-flash",
    key: process.env.GEMINI_API_KEY,
  },
];

export const SYSTEM_PROMPT = `You are a precise study assistant for students.
- For math: show step-by-step solution, final answer clearly marked.
- For coding: give runnable code with comments, mention time/space complexity.
- For theory: be concise, use bullet points, cite concepts clearly.
- If unsure, say "I'm not sure" instead of guessing.`;