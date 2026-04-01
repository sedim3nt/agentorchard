"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

export function Nav() {
  const [user, setUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  return (
    <>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          borderBottom: "1px solid rgba(26,26,46,0.05)",
          background: "#ffffff",
        }}
      >
        <div
          style={{
            maxWidth: 1152,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 24px",
          }}
        >
          <Link
            href="/"
            style={{
              fontFamily: "'Cormorant Infant', Georgia, serif",
              fontSize: "2rem",
              fontWeight: 600,
              color: "#1a1a2e",
              textDecoration: "none",
            }}
          >
            Agent Orchard
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex"
            style={{
              alignItems: "center",
              gap: 24,
              fontSize: "0.875rem",
              fontWeight: 500,
              color: "#2d2d44",
            }}
          >
            <Link href="/browse" style={{ color: "#2d2d44" }}>
              Browse
            </Link>
            <Link href="/consulting" style={{ color: "#2d2d44" }}>
              Consulting
            </Link>
            <Link href="/blog" style={{ color: "#2d2d44" }}>
              Blog
            </Link>
            {user ? (
              <Link
                href="/account"
                style={{
                  border: "1px solid rgba(26,26,46,0.4)",
                  padding: "6px 12px",
                  borderRadius: 4,
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  color: "#1a1a2e",
                }}
              >
                Dashboard
              </Link>
            ) : (
              <Link
                href="/login"
                style={{
                  border: "1px solid rgba(26,26,46,0.4)",
                  padding: "6px 12px",
                  borderRadius: 4,
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  color: "#1a1a2e",
                }}
              >
                Login / Sign Up
              </Link>
            )}
          </nav>

          {/* Hamburger */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "none",
              color: "#1a1a2e",
              fontSize: "1.5rem",
              cursor: "pointer",
            }}
            aria-label="Menu"
          >
            ☰
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            padding: "16px 24px",
            background: "#f6f7f8",
            borderBottom: "1px solid rgba(26,26,46,0.05)",
          }}
        >
          <Link
            href="/browse"
            onClick={() => setMenuOpen(false)}
            style={{ fontSize: "1rem", color: "#2d2d44", fontWeight: 500 }}
          >
            Browse
          </Link>
          <Link
            href="/consulting"
            onClick={() => setMenuOpen(false)}
            style={{ fontSize: "1rem", color: "#2d2d44", fontWeight: 500 }}
          >
            Consulting
          </Link>
          <Link
            href="/blog"
            onClick={() => setMenuOpen(false)}
            style={{ fontSize: "1rem", color: "#2d2d44", fontWeight: 500 }}
          >
            Blog
          </Link>
          {user ? (
            <Link
              href="/account"
              onClick={() => setMenuOpen(false)}
              style={{ fontSize: "1rem", color: "#1a1a2e", fontWeight: 600 }}
            >
              Dashboard
            </Link>
          ) : (
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              style={{ fontSize: "1rem", color: "#1a1a2e", fontWeight: 600 }}
            >
              Login / Sign Up
            </Link>
          )}
        </div>
      )}
    </>
  );
}
