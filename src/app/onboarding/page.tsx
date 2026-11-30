"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CharacterSelector } from "@/components/CharacterSelector";
import { useApp } from "@/components/Providers";

const questions = [
  { q: "Can you greet someone in Spanish?", ar: "هل تستطيع تحية شخص بالإسبانية؟", options: ["No, not yet", "Hola, ¿qué tal?", "I can hold a conversation"] },
  { q: "Which sentence feels comfortable?", ar: "أي جملة تشعر أنها مريحة لك؟", options: ["I am learning Spanish", "I ordered dinner yesterday", "I'd like to discuss the nuance"] },
  { q: "Why are you learning?", ar: "لماذا تتعلم الإسبانية؟", goal: true, options: ["Everyday conversation", "Travel", "Work", "Exams", "Reading"] },
];

export default function OnboardingPage() {
  const { pick, toast } = useApp();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const item = questions[step];
  function next(index: number) {
    const nextAnswers = [...answers, index]; setAnswers(nextAnswers);
    if (step < questions.length - 1) setStep(step + 1);
    else {
      const score = nextAnswers.slice(0, 2).reduce((a, b) => a + b, 0);
      const level = score >= 4 ? "B1" : score >= 2 ? "A2" : "A1";
      const goalMap = ["conversation", "travel", "work", "exam", "reading"];
      fetch("/api/profile", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ targetLevel: level, goal: goalMap[nextAnswers[2]] ?? "conversation" }) })
        .then(() => { toast(`Starting path at ${level}`); router.push("/app"); router.refresh(); });
    }
  }
  return <main className="min-h-screen hero-gradient grid place-items-center p-5">
    <div className="card p-7 w-full max-w-2xl pop space-y-6">
      <CharacterSelector inline />
      <div className="border-t border-[var(--border)] pt-5">
        <div className="text-xs muted font-bold mb-2">{pick("Step", "الخطوة")} {step + 1} / {questions.length}</div>
        <div className="progress-track mb-6"><div className="progress-fill" style={{ width: `${((step + 1) / questions.length) * 100}%` }} /></div>
        <h1 className="text-2xl font-black mb-2">{pick(item.q, item.ar)}</h1>
        <p className="muted text-sm mb-5">{pick("There are no wrong answers — this sets your starting point.", "لا توجد إجابات خاطئة — هذا يحدد نقطة بدايتك.")}</p>
        <div className="space-y-2">{item.options.map((o, i) => <button key={o} onClick={() => next(i)} className="w-full text-start rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 font-semibold hover:border-[var(--brand)] hover:bg-indigo-500/5 transition">{o} <span className="float-end muted">→</span></button>)}</div>
      </div>
    </div>
  </main>;
}
