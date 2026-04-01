import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Analytics } from "@/components/Analytics";

export const metadata: Metadata = {
  title: "AgentOrchard — AI Operations Marketplace",
  description:
    "Production-tested AI configurations, security tools, and consulting — from operators who run real AI systems.",
  metadataBase: new URL("https://agentorchard.dev"),
  openGraph: {
    title: "AgentOrchard — AI Operations Marketplace",
    description:
      "Production-tested AI configurations, security tools, and consulting.",
    url: "https://agentorchard.dev",
    siteName: "AgentOrchard",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Analytics />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
