"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Product } from "@/lib/types";

export function BuyButton({ product }: { product: Product }) {
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setUserId(data.user?.id ?? null));
  }, []);

  const handleBuy = () => {
    if (!userId) {
      window.location.href = `/login?redirect=/products/${product.slug}`;
      return;
    }
    if (product.price === 0) {
      window.location.href = `/download/${product.slug}`;
      return;
    }
    if (product.stripeLink) {
      window.open(product.stripeLink, "_blank");
    }
  };

  if (product.price === 0) {
    return (
      <button
        onClick={handleBuy}
        style={{
          display: "block",
          width: "100%",
          background: "#0369a1",
          color: "#ffffff",
          fontWeight: 600,
          padding: "14px 20px",
          borderRadius: 4,
          fontSize: "1rem",
          textAlign: "center",
          border: "none",
          cursor: "pointer",
          transition: "background 0.2s",
        }}
      >
        Download Free
      </button>
    );
  }

  return (
    <button
      onClick={handleBuy}
      style={{
        display: "block",
        width: "100%",
        background: "#006ca5",
        color: "#ffffff",
        fontWeight: 600,
        padding: "14px 20px",
        borderRadius: 4,
        fontSize: "1rem",
        textAlign: "center",
        border: "none",
        cursor: "pointer",
        transition: "background 0.2s",
      }}
    >
      {userId ? `Buy Now — $${product.price}` : `Sign In to Buy — $${product.price}`}
    </button>
  );
}
