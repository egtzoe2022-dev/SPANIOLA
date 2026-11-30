"use client";

import { useState } from "react";
import { CheckCircle2, Sparkles, Volume2 } from "lucide-react";
import { useApp } from "@/components/Providers";
import { ARGENTINE_CHARACTERS, type CharacterId } from "@/lib/character";
import { speakText, unlockSpeech } from "@/lib/speech";

export function CharacterSelector({
  inline = false,
  onSelected,
}: {
  inline?: boolean;
  onSelected?: (id: CharacterId) => void;
}) {
  const { character, setCharacter, pick, toast } = useApp();
  const [dismissed, setDismissed] = useState(false);

  if (!inline && (character !== null || dismissed)) return null;

  function choose(id: CharacterId) {
    unlockSpeech();
    setCharacter(id);
    const ch = ARGENTINE_CHARACTERS[id];
    speakText(ch.greetingEs, { lang: "es-AR", rate: 0.92, gender: id, preferRioplatense: true });
    toast(
      pick(
        `${ch.name} selected — using ${id === "boy" ? "male" : "female"} Argentine voice`,
        `تم اختيار ${ch.nameAr} — تفعيل صوت ${id === "boy" ? "ولد" : "بنت"} أرجنتيني`,
      ),
    );
    onSelected?.(id);
  }

  function previewVoice(id: CharacterId) {
    unlockSpeech();
    const ch = ARGENTINE_CHARACTERS[id];
    speakText(ch.greetingEs, { lang: "es-AR", rate: 0.92, gender: id, preferRioplatense: true });
  }

  const cards = (
    <div className="grid sm:grid-cols-2 gap-4">
      {(["boy", "girl"] as const).map((id) => {
        const ch = ARGENTINE_CHARACTERS[id];
        const active = character === id;
        return (
          <div
            key={id}
            className={`card lesson-card p-4 text-start transition h-full flex flex-col justify-between ${
              active ? "border-[var(--brand)] ring-2 ring-[var(--brand)]/25 bg-[var(--brand)]/5" : "hover:border-[var(--brand)]"
            }`}
          >
            <div>
              <div className="relative rounded-2xl overflow-hidden aspect-square mb-3 bg-[var(--surface-2)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ch.image}
                  alt={pick(ch.roleEn, ch.roleAr)}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2.5 start-2.5 chip !bg-black/65 !text-white !border-white/20 backdrop-blur">
                  🇦🇷 {id === "boy" ? pick("Boy Voice", "صوت ولد") : pick("Girl Voice", "صوت بنت")}
                </span>
                {active && (
                  <span className="absolute top-2.5 end-2.5 chip !bg-emerald-600 !text-white">
                    <CheckCircle2 size={13} /> {pick("Active", "مُختار")}
                  </span>
                )}
              </div>

              <h3 className="text-lg font-black">{pick(ch.name, `${ch.nameAr} (${ch.name})`)}</h3>
              <p className="text-xs font-semibold text-[var(--brand)] mt-0.5">{pick(ch.roleEn, ch.roleAr)}</p>
              <p className="text-xs muted mt-1.5 leading-relaxed">{pick(ch.attireEn, ch.attireAr)}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center gap-2">
              <button
                type="button"
                onClick={() => choose(id)}
                className={`btn btn-sm flex-1 ${active ? "btn-ghost" : "btn-primary"}`}
              >
                {active ? pick("Selected Coach ✓", "المدرب الحالي ✓") : pick(`Choose ${ch.name}`, `اختر ${ch.nameAr}`)}
              </button>
              <button
                type="button"
                onClick={() => previewVoice(id)}
                className="btn btn-outline btn-sm !px-3"
                aria-label={pick(`Preview ${ch.name}'s voice`, `استمع لصوت ${ch.nameAr}`)}
              >
                <Volume2 size={15} /> {pick("Voice", "صوت")}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );

  if (inline) {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-black">
          <Sparkles size={16} className="text-[var(--brand)]" />
          <span>{pick("Choose your Argentine guide & voice", "اختر شخصيتك الأرجنتينية وصوت المعلم")}</span>
        </div>
        {cards}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[85] bg-black/60 backdrop-blur-sm grid place-items-center p-4 overflow-y-auto">
      <div className="card p-6 md:p-7 w-full max-w-2xl pop space-y-4 my-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="chip !bg-sky-500/15 !text-sky-600 dark:!text-sky-300">
              🇦🇷 MARTINTO · {pick("Welcome", "أهلاً بك")}
            </span>
            <h2 className="text-2xl font-black mt-2">
              {pick("Choose your Argentine character & voice", "اختر شخصيتك الأرجنتينية بالزي التقليدي وصوتها")}
            </h2>
            <p className="text-xs sm:text-sm muted mt-1">
              {pick(
                "Pick Mateo (male Argentine voice) or Camila (female Argentine voice) dressed in traditional attire. You can switch anytime in Settings.",
                "اختر ماتيو (صوت ولد أرجنتيني) أو كاميلا (صوت بنت أرجنتينية) بالزي الأرجنتيني التقليدي — ويمكنك التبديل في أي وقت من الإعدادات.",
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              choose("boy");
              setDismissed(true);
            }}
            className="btn btn-ghost btn-sm"
            aria-label={pick("Skip for now", "تخطي الآن")}
          >
            ✕
          </button>
        </div>
        {cards}
      </div>
    </div>
  );
}
