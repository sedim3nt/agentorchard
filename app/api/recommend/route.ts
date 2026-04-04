import { NextRequest, NextResponse } from "next/server";
import products from "@/lib/products.json";

export async function POST(req: NextRequest) {
  const { answers } = await req.json();

  if (!answers || typeof answers !== "object") {
    return NextResponse.json({ error: "Invalid answers" }, { status: 400 });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Missing API key" }, { status: 500 });
  }

  // Build a catalog summary for the prompt (title, slug, category, price, description snippet)
  const nonServiceProducts = (products as Array<{
    slug: string;
    title: string;
    category: string;
    level: string;
    price: number;
    description: string;
  }>).filter((p) => p.category !== "Services");

  const catalog = nonServiceProducts
    .map(
      (p) =>
        `- ${p.title} (${p.slug}) | ${p.category} | ${p.level} | $${p.price} | ${p.description.slice(0, 150).replace(/\n/g, " ")}...`
    )
    .join("\n");

  const prompt = `You are an AI agent product advisor for AgentOrchard, a marketplace for AI agent personas, skills, and guides built on OpenClaw.

A visitor has answered 5 questions about their needs:
1. Primary challenge: ${answers.challenge || "not specified"}
2. Current tools they use: ${answers.tools || "not specified"}
3. Team size: ${answers.teamSize || "not specified"}
4. Monthly budget for AI tools: ${answers.budget || "not specified"}
5. Technical comfort level (0-10): ${answers.technical || "not specified"}

Here is the full product catalog:
${catalog}

Based on their answers, recommend the TOP 3 most relevant products from the catalog above. 

Respond ONLY with valid JSON in this exact format, no other text:
{
  "recommendations": [
    {
      "slug": "exact-product-slug",
      "title": "Product Title",
      "reasoning": "2-3 sentences explaining why this is the right fit for their specific situation"
    },
    {
      "slug": "exact-product-slug",
      "title": "Product Title", 
      "reasoning": "2-3 sentences explaining why this is the right fit for their specific situation"
    },
    {
      "slug": "exact-product-slug",
      "title": "Product Title",
      "reasoning": "2-3 sentences explaining why this is the right fit for their specific situation"
    }
  ]
}`;

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://agentorchard.com",
      "X-Title": "AgentOrchard Matchmaker",
    },
    body: JSON.stringify({
      model: "anthropic/claude-haiku-4",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 800,
      temperature: 0.3,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    console.error("OpenRouter error:", err);
    return NextResponse.json({ error: "AI service error" }, { status: 502 });
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content || "";

  let parsed;
  try {
    // Extract JSON from response (in case there's any surrounding text)
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("No JSON found");
    parsed = JSON.parse(jsonMatch[0]);
  } catch {
    console.error("Failed to parse AI response:", content);
    return NextResponse.json({ error: "Failed to parse recommendations" }, { status: 500 });
  }

  // Enrich recommendations with product data
  const enriched = (parsed.recommendations || []).map((rec: { slug: string; title: string; reasoning: string }) => {
    const product = nonServiceProducts.find((p) => p.slug === rec.slug);
    return {
      slug: rec.slug,
      title: rec.title || product?.title || rec.slug,
      category: product?.category || "",
      price: product?.price ?? 0,
      reasoning: rec.reasoning,
    };
  });

  return NextResponse.json({ recommendations: enriched });
}
