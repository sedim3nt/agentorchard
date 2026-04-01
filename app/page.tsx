import Link from "next/link";
import products from "@/lib/products.json";
import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

const allProducts = products as Product[];
const featured = allProducts.filter((p) => p.price > 0).slice(0, 6);

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          padding: "64px 24px",
          background: "#ffffff",
        }}
      >
        <div
          style={{
            maxWidth: 1152,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 48,
            alignItems: "center",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                color: "#1a1a2e",
                lineHeight: 1.1,
                marginBottom: 16,
              }}
            >
              AI Operations.
              <br />
              Built to Ship.
            </h1>
            <p
              style={{
                fontSize: "1.125rem",
                color: "#4a4a5a",
                lineHeight: 1.6,
                marginBottom: 32,
                maxWidth: 480,
              }}
            >
              Production-tested AI configurations, security tools, and
              consulting — from operators who run real AI systems.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link
                href="/browse"
                style={{
                  background: "#006ca5",
                  color: "#ffffff",
                  fontWeight: 600,
                  padding: "12px 24px",
                  borderRadius: 4,
                  fontSize: "0.875rem",
                  display: "inline-block",
                }}
              >
                Browse Products
              </Link>
              <Link
                href="/consulting"
                style={{
                  border: "1px solid rgba(26,26,46,0.2)",
                  color: "#1a1a2e",
                  fontWeight: 600,
                  padding: "12px 24px",
                  borderRadius: 4,
                  fontSize: "0.875rem",
                  display: "inline-block",
                }}
              >
                Book Consulting
              </Link>
            </div>
          </div>
          <div
            style={{
              background: "linear-gradient(135deg, #f6f7f8 0%, #e8f0f5 100%)",
              borderRadius: 4,
              padding: 40,
              textAlign: "center",
              border: "1px solid rgba(26,26,46,0.05)",
            }}
          >
            <div
              style={{
                fontSize: "4rem",
                marginBottom: 16,
                filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.1))",
              }}
            >
              🌳
            </div>
            <p
              style={{
                fontFamily: "'Cormorant Infant', Georgia, serif",
                fontSize: "1.5rem",
                fontWeight: 600,
                color: "#1a1a2e",
              }}
            >
              Agent Orchard
            </p>
            <p
              style={{
                fontSize: "0.875rem",
                color: "#6b6b7a",
                marginTop: 8,
              }}
            >
              56 products · Instant delivery
            </p>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section
        style={{
          padding: "48px 24px",
          background: "#ffffff",
          borderTop: "1px solid rgba(26,26,46,0.05)",
          borderBottom: "1px solid rgba(26,26,46,0.05)",
        }}
      >
        <div
          style={{
            maxWidth: 1152,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
            textAlign: "center",
          }}
        >
          {[
            {
              heading: "Production-Tested",
              sub: "Configs from real 24/7 AI operations",
            },
            {
              heading: "Security-First",
              sub: "Built with OWASP agentic security standards",
            },
            {
              heading: "Instant Delivery",
              sub: "Download immediately after purchase",
            },
          ].map((stat) => (
            <div key={stat.heading}>
              <h2
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  color: "#1a1a2e",
                  marginBottom: 4,
                }}
              >
                {stat.heading}
              </h2>
              <p style={{ fontSize: "0.875rem", color: "#4a4a5a" }}>
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section style={{ padding: "64px 24px", background: "#f6f7f8" }}>
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          <div style={{ marginBottom: 32 }}>
            <h2
              style={{
                fontSize: "2rem",
                fontWeight: 600,
                color: "#1a1a2e",
                marginBottom: 4,
              }}
            >
              Featured Products
            </h2>
            <p style={{ fontSize: "0.875rem", color: "#4a4a5a" }}>
              Most popular configs and guides
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 20,
            }}
          >
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <Link
              href="/browse"
              style={{
                background: "#006ca5",
                color: "#ffffff",
                fontWeight: 600,
                padding: "12px 28px",
                borderRadius: 4,
                fontSize: "0.875rem",
                display: "inline-block",
              }}
            >
              View All 56 Products →
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: "64px 24px", background: "#ffffff" }}>
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "2rem",
              fontWeight: 600,
              color: "#1a1a2e",
              textAlign: "center",
              marginBottom: 8,
            }}
          >
            How It Works
          </h2>
          <p
            style={{
              textAlign: "center",
              color: "#4a4a5a",
              fontSize: "0.875rem",
              marginBottom: 40,
            }}
          >
            From zero to running AI operations in minutes
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 32,
            }}
          >
            {[
              {
                num: "1",
                title: "Browse & Buy",
                desc: "Find the configs, skills, or guides that match your stack. One-time payment.",
              },
              {
                num: "2",
                title: "Download Files",
                desc: "Instantly access your purchase. Markdown files, scripts, and templates ready to use.",
              },
              {
                num: "3",
                title: "Ship Faster",
                desc: "Drop into your agent workspace. Production-tested patterns working on day one.",
              },
            ].map((step) => (
              <div key={step.num} style={{ textAlign: "center" }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 4,
                    background: "rgba(0,108,165,0.08)",
                    color: "#006ca5",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px",
                  }}
                >
                  {step.num}
                </div>
                <h3
                  style={{
                    fontFamily: "'Cormorant Upright', Georgia, serif",
                    fontSize: "1.375rem",
                    fontWeight: 600,
                    color: "#1a1a2e",
                    marginBottom: 8,
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "#4a4a5a",
                    lineHeight: 1.6,
                  }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section
        style={{
          padding: "64px 24px",
          background: "#1a1a2e",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "2rem",
            fontWeight: 600,
            color: "#ffffff",
            marginBottom: 8,
          }}
        >
          Ready to build real AI operations?
        </h2>
        <p
          style={{
            color: "rgba(255,255,255,0.65)",
            fontSize: "0.875rem",
            marginBottom: 24,
          }}
        >
          Browse 56 production-tested products or book a consulting session.
        </p>
        <Link
          href="/browse"
          style={{
            background: "#006ca5",
            color: "#ffffff",
            fontWeight: 600,
            padding: "14px 28px",
            borderRadius: 4,
            fontSize: "1rem",
            display: "inline-block",
          }}
        >
          Browse Products
        </Link>
      </section>
    </>
  );
}
