"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import products from "@/lib/products.json";
import type { Product } from "@/lib/types";
import Link from "next/link";

const allProducts = products as Product[];

export default function DownloadPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const product = allProducts.find((p) => p.slug === slug);
  const [status, setStatus] = useState<"checking" | "ready" | "no-purchase" | "error" | "downloading">("checking");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) {
        router.push(`/login?redirect=/download/${slug}`);
        return;
      }

      // Check if free product
      if (product?.price === 0) {
        setStatus("ready");
        return;
      }

      // Check purchase
      const { data: purchase } = await supabase
        .from("purchases")
        .select("id")
        .eq("user_id", data.user.id)
        .eq("product_slug", slug)
        .single();

      if (purchase) {
        setStatus("ready");
      } else {
        setStatus("no-purchase");
      }
    });
  }, [slug, product, router]);

  const handleDownload = async () => {
    setStatus("downloading");
    const supabase = createClient();

    // Try .zip first, fallback to .md
    for (const ext of [".zip", ".md"]) {
      const filePath = `${slug}${ext}`;
      const { data, error } = await supabase.storage
        .from("products")
        .createSignedUrl(filePath, 60);

      if (!error && data?.signedUrl) {
        // Blob download
        try {
          const res = await fetch(data.signedUrl);
          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `${slug}${ext}`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          setStatus("ready");
          return;
        } catch (e) {
          console.error("Download failed:", e);
        }
      }
    }

    setErrorMsg("File not found. Please contact support.");
    setStatus("error");
  };

  if (!product) {
    return (
      <div style={{ padding: "80px 24px", textAlign: "center" }}>
        <p style={{ color: "#6b6b7a" }}>Product not found.</p>
        <Link href="/browse" style={{ color: "#006ca5", fontWeight: 600 }}>Browse Products</Link>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 24px",
        background: "#f6f7f8",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          border: "1px solid rgba(26,26,46,0.08)",
          borderRadius: 4,
          padding: "40px 36px",
          width: "100%",
          maxWidth: 480,
          textAlign: "center",
          boxShadow: "0 1px 3px rgba(26,26,46,0.08)",
        }}
      >
        <h1 style={{ fontSize: "1.75rem", color: "#1a1a2e", marginBottom: 8 }}>
          {product.title}
        </h1>
        <p style={{ fontSize: "0.875rem", color: "#6b6b7a", marginBottom: 32 }}>
          {product.category} · {product.level}
        </p>

        {status === "checking" && (
          <p style={{ color: "#6b6b7a" }}>Verifying access...</p>
        )}

        {status === "ready" && (
          <>
            <div
              style={{
                fontSize: "3rem",
                marginBottom: 20,
              }}
            >
              📦
            </div>
            <p style={{ fontSize: "0.9375rem", color: "#4a4a5a", marginBottom: 24 }}>
              Your purchase is verified. Click below to download.
            </p>
            <button
              onClick={handleDownload}
              style={{
                background: "#006ca5",
                color: "#ffffff",
                fontWeight: 600,
                padding: "14px 28px",
                borderRadius: 4,
                fontSize: "1rem",
                border: "none",
                cursor: "pointer",
                display: "inline-block",
              }}
            >
              Download {product.title}
            </button>
          </>
        )}

        {status === "downloading" && (
          <p style={{ color: "#006ca5", fontWeight: 600 }}>Preparing download...</p>
        )}

        {status === "no-purchase" && (
          <>
            <p style={{ color: "#4a4a5a", marginBottom: 20 }}>
              You haven&apos;t purchased this product yet.
            </p>
            <Link
              href={`/products/${slug}`}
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
              View Product — ${product.price}
            </Link>
          </>
        )}

        {status === "error" && (
          <p style={{ color: "#dc2626" }}>{errorMsg}</p>
        )}

        <div style={{ marginTop: 24 }}>
          <Link
            href="/account"
            style={{ fontSize: "0.875rem", color: "#006ca5", fontWeight: 500 }}
          >
            ← Back to Account
          </Link>
        </div>
      </div>
    </div>
  );
}
