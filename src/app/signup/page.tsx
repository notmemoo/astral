"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function SignUpPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        setError(error.message);
      } else {
        // Redirect to onboarding to collect birth data
        router.push("/onboarding");
      }
    } catch {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-void flex items-center justify-center px-6 py-12">
      {/* Background accent */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-gold/[0.02] rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <Link href="/" className="block text-center mb-12">
          <span className="font-display text-3xl font-light tracking-wide text-ivory-100">
            Astral
          </span>
        </Link>

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="font-display text-3xl font-light mb-3">
            Begin your journey
          </h1>
          <p className="text-ivory-500 text-sm">
            Create your account to generate your natal chart
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSignUp} className="space-y-6">
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-xs tracking-widest uppercase text-ivory-500 mb-2"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-void-800 border border-ivory-500/20 px-4 py-3 text-ivory-100 placeholder-ivory-600 focus:border-accent-gold focus:outline-none transition-colors duration-300"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs tracking-widest uppercase text-ivory-500 mb-2"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-void-800 border border-ivory-500/20 px-4 py-3 text-ivory-100 placeholder-ivory-600 focus:border-accent-gold focus:outline-none transition-colors duration-300"
              placeholder="At least 8 characters"
            />
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-xs tracking-widest uppercase text-ivory-500 mb-2"
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full bg-void-800 border border-ivory-500/20 px-4 py-3 text-ivory-100 placeholder-ivory-600 focus:border-accent-gold focus:outline-none transition-colors duration-300"
              placeholder="Repeat your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent-gold text-void-950 py-4 text-xs tracking-widest uppercase font-medium hover:bg-ivory-100 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-ivory-500/20" />
          <span className="text-xs text-ivory-600">or</span>
          <div className="flex-1 h-px bg-ivory-500/20" />
        </div>

        {/* OAuth buttons */}
        <button
          type="button"
          className="w-full border border-ivory-500/20 py-4 text-xs tracking-widest uppercase text-ivory-300 hover:bg-ivory-500/10 transition-colors duration-300 flex items-center justify-center gap-3"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Continue with Google
        </button>

        {/* Sign in link */}
        <p className="text-center mt-8 text-sm text-ivory-500">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-ivory-100 hover:text-accent-gold transition-colors duration-300"
          >
            Sign in
          </Link>
        </p>

        {/* Terms */}
        <p className="text-center mt-6 text-xs text-ivory-600">
          By creating an account, you agree to our{" "}
          <Link href="/terms" className="text-ivory-500 hover:text-ivory-300">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-ivory-500 hover:text-ivory-300">
            Privacy Policy
          </Link>
        </p>
      </div>
    </main>
  );
}

