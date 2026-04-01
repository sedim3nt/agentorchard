"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";
import Link from "next/link";
import products from "@/lib/products.json";
import type { Product } from "@/lib/types";

const allProducts = products as Product[];

type Tab = "purchases" | "favorites" | "reviews" | "profile";

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("purchases");
  const [purchases, setPurchases] = useState<{ product_slug: string; created_at: string }[]>([]);
  const [favorites, setFavorites] = useState<{ product_slug: string }[]>([]);
  const [reviews, setReviews] = useState<{ product_slug: string; rating: number; body: string; created_at: string }[]>([]);
  const [profile, setProfile] = useState<{ display_name?: string; website?: string; bio?: string } | null>(null);
  const [displayName, setDisplayName] = useState("");
  const [website, setWebsite] = useState("");
  const [bio, setBio] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.push("/login");
        return;
      }
      setUser(data.user);
      const uid = data.user.id;

      supabase.from("purchases").select("product_slug, created_at").eq("user_id", uid).then(({ data: d }) => setPurchases(d ?? []));
      supabase.from("favorites").select("product_slug").eq("user_id", uid).then(({ data: d }) => setFavorites(d ?? []));
      supabase.from("reviews").select("product_slug, rating, body, created_at").eq("user_id", uid).then(({ data: d }) => setReviews(d ?? []));
      supabase.from("profiles").select("display_name, website, bio").eq("id", uid).single().then(({ data: d }) => {
        if (d) {
          setProfile(d);
          setDisplayName(d.display_name ?? "");
          setWebsite(d.website ?? "");
          setBio(d.bio ?? "");
        }
      });
    });
  }, [router]);

  const saveProfile = async () => {
    if (!user) return;
    setSaving(true);
    const supabase = createClient();
    await supabase.from("profiles").upsert({
      id: user.id,
      display_name: displayName,
      website,
      bio,
    });
    setProfile({ display_name: displayName, website, bio });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const signOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
  };

  if (!user) {
    return (
      <div style={{ padding: "80px 24px", textAlign: "center" }}>
        <p style={{ color: "#6b6b7a" }}>Loading...</p>
      </div>
    );
  }

  const avatarUrl = `https://api.dicebear.com/8.x/shapes/svg?seed=${user.id}`;

  const tabs: { key: Tab; label: string }[] = [
    { key: "purchases", label: `Purchases (${purchases.length})` },
    { key: "favorites", label: `Favorites (${favorites.length})` },
    { key: "reviews", label: `Reviews (${reviews.length})` },
    { key: "profile", label: "Profile" },
  ];

  const getProduct = (slug: string) => allProducts.find((p) => p.slug === slug);

  return (
    <div style={{ padding: "48px 24px", background: "#f6f7f8", minHeight: "80vh" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            background: "#ffffff",
            border: "1px solid rgba(26,26,46,0.08)",
            borderRadius: 4,
            padding: "24px 28px",
            display: "flex",
            alignItems: "center",
            gap: 20,
            marginBottom: 24,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatarUrl}
            alt="Avatar"
            width={56}
            height={56}
            style={{ borderRadius: 4, background: "#f6f7f8" }}
          />
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 700, fontSize: "1.125rem", color: "#1a1a2e" }}>
              {profile?.display_name || user.email?.split("@")[0] || "User"}
            </p>
            <p style={{ fontSize: "0.875rem", color: "#6b6b7a" }}>{user.email}</p>
          </div>
          <button
            onClick={signOut}
            style={{
              background: "none",
              border: "1px solid rgba(26,26,46,0.2)",
              borderRadius: 4,
              padding: "8px 16px",
              fontSize: "0.875rem",
              color: "#4a4a5a",
              cursor: "pointer",
            }}
          >
            Sign Out
          </button>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 24, flexWrap: "wrap" }}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                padding: "8px 18px",
                borderRadius: 4,
                fontSize: "0.875rem",
                fontWeight: 500,
                cursor: "pointer",
                border: "1px solid rgba(26,26,46,0.15)",
                background: activeTab === tab.key ? "#1a1a2e" : "#ffffff",
                color: activeTab === tab.key ? "#ffffff" : "#2d2d44",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Purchases */}
        {activeTab === "purchases" && (
          <div
            style={{
              background: "#ffffff",
              border: "1px solid rgba(26,26,46,0.08)",
              borderRadius: 4,
              overflow: "hidden",
            }}
          >
            {purchases.length === 0 ? (
              <div style={{ padding: "40px 28px", textAlign: "center" }}>
                <p style={{ color: "#6b6b7a", marginBottom: 16 }}>No purchases yet.</p>
                <Link
                  href="/browse"
                  style={{
                    background: "#006ca5",
                    color: "#ffffff",
                    fontWeight: 600,
                    padding: "10px 20px",
                    borderRadius: 4,
                    fontSize: "0.875rem",
                    display: "inline-block",
                  }}
                >
                  Browse Products
                </Link>
              </div>
            ) : (
              purchases.map((p, i) => {
                const product = getProduct(p.product_slug);
                return (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "16px 24px",
                      borderBottom: "1px solid rgba(26,26,46,0.05)",
                      gap: 12,
                    }}
                  >
                    <div>
                      <p style={{ fontWeight: 600, color: "#1a1a2e", fontSize: "0.9375rem" }}>
                        {product?.title || p.product_slug}
                      </p>
                      <p style={{ fontSize: "0.8125rem", color: "#6b6b7a" }}>
                        {new Date(p.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <Link
                      href={`/download/${p.product_slug}`}
                      style={{
                        background: "#006ca5",
                        color: "#ffffff",
                        fontWeight: 600,
                        padding: "8px 16px",
                        borderRadius: 4,
                        fontSize: "0.8125rem",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Download
                    </Link>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Favorites */}
        {activeTab === "favorites" && (
          <div>
            {favorites.length === 0 ? (
              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(26,26,46,0.08)",
                  borderRadius: 4,
                  padding: "40px 28px",
                  textAlign: "center",
                }}
              >
                <p style={{ color: "#6b6b7a" }}>No favorites yet. Browse products and click the ♡ to save.</p>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
                {favorites.map((fav) => {
                  const product = getProduct(fav.product_slug);
                  if (!product) return null;
                  return (
                    <Link
                      key={fav.product_slug}
                      href={`/products/${fav.product_slug}`}
                      style={{
                        background: "#ffffff",
                        border: "1px solid rgba(26,26,46,0.08)",
                        borderRadius: 4,
                        padding: "20px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                        textDecoration: "none",
                      }}
                    >
                      <p style={{ fontWeight: 600, color: "#1a1a2e" }}>{product.title}</p>
                      <p style={{ fontSize: "0.8125rem", color: "#6b6b7a" }}>{product.category}</p>
                      <p style={{ fontWeight: 700, color: "#006ca5" }}>
                        {product.price === 0 ? "Free" : `$${product.price}`}
                      </p>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Reviews */}
        {activeTab === "reviews" && (
          <div
            style={{
              background: "#ffffff",
              border: "1px solid rgba(26,26,46,0.08)",
              borderRadius: 4,
              overflow: "hidden",
            }}
          >
            {reviews.length === 0 ? (
              <div style={{ padding: "40px 28px", textAlign: "center" }}>
                <p style={{ color: "#6b6b7a" }}>No reviews yet. Purchase a product to leave a review.</p>
              </div>
            ) : (
              reviews.map((r, i) => {
                const product = getProduct(r.product_slug);
                return (
                  <div
                    key={i}
                    style={{
                      padding: "20px 24px",
                      borderBottom: "1px solid rgba(26,26,46,0.05)",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                      <p style={{ fontWeight: 600, color: "#1a1a2e" }}>
                        {product?.title || r.product_slug}
                      </p>
                      <span>{"⭐".repeat(r.rating)}</span>
                    </div>
                    <p style={{ fontSize: "0.875rem", color: "#4a4a5a" }}>{r.body}</p>
                    <p style={{ fontSize: "0.75rem", color: "#6b6b7a", marginTop: 8 }}>
                      {new Date(r.created_at).toLocaleDateString()}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Profile */}
        {activeTab === "profile" && (
          <div
            style={{
              background: "#ffffff",
              border: "1px solid rgba(26,26,46,0.08)",
              borderRadius: 4,
              padding: "28px",
            }}
          >
            <h2 style={{ fontSize: "1.25rem", fontWeight: 600, color: "#1a1a2e", marginBottom: 24 }}>
              Edit Profile
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 480 }}>
              <div>
                <label style={{ fontSize: "0.8125rem", fontWeight: 600, color: "#1a1a2e", display: "block", marginBottom: 6 }}>
                  Display Name
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Your name"
                  style={{
                    width: "100%",
                    border: "1px solid rgba(26,26,46,0.2)",
                    borderRadius: 4,
                    padding: "10px 12px",
                    fontSize: "0.875rem",
                    color: "#1a1a2e",
                    outline: "none",
                    background: "#ffffff",
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: "0.8125rem", fontWeight: 600, color: "#1a1a2e", display: "block", marginBottom: 6 }}>
                  Website
                </label>
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://yoursite.com"
                  style={{
                    width: "100%",
                    border: "1px solid rgba(26,26,46,0.2)",
                    borderRadius: 4,
                    padding: "10px 12px",
                    fontSize: "0.875rem",
                    color: "#1a1a2e",
                    outline: "none",
                    background: "#ffffff",
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: "0.8125rem", fontWeight: 600, color: "#1a1a2e", display: "block", marginBottom: 6 }}>
                  Bio
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  placeholder="A short bio..."
                  style={{
                    width: "100%",
                    border: "1px solid rgba(26,26,46,0.2)",
                    borderRadius: 4,
                    padding: "10px 12px",
                    fontSize: "0.875rem",
                    resize: "vertical",
                    color: "#1a1a2e",
                    outline: "none",
                    background: "#ffffff",
                  }}
                />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button
                  onClick={saveProfile}
                  disabled={saving}
                  style={{
                    background: "#006ca5",
                    color: "#ffffff",
                    fontWeight: 600,
                    padding: "10px 24px",
                    borderRadius: 4,
                    fontSize: "0.875rem",
                    border: "none",
                    cursor: saving ? "not-allowed" : "pointer",
                    opacity: saving ? 0.7 : 1,
                  }}
                >
                  {saving ? "Saving..." : "Save Profile"}
                </button>
                {saved && <span style={{ fontSize: "0.875rem", color: "#16a34a" }}>✓ Saved</span>}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
