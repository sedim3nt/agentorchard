"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function FavoriteButton({ productSlug }: { productSlug: string }) {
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
          .eq("product_slug", productSlug)
          .single()
          .then(({ data: fav }) => setIsFav(!!fav));
      }
    });
  }, [productSlug]);

  const toggle = async () => {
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
        .eq("product_slug", productSlug);
      setIsFav(false);
    } else {
      await supabase
        .from("favorites")
        .insert({ user_id: userId, product_slug: productSlug });
      setIsFav(true);
    }
  };

  return (
    <button
      onClick={toggle}
      style={{
        background: "#ffffff",
        border: "1px solid rgba(26,26,46,0.15)",
        borderRadius: 4,
        padding: "14px 16px",
        cursor: "pointer",
        fontSize: "1.25rem",
        lineHeight: 1,
        flexShrink: 0,
      }}
      aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
      title={isFav ? "Remove from favorites" : "Save to favorites"}
    >
      {isFav ? "❤️" : "🤍"}
    </button>
  );
}
