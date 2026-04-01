import { NextResponse } from "next/server";
import products from "@/lib/products.json";
import type { Product } from "@/lib/types";

const allProducts = products as Product[];

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const product = allProducts.find((p) => p.slug === slug);

  if (!product) {
    return new NextResponse("Not found", { status: 404 });
  }

  // Return a simple SVG as OG image
  const svg = `
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#f6f7f8"/>
      <rect x="0" y="0" width="1200" height="8" fill="#006ca5"/>
      
      <text x="80" y="100" font-family="Georgia, serif" font-size="28" fill="#6b6b7a">
        Agent Orchard
      </text>
      
      <text x="80" y="240" font-family="Georgia, serif" font-size="56" font-weight="bold" fill="#1a1a2e">
        ${product.title.length > 36 ? product.title.slice(0, 36) + "..." : product.title}
      </text>
      
      <text x="80" y="310" font-family="Georgia, serif" font-size="28" fill="#006ca5">
        ${product.category} · ${product.level}
      </text>
      
      <text x="80" y="430" font-family="Georgia, serif" font-size="32" fill="#4a4a5a">
        ${product.description ? product.description.slice(0, 80) + (product.description.length > 80 ? "..." : "") : ""}
      </text>
      
      <rect x="80" y="520" width="200" height="56" rx="4" fill="#006ca5"/>
      <text x="180" y="556" text-anchor="middle" font-family="Georgia, serif" font-size="24" font-weight="bold" fill="white">
        ${product.price === 0 ? "Free" : "$" + product.price}
      </text>
      
      <text x="1120" y="570" text-anchor="end" font-family="Georgia, serif" font-size="22" fill="#6b6b7a">
        agentorchard.dev
      </text>
    </svg>
  `;

  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
