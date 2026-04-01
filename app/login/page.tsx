"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

function LoginForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const redirectTo = searchParams.get("redirect") || "/account";

  const [mode, setMode] = useState<"login" | "signup" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) router.push(redirectTo);
    });
  }, [redirectTo, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    const supabase = createClient();

    if (mode === "forgot") {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/account`,
      });
      if (error) setError(error.message);
      else setMessage("Check your email for a password reset link.");
      setLoading(false);
      return;
    }

    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}${redirectTo}` },
      });
      if (error) setError(error.message);
      else setMessage("Check your email to confirm your account.");
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) setError(error.message);
      else router.push(redirectTo);
    }
    setLoading(false);
  };

  const handleGoogle = async () => {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}${redirectTo}` },
    });
  };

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
          maxWidth: 420,
          boxShadow: "0 1px 3px rgba(26,26,46,0.08)",
        }}
      >
        <h1
          style={{
            fontSize: "1.75rem",
            color: "#1a1a2e",
            marginBottom: 4,
          }}
        >
          {mode === "forgot" ? "Reset Password" : "Account Access"}
        </h1>
        <p
          style={{
            fontSize: "0.875rem",
            color: "#6b6b7a",
            marginBottom: 28,
          }}
        >
          {mode === "forgot"
            ? "Enter your email to receive a reset link."
            : "One account for buyers and customers."}
        </p>

        {mode !== "forgot" && (
          <>
            <button
              onClick={handleGoogle}
              style={{
                width: "100%",
                background: "#ffffff",
                border: "1px solid rgba(26,26,46,0.2)",
                borderRadius: 4,
                padding: "10px 16px",
                fontSize: "0.875rem",
                fontWeight: 600,
                color: "#1a1a2e",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                marginBottom: 20,
              }}
            >
              <span>🌐</span> Continue with Google
            </button>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 20,
              }}
            >
              <div
                style={{ flex: 1, height: 1, background: "rgba(26,26,46,0.1)" }}
              />
              <span style={{ fontSize: "0.75rem", color: "#6b6b7a" }}>or</span>
              <div
                style={{ flex: 1, height: 1, background: "rgba(26,26,46,0.1)" }}
              />
            </div>
          </>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label
              style={{
                fontSize: "0.8125rem",
                fontWeight: 600,
                color: "#1a1a2e",
                display: "block",
                marginBottom: 6,
              }}
            >
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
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

          {mode !== "forgot" && (
            <div style={{ marginBottom: 20 }}>
              <label
                style={{
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  color: "#1a1a2e",
                  display: "block",
                  marginBottom: 6,
                }}
              >
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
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
              {mode === "login" && (
                <button
                  type="button"
                  onClick={() => setMode("forgot")}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "0.8125rem",
                    color: "#006ca5",
                    cursor: "pointer",
                    padding: "4px 0",
                    marginTop: 6,
                  }}
                >
                  Forgot password?
                </button>
              )}
            </div>
          )}

          {error && (
            <p
              style={{
                fontSize: "0.875rem",
                color: "#dc2626",
                marginBottom: 12,
              }}
            >
              {error}
            </p>
          )}
          {message && (
            <p
              style={{
                fontSize: "0.875rem",
                color: "#16a34a",
                marginBottom: 12,
              }}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              background: "#006ca5",
              color: "#ffffff",
              fontWeight: 600,
              padding: "12px 20px",
              borderRadius: 4,
              fontSize: "0.875rem",
              border: "none",
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading
              ? "..."
              : mode === "forgot"
              ? "Send Reset Link"
              : mode === "signup"
              ? "Create Account"
              : "Sign In"}
          </button>
        </form>

        <div
          style={{
            marginTop: 20,
            textAlign: "center",
            fontSize: "0.8125rem",
            color: "#6b6b7a",
          }}
        >
          {mode === "login" ? (
            <>
              No account?{" "}
              <button
                onClick={() => { setMode("signup"); setError(""); }}
                style={{
                  background: "none",
                  border: "none",
                  color: "#006ca5",
                  fontWeight: 600,
                  cursor: "pointer",
                  padding: 0,
                  fontSize: "0.8125rem",
                }}
              >
                Sign up
              </button>
            </>
          ) : mode === "signup" ? (
            <>
              Have an account?{" "}
              <button
                onClick={() => { setMode("login"); setError(""); }}
                style={{
                  background: "none",
                  border: "none",
                  color: "#006ca5",
                  fontWeight: 600,
                  cursor: "pointer",
                  padding: 0,
                  fontSize: "0.8125rem",
                }}
              >
                Sign in
              </button>
            </>
          ) : (
            <button
              onClick={() => { setMode("login"); setError(""); }}
              style={{
                background: "none",
                border: "none",
                color: "#006ca5",
                fontWeight: 600,
                cursor: "pointer",
                padding: 0,
                fontSize: "0.8125rem",
              }}
            >
              Back to sign in
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
