"use client";

import { ArrowLeft, CheckCircle2, Eye, EyeOff, LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";

function LoginForm() {
  const params = useSearchParams();
  const [mode, setMode] = useState<"login" | "signup">(params.get("mode") === "signup" ? "signup" : "login");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const data = new FormData(event.currentTarget);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      password: String(data.get("password") || ""),
    };

    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || "Authentication failed.");
      window.location.href = "/";
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-brand">
        <Link href="/" className="auth-back"><ArrowLeft size={16} /> Back to Pathways AI</Link>
        <div className="auth-brand-copy">
          <span className="auth-icon"><Sparkles /></span>
          <h1>Turn your experience into interview confidence.</h1>
          <p>Securely store your target role, resume analysis and preparation progress in one focused workspace.</p>
          <ul>
            <li><CheckCircle2 /> Private resume processing</li>
            <li><CheckCircle2 /> Evidence-based ATS feedback</li>
            <li><CheckCircle2 /> Role-specific live jobs</li>
          </ul>
        </div>
        <p className="auth-security"><ShieldCheck /> Encrypted session · Secure password hashing · Private by design</p>
      </section>
      <section className="auth-form-section">
        <div className="auth-form-card">
          <div className="auth-logo"><span className="logo-mark"><span /><span /><span /></span>Pathways <b>AI</b></div>
          <span className="section-label">{mode === "login" ? "WELCOME BACK" : "START YOUR PLAN"}</span>
          <h2>{mode === "login" ? "Sign in to your workspace" : "Create your account"}</h2>
          <p>{mode === "login" ? "Continue your interview preparation." : "Get a personalised resume and interview plan."}</p>
          <form onSubmit={submit}>
            {mode === "signup" && (
              <label>Full name<input name="name" autoComplete="name" placeholder="Alex Morgan" required minLength={2} /></label>
            )}
            <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
            <label>Password
              <div className="password-field">
                <input name="password" type={showPassword ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"} placeholder={mode === "login" ? "Enter your password" : "10+ characters with a number"} required minLength={mode === "signup" ? 10 : 1} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff /> : <Eye />}</button>
              </div>
            </label>
            {error && <div className="auth-error" role="alert">{error}</div>}
            <button className="button button--wide" disabled={loading}>{loading ? "Please wait…" : mode === "login" ? "Sign in securely" : "Create secure account"}</button>
          </form>
          <div className="auth-switch">
            {mode === "login" ? "New to Pathways AI?" : "Already have an account?"}
            <button onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); }}>
              {mode === "login" ? "Create an account" : "Sign in"}
            </button>
          </div>
          <div className="auth-demo"><LockKeyhole /><span>Just exploring?</span><Link href="/">Try the demo without an account</Link></div>
        </div>
      </section>
    </main>
  );
}

export default function LoginPage() {
  return <Suspense fallback={<main className="auth-page" />}><LoginForm /></Suspense>;
}
