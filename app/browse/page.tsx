"use client";

import { useState, useMemo } from "react";
import products from "@/lib/products.json";
import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";
import AgentMatchmaker from "@/components/AgentMatchmaker";

const allProducts = products as Product[];
const categories = ["All", "Personas", "Skills", "Guides", "Services"];

export default function BrowsePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const filtered = useMemo(() => {
    let list = allProducts;

    if (activeCategory !== "All") {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    }

    return list;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <>
      <div
        style={{
          background: "#ffffff",
          borderBottom: "1px solid rgba(26,26,46,0.05)",
          padding: "40px 24px 32px",
        }}
      >
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          <h1
            style={{
              fontSize: "2.5rem",
              color: "#1a1a2e",
              marginBottom: 8,
            }}
          >
            Browse Products
          </h1>
          <p style={{ fontSize: "0.875rem", color: "#4a4a5a", marginBottom: 24 }}>
            {allProducts.length} production-tested AI operations products
          </p>

          {/* Search + Sort */}
          <div
            style={{
              display: "flex",
              gap: 12,
              marginBottom: 20,
              flexWrap: "wrap",
            }}
          >
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                border: "1px solid rgba(26,26,46,0.15)",
                padding: "8px 14px",
                borderRadius: 4,
                fontSize: "0.875rem",
                flex: 1,
                minWidth: 200,
                outline: "none",
                color: "#1a1a2e",
                background: "#ffffff",
              }}
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                border: "1px solid rgba(26,26,46,0.15)",
                padding: "8px 14px",
                borderRadius: 4,
                fontSize: "0.875rem",
                color: "#1a1a2e",
                background: "#ffffff",
                cursor: "pointer",
              }}
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A–Z</option>
            </select>
          </div>

          {/* Category pills */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: "6px 16px",
                  borderRadius: 4,
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  border: "1px solid rgba(26,26,46,0.15)",
                  background:
                    activeCategory === cat ? "#1a1a2e" : "#ffffff",
                  color: activeCategory === cat ? "#ffffff" : "#2d2d44",
                  transition: "all 0.15s",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: "40px 24px", background: "#f6f7f8" }}>
        <div style={{ maxWidth: 1152, margin: "0 auto" }}>
          <AgentMatchmaker />
          {filtered.length === 0 ? (
            <p style={{ color: "#6b6b7a", fontSize: "0.875rem" }}>
              No products found.
            </p>
          ) : (
            <>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "#6b6b7a",
                  marginBottom: 20,
                }}
              >
                {filtered.length} product{filtered.length !== 1 ? "s" : ""}
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                  gap: 20,
                }}
              >
                {filtered.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
