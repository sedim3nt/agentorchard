import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — AgentOrchard",
};

export default function TermsPage() {
  return (
    <article
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "48px 24px 80px",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", color: "#1a1a2e", marginBottom: 8 }}>
        Terms of Service
      </h1>
      <p style={{ fontSize: "0.875rem", color: "#6b6b7a", marginBottom: 40 }}>
        Last updated: April 1, 2026
      </p>

      <div className="prose">
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing or using AgentOrchard (&quot;the Service&quot;), you
          agree to be bound by these Terms of Service. If you do not agree, do
          not use the Service.
        </p>

        <h2>2. Products and Purchases</h2>
        <p>
          All digital products sold on AgentOrchard are delivered electronically
          and are non-refundable once downloaded. Each purchase grants you a
          personal, non-transferable license to use the product.
        </p>

        <h2>3. License Grant</h2>
        <p>
          Upon purchase, you receive a license to use the product for personal
          or commercial purposes. You may not resell, redistribute, or sublicense
          the product to third parties.
        </p>

        <h2>4. User Accounts</h2>
        <p>
          You are responsible for maintaining the security of your account
          credentials. You may not share your account with others. We reserve
          the right to terminate accounts that violate these terms.
        </p>

        <h2>5. Prohibited Uses</h2>
        <p>You may not use the Service to:</p>
        <ul>
          <li>Violate any applicable laws or regulations</li>
          <li>Infringe intellectual property rights</li>
          <li>Upload malicious code or content</li>
          <li>Attempt to gain unauthorized access to our systems</li>
        </ul>

        <h2>6. Disclaimer of Warranties</h2>
        <p>
          Products are provided &quot;as is&quot; without warranty of any kind.
          We do not guarantee that products will meet your specific requirements
          or that they will be error-free.
        </p>

        <h2>7. Limitation of Liability</h2>
        <p>
          Nrvana LLC shall not be liable for any indirect, incidental, special,
          or consequential damages arising from your use of the Service or
          products purchased through it.
        </p>

        <h2>8. Changes to Terms</h2>
        <p>
          We reserve the right to modify these terms at any time. Continued use
          of the Service after changes constitutes acceptance of the new terms.
        </p>

        <h2>9. Contact</h2>
        <p>
          Questions about these terms? Contact us at{" "}
          <a
            href="mailto:hello@agentorchard.dev"
            style={{ color: "#006ca5" }}
          >
            hello@agentorchard.dev
          </a>
        </p>
      </div>
    </article>
  );
}
