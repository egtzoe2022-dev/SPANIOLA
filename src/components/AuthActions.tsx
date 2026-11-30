"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/components/Providers";

export function DemoButton({ label }: { label: string }) {
  const router = useRouter(); const { setUser, toast } = useApp(); const [busy, setBusy] = useState(false);
  async function go() {
    setBusy(true);
    try {
      const res = await fetch("/api/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "demo" }) });
      const data = await res.json().catch(() => ({ error: `Server error (${res.status})` }));
      setBusy(false);
      if (!res.ok) return toast(data.error || "Failed to load demo", "error");
      setUser(data.user); toast("Welcome back, Layla!"); router.push("/app"); router.refresh();
    } catch (err: any) {
      setBusy(false);
      toast(err?.message || "Connection error", "error");
    }
  }
  return <button onClick={go} disabled={busy} className="btn btn-primary">{busy ? "…" : label}</button>;
}

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter(); const { setUser, toast, pick } = useApp();
  const [form, setForm] = useState({ name: "", email: "", password: "", nativeLang: "en" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: mode, ...form }),
      });
      const data = await res.json().catch(() => ({ error: `Server error (${res.status}). Check database connection.` }));
      setBusy(false);
      if (!res.ok) { setError(data.error || "Authentication failed"); return; }
      setUser(data.user); toast(mode === "login" ? "Welcome back!" : "Your MARTINTO account is ready");
      router.push(mode === "register" ? "/onboarding" : "/app"); router.refresh();
    } catch (err: any) {
      setBusy(false);
      setError(err?.message || "Connection error. Please try again.");
    }
  }
  async function guest() {
    setBusy(true);
    try {
      const res = await fetch("/api/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "guest", nativeLang: form.nativeLang }) });
      const data = await res.json().catch(() => ({ error: `Server error (${res.status})` }));
      setBusy(false);
      if (!res.ok) { setError(data.error || "Failed to continue as guest"); return; }
      setUser(data.user); router.push("/app"); router.refresh();
    } catch (err: any) {
      setBusy(false);
      setError(err?.message || "Connection error.");
    }
  }
  return (
    <div className="card p-6 md:p-8 w-full max-w-md pop">
      <h1 className="text-2xl font-extrabold mb-1">{mode === "login" ? pick("Welcome back", "مرحباً بعودتك") : pick("Start speaking Spanish", "ابدأ بالتحدث بالإسبانية")}</h1>
      <p className="muted text-sm mb-6">{mode === "login" ? pick("Continue your journey exactly where you left off.", "أكمل رحلتك من حيث توقفت.") : pick("Free forever. Learn at your own pace, online or off.", "مجاني للأبد. تعلّم بوتيرتك، متصلاً أو بدون اتصال.")}</p>
      <form onSubmit={submit} className="space-y-3">
        {mode === "register" && <>
          <label className="block text-xs font-bold muted mb-1">{pick("Your name", "اسمك")}<input className="mt-1" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Layla" /></label>
          <label className="block text-xs font-bold muted mb-1">{pick("I speak", "لغتي الأم")}
            <select className="mt-1" value={form.nativeLang} onChange={(e) => setForm({ ...form, nativeLang: e.target.value })}><option value="en">English</option><option value="ar">العربية</option></select>
          </label>
        </>}
        <label className="block text-xs font-bold muted mb-1">{pick("Email", "البريد الإلكتروني")}<input className="mt-1" required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" dir="ltr" /></label>
        <label className="block text-xs font-bold muted mb-1">{pick("Password", "كلمة المرور")}<input className="mt-1" required type="password" minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" /></label>
        {error && <div className="text-sm text-rose-500 bg-rose-500/10 rounded-xl p-3">{error}</div>}
        <button className="btn btn-primary w-full" disabled={busy}>{busy ? "…" : mode === "login" ? pick("Sign in", "تسجيل الدخول") : pick("Create account", "إنشاء حساب")}</button>
      </form>
      <div className="flex items-center gap-3 my-5 text-xs muted"><span className="h-px bg-[var(--border)] flex-1" />{pick("or", "أو")}<span className="h-px bg-[var(--border)] flex-1" /></div>
      <div className="grid grid-cols-2 gap-2">
        <button onClick={guest} className="btn btn-ghost">{pick("Continue as guest", "متابعة كضيف")}</button>
        <DemoButton label={pick("Try demo", "جرّب العرض")} />
      </div>
      <p className="text-center text-xs muted mt-5">{mode === "login" ? pick("New to MARTINTO?", "جديد على مارتينتو؟") : pick("Already have an account?", "لديك حساب بالفعل؟")} <a className="text-[var(--brand)] font-bold" href={mode === "login" ? "/register" : "/login"}>{mode === "login" ? pick("Create one", "أنشئ حساباً") : pick("Sign in", "دخول")}</a></p>
    </div>
  );
}
