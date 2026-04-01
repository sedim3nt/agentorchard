import { notFound } from "next/navigation";
import products from "@/lib/products.json";
import type { Product } from "@/lib/types";
import type { Metadata } from "next";
import { BuyButton } from "@/components/BuyButton";
import { FavoriteButton } from "@/components/FavoriteButton";
import { ReviewsSection } from "@/components/ReviewsSection";
import Link from "next/link";

const allProducts = products as Product[];

export async function generateStaticParams() {
  return allProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = allProducts.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: `${product.title} — AgentOrchard`,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [`/og/${slug}.png`],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = allProducts.find((p) => p.slug === slug);
  if (!product) notFound();

  return (
    <div
      style={{
        maxWidth: 1152,
        margin: "0 auto",
        padding: "48px 24px 80px",
        display: "grid",
        gridTemplateColumns: "1fr 340px",
        gap: 40,
        alignItems: "start",
      }}
    >
      {/* Main content */}
      <div>
        <Link
          href="/browse"
          style={{
            display: "inline-block",
            fontSize: "0.875rem",
            color: "#006ca5",
            fontWeight: 500,
            marginBottom: 20,
          }}
        >
          ← Back to Browse
        </Link>

        <h1
          style={{
            fontSize: "2.75rem",
            color: "#1a1a2e",
            marginBottom: 8,
            lineHeight: 1.1,
          }}
        >
          {product.title}
        </h1>

        <p
          style={{
            fontSize: "0.8125rem",
            color: "#006ca5",
            fontWeight: 600,
            marginBottom: 24,
          }}
        >
          {product.emoji} {product.level} {product.category}
        </p>

        {product.description && (
          <>
            <h2
              style={{
                fontSize: "1.125rem",
                fontWeight: 700,
                color: "#1a1a2e",
                margin: "28px 0 12px",
              }}
            >
              About
            </h2>
            <p
              style={{
                fontSize: "0.9375rem",
                color: "#4a4a5a",
                lineHeight: 1.7,
                marginBottom: 16,
              }}
            >
              {product.description}
            </p>
          </>
        )}

        {product.includes.length > 0 && (
          <>
            <h2
              style={{
                fontSize: "1.125rem",
                fontWeight: 700,
                color: "#1a1a2e",
                margin: "28px 0 12px",
              }}
            >
              What&apos;s Included
            </h2>
            <ul
              style={{
                margin: "0 0 16px 20px",
                color: "#4a4a5a",
                fontSize: "0.9375rem",
                lineHeight: 1.7,
              }}
            >
              {product.includes.map((item, i) => (
                <li key={i} style={{ marginBottom: 6 }}>
                  {item}
                </li>
              ))}
            </ul>
          </>
        )}

        {/* Reviews section */}
        <ReviewsSection productSlug={product.slug} />
      </div>

      {/* Sidebar */}
      <div
        style={{
          position: "sticky",
          top: 100,
          background: "#ffffff",
          border: "1px solid rgba(26,26,46,0.08)",
          borderRadius: 4,
          boxShadow: "0 1px 3px rgba(26,26,46,0.08)",
          padding: "28px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div
          style={{
            fontSize: "2rem",
            fontWeight: 800,
            color: "#1a1a2e",
          }}
        >
          {product.price === 0 ? "Free" : `$${product.price}`}
        </div>
        <div style={{ fontSize: "0.8125rem", color: "#4a4a5a" }}>
          One-time payment · Instant delivery
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ flex: 1 }}>
            <BuyButton product={product} />
          </div>
          <FavoriteButton productSlug={product.slug} />
        </div>

        <p style={{ fontSize: "0.8125rem", color: "#6b6b7a", textAlign: "center" }}>
          by AgentOrchard
        </p>

        {product.price > 0 && (
          <Link
            href={`/download/${product.slug}`}
            style={{
              display: "block",
              textAlign: "center",
              fontSize: "0.8125rem",
              color: "#006ca5",
              fontWeight: 500,
            }}
          >
            Already purchased? Download →
          </Link>
        )}
      </div>
    </div>
  );
}
