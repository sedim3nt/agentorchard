"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

interface Review {
  id: string;
  user_id: string;
  product_slug: string;
  rating: number;
  body: string;
  created_at: string;
  profiles?: { display_name?: string };
}

export function ReviewsSection({ productSlug }: { productSlug: string }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [hasPurchased, setHasPurchased] = useState(false);
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const loadReviews = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("reviews")
      .select("*, profiles(display_name)")
      .eq("product_slug", productSlug)
      .order("created_at", { ascending: false });
    setReviews(data ?? []);
  };

  useEffect(() => {
    loadReviews();
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      const uid = data.user?.id ?? null;
      setUserId(uid);
      if (uid) {
        supabase
          .from("purchases")
          .select("id")
          .eq("user_id", uid)
          .eq("product_slug", productSlug)
          .single()
          .then(({ data: purchase }) => setHasPurchased(!!purchase));
      }
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productSlug]);

  const submitReview = async () => {
    if (!userId || !hasPurchased) return;
    setSubmitting(true);
    const supabase = createClient();
    await supabase.from("reviews").upsert({
      user_id: userId,
      product_slug: productSlug,
      rating,
      body,
    });
    setSubmitted(true);
    setBody("");
    await loadReviews();
    setSubmitting(false);
  };

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : null;

  return (
    <div style={{ marginTop: 48 }}>
      <h2
        style={{
          fontSize: "1.125rem",
          fontWeight: 700,
          color: "#1a1a2e",
          marginBottom: avgRating ? 8 : 16,
        }}
      >
        Reviews
        {avgRating && (
          <span
            style={{
              fontSize: "0.875rem",
              color: "#6b6b7a",
              fontWeight: 400,
              marginLeft: 12,
            }}
          >
            ⭐ {avgRating} ({reviews.length})
          </span>
        )}
      </h2>

      {/* Review form */}
      {userId && hasPurchased && !submitted && (
        <div
          style={{
            background: "#f6f7f8",
            border: "1px solid rgba(26,26,46,0.08)",
            borderRadius: 4,
            padding: "20px",
            marginBottom: 24,
          }}
        >
          <p
            style={{
              fontSize: "0.875rem",
              fontWeight: 600,
              color: "#1a1a2e",
              marginBottom: 12,
            }}
          >
            Leave a Review
          </p>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "1.5rem",
                  opacity: star <= rating ? 1 : 0.3,
                  padding: 2,
                }}
              >
                ⭐
              </button>
            ))}
          </div>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Share your experience with this product..."
            rows={3}
            style={{
              width: "100%",
              border: "1px solid rgba(26,26,46,0.15)",
              borderRadius: 4,
              padding: "10px 12px",
              fontSize: "0.875rem",
              resize: "vertical",
              marginBottom: 12,
              color: "#1a1a2e",
              background: "#ffffff",
              outline: "none",
            }}
          />
          <button
            onClick={submitReview}
            disabled={submitting || !body.trim()}
            style={{
              background: "#006ca5",
              color: "#ffffff",
              fontWeight: 600,
              padding: "10px 20px",
              borderRadius: 4,
              fontSize: "0.875rem",
              border: "none",
              cursor: submitting ? "not-allowed" : "pointer",
              opacity: submitting || !body.trim() ? 0.6 : 1,
            }}
          >
            {submitting ? "Submitting..." : "Submit Review"}
          </button>
        </div>
      )}

      {submitted && (
        <p
          style={{
            fontSize: "0.875rem",
            color: "#006ca5",
            marginBottom: 16,
          }}
        >
          ✓ Review submitted. Thank you!
        </p>
      )}

      {reviews.length === 0 ? (
        <p style={{ fontSize: "0.875rem", color: "#6b6b7a" }}>
          No reviews yet. Be the first!
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {reviews.map((review) => (
            <div
              key={review.id}
              style={{
                background: "#ffffff",
                border: "1px solid rgba(26,26,46,0.08)",
                borderRadius: 4,
                padding: "16px 20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "#1a1a2e" }}>
                    {review.profiles?.display_name || "Anonymous"}
                  </span>
                  <span>{"⭐".repeat(review.rating)}</span>
                </div>
                <span style={{ fontSize: "0.75rem", color: "#6b6b7a" }}>
                  {new Date(review.created_at).toLocaleDateString()}
                </span>
              </div>
              <p style={{ fontSize: "0.875rem", color: "#4a4a5a", lineHeight: 1.6 }}>
                {review.body}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
