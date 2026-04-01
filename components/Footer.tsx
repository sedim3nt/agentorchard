import Link from "next/link";

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(26,26,46,0.05)",
        background: "#ffffff",
      }}
    >
      <div
        style={{
          maxWidth: 1152,
          margin: "0 auto",
          padding: "40px 24px",
        }}
      >
        <div
          style={{
            display: "grid",
            gap: 40,
            gridTemplateColumns: "1fr 1fr",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "0.875rem",
                fontWeight: 700,
                color: "#1a1a2e",
                marginBottom: 12,
              }}
            >
              AgentOrchard
            </p>
            <nav style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Link
                href="/browse"
                style={{ fontSize: "0.875rem", color: "#4a4a5a" }}
              >
                Browse
              </Link>
              <Link
                href="/consulting"
                style={{ fontSize: "0.875rem", color: "#4a4a5a" }}
              >
                Consulting
              </Link>
              <Link
                href="/blog"
                style={{ fontSize: "0.875rem", color: "#4a4a5a" }}
              >
                Blog
              </Link>
              <Link
                href="/terms"
                style={{ fontSize: "0.875rem", color: "#4a4a5a" }}
              >
                Terms
              </Link>
            </nav>
          </div>
          <div>
            <p
              style={{
                fontSize: "0.875rem",
                fontWeight: 700,
                color: "#1a1a2e",
                marginBottom: 12,
              }}
            >
              Connect
            </p>
            <nav style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <a
                href="https://sedim3nt.substack.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: "0.875rem", color: "#4a4a5a" }}
              >
                Substack
              </a>
              <a
                href="https://x.com/sedim3nt"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: "0.875rem", color: "#4a4a5a" }}
              >
                X / Twitter
              </a>
            </nav>
          </div>
        </div>
        <div
          style={{
            marginTop: 32,
            borderTop: "1px solid rgba(26,26,46,0.05)",
            paddingTop: 24,
          }}
        >
          <p style={{ fontSize: "0.8125rem", color: "#6b6b7a" }}>
            © 2026 Nrvana LLC
          </p>
        </div>
      </div>
    </footer>
  );
}
