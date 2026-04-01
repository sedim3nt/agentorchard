import Link from "next/link";
import blogPosts from "@/lib/blog-posts.json";
import type { BlogPost } from "@/lib/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — AgentOrchard",
  description: "Insights on AI operations, agent architecture, and building in production.",
};

const posts = blogPosts as BlogPost[];

export default function BlogPage() {
  return (
    <>
      <div
        style={{
          background: "#ffffff",
          borderBottom: "1px solid rgba(26,26,46,0.05)",
          padding: "64px 24px 48px",
        }}
      >
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "#1a1a2e",
              marginBottom: 12,
            }}
          >
            Blog
          </h1>
          <p style={{ fontSize: "1rem", color: "#4a4a5a", lineHeight: 1.6 }}>
            Insights from operators running real AI systems in production.
          </p>
        </div>
      </div>

      <div style={{ padding: "48px 24px", background: "#f6f7f8" }}>
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: 24,
            }}
          >
            {posts.map((post) => (
              <article
                key={post.slug}
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(26,26,46,0.05)",
                  borderRadius: 4,
                  padding: 24,
                  boxShadow: "0 1px 3px rgba(26,26,46,0.08)",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    fontSize: "0.8125rem",
                    color: "#6b6b7a",
                    marginBottom: 12,
                  }}
                >
                  {post.date} · {post.readtime}
                </div>
                <h2
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 600,
                    color: "#1a1a2e",
                    lineHeight: 1.3,
                    marginBottom: 10,
                  }}
                >
                  {post.title}
                </h2>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "#4a4a5a",
                    lineHeight: 1.6,
                    flex: 1,
                    marginBottom: 16,
                  }}
                >
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  style={{
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: "#006ca5",
                  }}
                >
                  Read article →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
