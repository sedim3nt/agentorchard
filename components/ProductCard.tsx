"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  showFavorite?: boolean;
}

export function ProductCard({ product, showFavorite = true }: ProductCardProps) {
  const [isFav, setIsFav] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      const uid = data.user?.id ?? null;
      setUserId(uid);
      if (uid) {
        supabase
          .from("favorites")
          .select("id")
          .eq("user_id", uid)
          .eq("product_slug", product.slug)
          .single()
          .then(({ data: fav }) => setIsFav(!!fav));
      }
    });
  }, [product.slug]);

  const toggleFav = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!userId) {
      window.location.href = "/login";
      return;
    }
    const supabase = createClient();
    if (isFav) {
      await supabase
        .from("favorites")
        .delete()
        .eq("user_id", userId)
        .eq("product_slug", product.slug);
      setIsFav(false);
    } else {
      await supabase
        .from("favorites")
        .insert({ user_id: userId, product_slug: product.slug });
      setIsFav(true);
    }
  };

  return (
    <article
      style={{
        display: "flex",
        flexDirection: "column",
        border: "1px solid rgba(26,26,46,0.05)",
        background: "#ffffff",
        padding: 20,
        borderRadius: 4,
        boxShadow: "0 1px 3px rgba(26,26,46,0.08)",
        transition: "box-shadow 0.2s",
        position: "relative",
      }}
      className="card-hover"
    >
      <Link href={`/products/${product.slug}`} style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: "'Cormorant Upright', Georgia, serif",
                fontWeight: 600,
                fontSize: "1.25rem",
                color: "#1a1a2e",
                lineHeight: 1.2,
                marginBottom: 4,
              }}
            >
              {product.title}
            </h3>
            <p style={{ fontSize: "0.8125rem", color: "#4a4a5a" }}>
              {product.category} · {product.level}
            </p>
          </div>
          <span
            style={{
              background: "rgba(0,108,165,0.08)",
              padding: "4px 10px",
              borderRadius: 4,
              fontSize: "0.875rem",
              fontWeight: 700,
              color: "#006ca5",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            {product.price === 0 ? "Free" : `$${product.price}`}
          </span>
        </div>

        {product.description && (
          <p
            style={{
              marginTop: 12,
              fontSize: "0.875rem",
              lineHeight: 1.6,
              color: "#4a4a5a",
              flex: 1,
            }}
          >
            {product.description.length > 120
              ? product.description.slice(0, 120) + "..."
              : product.description}
          </p>
        )}

        <div
          style={{
            marginTop: 16,
            borderTop: "1px solid rgba(26,26,46,0.05)",
            paddingTop: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontSize: "0.8125rem", color: "#6b6b7a" }}>
            AgentOrchard
          </span>
          <span
            style={{
              background: "#006ca5",
              color: "#ffffff",
              borderRadius: 4,
              padding: "6px 14px",
              fontWeight: 600,
              fontSize: "0.8125rem",
            }}
          >
            View →
          </span>
        </div>
      </Link>

      {showFavorite && (
        <button
          onClick={toggleFav}
          style={{
            position: "absolute",
            top: 12,
            right: 52,
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "1.1rem",
            padding: 4,
            lineHeight: 1,
          }}
          aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
          title={isFav ? "Remove from favorites" : "Add to favorites"}
        >
          {isFav ? "❤️" : "🤍"}
        </button>
      )}
    </article>
  );
}
