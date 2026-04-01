import { notFound } from "next/navigation";
import blogPosts from "@/lib/blog-posts.json";
import type { BlogPost } from "@/lib/types";
import type { Metadata } from "next";
import Link from "next/link";

const posts = blogPosts as BlogPost[];

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} — AgentOrchard`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "48px 24px 80px",
      }}
    >
      <Link
        href="/blog"
        style={{
          display: "inline-block",
          color: "#006ca5",
          fontWeight: 600,
          fontSize: "0.875rem",
          marginBottom: 32,
        }}
      >
        ← Back to Blog
      </Link>

      <div
        style={{
          fontSize: "0.875rem",
          color: "#6b6b7a",
          marginBottom: 16,
        }}
      >
        {post.date} · {post.readtime}
      </div>

      <h1
        style={{
          fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
          lineHeight: 1.2,
          marginBottom: 32,
          color: "#1a1a2e",
        }}
      >
        {post.title}
      </h1>

      <div
        className="prose"
        dangerouslySetInnerHTML={{ __html: post.body }}
      />

      <div
        style={{
          marginTop: 48,
          padding: 32,
          background: "#ffffff",
          border: "1px solid rgba(26,26,46,0.08)",
          borderRadius: 4,
          boxShadow: "0 1px 3px rgba(26,26,46,0.08)",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "1rem",
            color: "#4a4a5a",
            marginBottom: 16,
          }}
        >
          Ready to put this into practice? Browse production-tested configs and
          tools.
        </p>
        <Link
          href="/browse"
          style={{
            display: "inline-block",
            background: "#006ca5",
            color: "#ffffff",
            fontWeight: 600,
            padding: "12px 24px",
            borderRadius: 4,
            fontSize: "0.875rem",
          }}
        >
          Browse AgentOrchard →
        </Link>
      </div>
    </article>
  );
}
