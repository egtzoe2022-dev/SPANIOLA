import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthActions";
import { getCurrentUser } from "@/lib/auth";
import Link from "next/link";

export const dynamic = "force-dynamic";
export default async function LoginPage() {
  if (await getCurrentUser()) redirect("/app");
  return <main className="min-h-screen hero-gradient grid place-items-center p-5">
    <div><div className="text-center mb-7"><Link href="/" className="inline-flex items-center gap-3 text-2xl font-black">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/logo.jpg" alt="MARTINTO Logo" className="w-10 h-10 rounded-2xl object-cover shadow-md border border-[var(--border)]" /><span>MARTINTO<span className="text-[var(--accent)]">.</span></span></Link></div><AuthForm mode="login" /></div>
  </main>;
}
