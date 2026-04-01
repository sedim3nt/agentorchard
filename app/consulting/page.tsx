import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Consulting — AgentOrchard",
  description:
    "AI operations consulting: Strategy Session, Roadmap + Build, Full Operations. Three tiers from $500.",
};

const tiers = [
  {
    name: "Strategy Session",
    price: "$500",
    description:
      "60-minute strategy call. We audit your current operations, identify the highest-ROI automation opportunities, and build a custom AI operations roadmap tailored to your business. $500 credited toward any Build package.",
    includes: [
      "60-minute video call",
      "Current ops audit",
      "Custom AI roadmap",
      "Top 3 automation priorities",
      "$500 credit toward Roadmap + Build",
    ],
    stripeLink: "https://buy.stripe.com/4gMbIU3uI4NbaOj98H2Nq0i",
    cta: "Book Strategy Session",
  },
  {
    name: "Roadmap + Build",
    price: "$1,000",
    description:
      "Everything in the Strategy Session, plus we actually build your highest-priority automation system and deploy it on your infrastructure. Optional $200/mo support retainer.",
    includes: [
      "Strategy session included",
      "Custom automation system built & deployed",
      "Documentation and handoff",
      "14-day bug fix warranty",
      "Optional $200/mo support retainer",
    ],
    stripeLink: "https://buy.stripe.com/fZu28k9T60wV3lR70z2Nq0j",
    cta: "Book Roadmap + Build",
    featured: true,
  },
  {
    name: "Full Operations",
    price: "$2,000",
    description:
      "Complete package. We build your entire AI operations stack, host it on dedicated infrastructure, and actively improve it every month. Month-to-month, zero lock-in. You get the AI employee.",
    includes: [
      "Full AI ops stack built",
      "Dedicated infrastructure",
      "Multi-agent system",
      "$500/mo managed operations",
      "Month-to-month, cancel anytime",
    ],
    stripeLink: "https://buy.stripe.com/cNi5kw7KY2F32hNfx52Nq0k",
    cta: "Book Full Operations",
  },
];

export default function ConsultingPage() {
  return (
    <>
      <div
        style={{
          background: "#ffffff",
          borderBottom: "1px solid rgba(26,26,46,0.05)",
          padding: "64px 24px 48px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            color: "#1a1a2e",
            marginBottom: 16,
          }}
        >
          Consulting
        </h1>
        <p
          style={{
            fontSize: "1.125rem",
            color: "#4a4a5a",
            maxWidth: 560,
            margin: "0 auto",
            lineHeight: 1.6,
          }}
        >
          We&apos;ve been running AI systems in production for months. Let us
          build yours.
        </p>
      </div>

      <div style={{ padding: "64px 24px", background: "#f6f7f8" }}>
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 24,
              alignItems: "start",
            }}
          >
            {tiers.map((tier) => (
              <div
                key={tier.name}
                style={{
                  background: "#ffffff",
                  border: tier.featured
                    ? "2px solid #006ca5"
                    : "1px solid rgba(26,26,46,0.08)",
                  borderRadius: 4,
                  padding: "32px 28px",
                  boxShadow: tier.featured
                    ? "0 4px 16px rgba(0,108,165,0.12)"
                    : "0 1px 3px rgba(26,26,46,0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  position: "relative",
                }}
              >
                {tier.featured && (
                  <div
                    style={{
                      position: "absolute",
                      top: -12,
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "#006ca5",
                      color: "#ffffff",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      padding: "4px 12px",
                      borderRadius: 4,
                      whiteSpace: "nowrap",
                    }}
                  >
                    Most Popular
                  </div>
                )}

                <h2
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: 600,
                    color: "#1a1a2e",
                    marginBottom: 0,
                  }}
                >
                  {tier.name}
                </h2>

                <div
                  style={{
                    fontSize: "2.25rem",
                    fontWeight: 800,
                    color: "#1a1a2e",
                  }}
                >
                  {tier.price}
                </div>

                <p
                  style={{
                    fontSize: "0.9375rem",
                    color: "#4a4a5a",
                    lineHeight: 1.7,
                  }}
                >
                  {tier.description}
                </p>

                <ul
                  style={{
                    margin: "0 0 0 18px",
                    padding: 0,
                    color: "#4a4a5a",
                    fontSize: "0.875rem",
                    lineHeight: 1.7,
                  }}
                >
                  {tier.includes.map((item, i) => (
                    <li key={i} style={{ marginBottom: 6 }}>
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href={tier.stripeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "block",
                    background: tier.featured ? "#006ca5" : "#1a1a2e",
                    color: "#ffffff",
                    fontWeight: 600,
                    padding: "14px 20px",
                    borderRadius: 4,
                    fontSize: "1rem",
                    textAlign: "center",
                    textDecoration: "none",
                    marginTop: "auto",
                  }}
                >
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 48,
              background: "#ffffff",
              border: "1px solid rgba(26,26,46,0.08)",
              borderRadius: 4,
              padding: "32px 28px",
              textAlign: "center",
            }}
          >
            <h2
              style={{
                fontSize: "1.5rem",
                fontWeight: 600,
                color: "#1a1a2e",
                marginBottom: 12,
              }}
            >
              Not sure which tier?
            </h2>
            <p
              style={{
                fontSize: "0.9375rem",
                color: "#4a4a5a",
                lineHeight: 1.7,
                marginBottom: 20,
              }}
            >
              Start with the Strategy Session. It&apos;s $500 credited toward
              any package. You&apos;ll leave with a clear roadmap whether you
              continue with us or build it yourself.
            </p>
            <a
              href="https://buy.stripe.com/4gMbIU3uI4NbaOj98H2Nq0i"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                background: "#006ca5",
                color: "#ffffff",
                fontWeight: 600,
                padding: "12px 28px",
                borderRadius: 4,
                fontSize: "0.875rem",
                textDecoration: "none",
              }}
            >
              Book a Strategy Session
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
