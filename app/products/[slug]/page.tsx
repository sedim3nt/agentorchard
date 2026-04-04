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
            <div
              style={{
                fontSize: "0.9375rem",
                color: "#4a4a5a",
                lineHeight: 1.7,
                marginBottom: 16,
              }}
            >
              {product.description.split("\n\n").map((para, i) => (
                <p key={i} style={{ marginBottom: 12 }}>{para}</p>
              ))}
            </div>
          </>
        )}

        {product.coreCapabilities && product.coreCapabilities.length > 0 && (
          <>
            <h2
              style={{
                fontSize: "1.125rem",
                fontWeight: 700,
                color: "#1a1a2e",
                margin: "28px 0 12px",
              }}
            >
              Core Capabilities
            </h2>
            <ul
              style={{
                margin: "0 0 16px 20px",
                color: "#4a4a5a",
                fontSize: "0.9375rem",
                lineHeight: 1.7,
                columns: 2,
                columnGap: 32,
              }}
            >
              {product.coreCapabilities.map((cap, i) => (
                <li key={i} style={{ marginBottom: 6, breakInside: "avoid" }}>
                  {cap}
                </li>
              ))}
            </ul>
          </>
        )}

        {product.whatMakesThisDifferent && (
          <>
            <h2
              style={{
                fontSize: "1.125rem",
                fontWeight: 700,
                color: "#1a1a2e",
                margin: "28px 0 12px",
              }}
            >
              What Makes This Different
            </h2>
            <div
              style={{
                fontSize: "0.9375rem",
                color: "#4a4a5a",
                lineHeight: 1.7,
                marginBottom: 16,
              }}
            >
              {product.whatMakesThisDifferent.split("\n\n").map((para, i) => (
                <p key={i} style={{ marginBottom: 12 }}>{para}</p>
              ))}
            </div>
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

        {product.versionHistory && product.versionHistory.length > 0 && (
          <>
            <h2
              style={{
                fontSize: "1.125rem",
                fontWeight: 700,
                color: "#1a1a2e",
                margin: "28px 0 12px",
              }}
            >
              Version History
            </h2>
            <div style={{ marginBottom: 16 }}>
              {product.versionHistory.map((v, i) => (
                <div key={i} style={{ marginBottom: 12 }}>
                  <span style={{ fontWeight: 600, color: "#1a1a2e", fontSize: "0.9375rem" }}>
                    {v.version}
                  </span>
                  <span style={{ color: "#6b6b7a", fontSize: "0.8125rem", marginLeft: 8 }}>
                    {v.date}
                  </span>
                  <p style={{ color: "#4a4a5a", fontSize: "0.875rem", lineHeight: 1.6, margin: "4px 0 0" }}>
                    {v.notes}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}

        {product.bundledSkills && product.bundledSkills.length > 0 && (
          <>
            <h2
              style={{
                fontSize: "1.125rem",
                fontWeight: 700,
                color: "#1a1a2e",
                margin: "28px 0 12px",
              }}
            >
              Works Well With
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
              {product.bundledSkills.map((skill, i) => {
                const linked = allProducts.find((p) => p.title === skill);
                return linked ? (
                  <Link
                    key={i}
                    href={`/products/${linked.slug}`}
                    style={{
                      display: "inline-block",
                      padding: "6px 14px",
                      borderRadius: 4,
                      fontSize: "0.8125rem",
                      fontWeight: 500,
                      background: "#f0f4f8",
                      color: "#006ca5",
                      border: "1px solid rgba(0,108,165,0.15)",
                      textDecoration: "none",
                    }}
                  >
                    {skill}
                  </Link>
                ) : (
                  <span
                    key={i}
                    style={{
                      display: "inline-block",
                      padding: "6px 14px",
                      borderRadius: 4,
                      fontSize: "0.8125rem",
                      fontWeight: 500,
                      background: "#f0f4f8",
                      color: "#4a4a5a",
                      border: "1px solid rgba(26,26,46,0.08)",
                    }}
                  >
                    {skill}
                  </span>
                );
              })}
            </div>
          </>
        )}

        {/* Seed reviews (pre-populated) */}
        {product.seedReviews && product.seedReviews.length > 0 && (
          <div style={{ marginTop: 32 }}>
            <h2
              style={{
                fontSize: "1.125rem",
                fontWeight: 700,
                color: "#1a1a2e",
                marginBottom: 16,
              }}
            >
              What Builders Say
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}>
              {product.seedReviews.map((review, i) => (
                <div
                  key={i}
                  style={{
                    background: "#ffffff",
                    border: "1px solid rgba(26,26,46,0.08)",
                    borderRadius: 4,
                    padding: "16px 20px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "#1a1a2e" }}>
                      {review.name}
                    </span>
                    <span>{"⭐".repeat(review.rating)}</span>
                  </div>
                  <p style={{ fontSize: "0.875rem", color: "#4a4a5a", lineHeight: 1.6 }}>
                    {review.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Live reviews from DB */}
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
