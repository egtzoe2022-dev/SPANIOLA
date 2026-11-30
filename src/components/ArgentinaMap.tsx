"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Compass,
  MapPin,
  Maximize2,
  Pause,
  Play,
  Shirt,
  Sparkles,
  UtensilsCrossed,
  Volume2,
  ZoomIn,
} from "lucide-react";
import { useApp } from "@/components/Providers";
import { Tilt3D } from "@/components/Tilt3D";
import { ARGENTINA_REGIONS, type ArgentinaRegionId } from "@/lib/argentina-regions";
import { speakText, stopSpeaking, unlockSpeech } from "@/lib/speech";

const SHORT_PIN_LABELS: Record<ArgentinaRegionId, string> = {
  noroeste: "NOA · Salta",
  litoral: "Iguazú",
  cuyo: "Cuyo · Andes",
  "pampa-cordoba": "Pampa",
  "buenos-aires": "Buenos Aires",
  patagonia: "Patagonia",
};

export function ArgentinaMapView() {
  const { pick, character, toast } = useApp();
  const [selectedId, setSelectedId] = useState<ArgentinaRegionId>("buenos-aires");
  const [pickedQuiz, setPickedQuiz] = useState<Record<string, number>>({});
  const [solvedRegions, setSolvedRegions] = useState<string[]>([]);
  const [zoomFocus, setZoomFocus] = useState(false);
  const [liveTour, setLiveTour] = useState(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  const region = useMemo(
    () => ARGENTINA_REGIONS.find((r) => r.id === selectedId) ?? ARGENTINA_REGIONS[0],
    [selectedId],
  );

  useEffect(() => {
    if (!liveTour) return;
    const timer = window.setInterval(() => {
      setSelectedId((prev) => {
        const idx = ARGENTINA_REGIONS.findIndex((r) => r.id === prev);
        const next = ARGENTINA_REGIONS[(idx + 1) % ARGENTINA_REGIONS.length];
        speakText(next.localPhrase.es, { lang: "es-AR", rate: 0.92, gender: character ?? undefined });
        return next.id;
      });
    }, 5200);
    return () => window.clearInterval(timer);
  }, [liveTour, character]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  function speakPhrase(text: string) {
    unlockSpeech();
    speakText(text, { lang: "es-AR", rate: 0.92, gender: character ?? undefined });
  }

  function selectRegion(id: ArgentinaRegionId, speakNow = true) {
    setSelectedId(id);
    if (speakNow) {
      const target = ARGENTINA_REGIONS.find((r) => r.id === id);
      if (target) speakPhrase(target.localPhrase.es);
    }
  }

  function toggleTour() {
    unlockSpeech();
    setLiveTour((prev) => {
      const next = !prev;
      if (next) {
        setZoomFocus(true);
        speakPhrase(region.localPhrase.es);
      } else {
        stopSpeaking();
      }
      return next;
    });
  }

  function answerQuiz(idx: number) {
    setPickedQuiz((prev) => ({ ...prev, [region.id]: idx }));
    if (idx === region.quiz.correctIndex) {
      if (!solvedRegions.includes(region.id)) {
        setSolvedRegions((s) => [...s, region.id]);
      }
      toast(pick("¡Excelente! Culture point unlocked.", "ممتاز! تم فتح نقطة الثقافة بنجاح."));
    } else {
      toast(pick("Check the cards above and try again!", "راجع تفاصيل المنطقة وحاول مجدداً!"), "error");
    }
  }

  return (
    <div className="space-y-6 pop">
      <Tilt3D intensity={4}>
        <div className="card p-0 overflow-hidden border-[var(--brand)]/25">
          <div className="relative h-52 sm:h-64 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/maps/argentina-anime.jpg"
              alt={pick("Anime cultural atlas of Argentina", "أطلس الأرجنتين الثقافي بأسلوب الأنمي")}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
            <div className="absolute bottom-4 inset-x-4 sm:inset-x-6 flex flex-wrap items-end justify-between gap-3 text-white">
              <div>
                <span className="chip !bg-sky-500/30 !text-sky-100 !border-white/25 backdrop-blur">
                  🇦🇷 {pick("3D Living Atlas · Anime Culture", "أطلس الأرجنتين الحي — خريطة تفاعلية 3D")}
                </span>
                <h1 className="text-2xl sm:text-3xl font-black mt-2">
                  {pick("Explore Every Region of Argentina", "استكشف مناطق الأرجنتين: اللبس والأكل والمعالم")}
                </h1>
                <p className="text-xs sm:text-sm text-white/80 max-w-xl mt-1">
                  {pick(
                    "Tap any glowing pin on the raised 3D relief map to glide into that province, hear its Spanish, and explore clothing, food, and famous places.",
                    "اضغط على أي نقطة متوهجة على الخريطة البارزة ثلاثية الأبعاد للتقريب التفاعلي، وسماع العبارة المحلية، واستكشاف اللبس والأكل والمعالم.",
                  )}
                </p>
              </div>
              <div className="chip !bg-emerald-500/30 !text-white !border-white/20 backdrop-blur">
                <CheckCircle2 size={14} /> {solvedRegions.length} / {ARGENTINA_REGIONS.length}{" "}
                {pick("Explored", "مناطق مُتقنة")}
              </div>
            </div>
          </div>
        </div>
      </Tilt3D>

      <div className="grid lg:grid-cols-[0.95fr_1.35fr] gap-5 items-start">
        <div className="card p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-black text-sm">
              <Compass size={17} className="text-[var(--brand)]" />
              <span>{pick("Interactive Regions Map", "الخريطة التفاعلية الحية")}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoomFocus((z) => !z)}
                className={`btn btn-sm !px-2.5 ${zoomFocus ? "btn-primary" : "btn-ghost"}`}
              >
                {zoomFocus ? <Maximize2 size={13} /> : <ZoomIn size={13} />}
                <span>{zoomFocus ? pick("Full", "كاملة") : pick("Zoom", "تقريب")}</span>
              </button>
              <button
                type="button"
                onClick={toggleTour}
                className={`btn btn-sm !px-2.5 ${liveTour ? "btn-accent" : "btn-outline"}`}
              >
                {liveTour ? <Pause size={13} /> : <Play size={13} />}
                <span>{liveTour ? pick("Pause Tour", "إيقاف") : pick("Live Tour", "جولة حية")}</span>
              </button>
            </div>
          </div>

          <div
            className="relative rounded-3xl overflow-hidden border border-[var(--border)] shadow-xl bg-[#d6c29f]"
            onPointerMove={(e) => {
              if (e.pointerType === "touch" || zoomFocus) return;
              const r = e.currentTarget.getBoundingClientRect();
              const rx = (0.5 - (e.clientY - r.top) / Math.max(1, r.height)) * 5;
              const ry = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 5;
              setTilt({ rx, ry });
            }}
            onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
          >
            <div
              className="relative w-full transition-transform duration-700 ease-out will-change-transform"
              style={{
                transformOrigin: `${region.mapX}% ${region.mapY}%`,
                transform: zoomFocus
                  ? `scale(1.68)`
                  : `perspective(1100px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/maps/argentina-3d-relief.jpg"
                alt={pick("3D Relief Interactive Map of Argentina", "خريطة الأرجنتين البارزة ثلاثية الأبعاد")}
                className="w-full h-auto block select-none"
                draggable={false}
              />

              {/* Subtle living atmospheric sheen over the 3D relief */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-sky-500/5 via-transparent to-amber-300/10"
              />

              {/* Interactive live hotspots pinned on top of every Argentine region */}
              {ARGENTINA_REGIONS.map((r) => {
                const active = r.id === selectedId;
                const solved = solvedRegions.includes(r.id);
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      setLiveTour(false);
                      selectRegion(r.id, true);
                    }}
                    style={{ left: `${r.mapX}%`, top: `${r.mapY}%` }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none z-10"
                    aria-label={pick(r.nameEn, r.nameAr)}
                  >
                    {active && (
                      <span
                        className="absolute -inset-3 rounded-full animate-ping opacity-65"
                        style={{ backgroundColor: r.color }}
                      />
                    )}
                    <span
                      className={`relative flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-white shadow-lg transition-transform ${
                        active ? "scale-125" : "group-hover:scale-115"
                      }`}
                      style={{ backgroundColor: r.color }}
                    >
                      <span className="w-2 h-2 rounded-full bg-white" />
                      {solved && (
                        <span className="absolute -top-1 -end-1 w-3 h-3 rounded-full bg-emerald-500 border border-white text-[8px] text-white grid place-items-center font-black">
                          ✓
                        </span>
                      )}
                    </span>
                    <span
                      className={`mt-1 block whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-black shadow-md transition ${
                        active
                          ? "bg-slate-950/90 text-white ring-1 ring-white/40 scale-105"
                          : "bg-black/65 text-white/90 group-hover:bg-slate-950/90"
                      }`}
                    >
                      {SHORT_PIN_LABELS[r.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live floating region HUD inside the bottom of the map frame */}
            <div className="absolute bottom-2.5 inset-x-2.5 z-20 pointer-events-none">
              <div className="pointer-events-auto rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/15 px-3 py-2 text-white flex items-center justify-between gap-2 shadow-lg">
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-sky-300 truncate">
                    {region.badge} · {pick(region.provincesEn, region.provincesAr)}
                  </div>
                  <div className="text-xs font-black truncate">{pick(region.nameEn, region.nameAr)}</div>
                </div>
                <button
                  type="button"
                  onClick={() => speakPhrase(region.localPhrase.es)}
                  className="btn btn-primary btn-sm !py-1.5 !px-2.5 shrink-0"
                  aria-label={pick("Speak region phrase", "نطق جملة المنطقة")}
                >
                  <Volume2 size={14} />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {ARGENTINA_REGIONS.map((r) => {
              const active = r.id === selectedId;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setLiveTour(false);
                    selectRegion(r.id, false);
                  }}
                  className={`rounded-2xl border p-2.5 text-start text-xs font-bold transition min-h-[44px] ${
                    active ? "border-[var(--brand)] bg-[var(--brand)]/10" : "border-[var(--border)] hover:border-[var(--brand)]/50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="flex items-center gap-1.5 truncate">
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: r.color }} />
                      <span className="truncate">{pick(r.nameEn.split("(")[0].trim(), r.nameAr.split("(")[0].trim())}</span>
                    </span>
                    {solvedRegions.includes(r.id) && <span className="text-emerald-500">✓</span>}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip" style={{ color: region.color }}>
                  {region.badge}
                </span>
                <span className="chip">{pick(region.provincesEn, region.provincesAr)}</span>
              </div>
              <button
                type="button"
                onClick={() => speakPhrase(region.localPhrase.es)}
                className="btn btn-primary btn-sm"
              >
                <Volume2 size={15} /> {pick("Hear Region Phrase", "اسمع جملة المنطقة")}
              </button>
            </div>

            <div>
              <div className="text-xs font-bold text-[var(--brand)]" dir="ltr">
                {region.nameEs}
              </div>
              <h2 className="text-2xl font-black mt-0.5">{pick(region.nameEn, region.nameAr)}</h2>
              <p className="text-sm muted mt-1">{pick(region.vibeEn, region.vibeAr)}</p>
            </div>

            <div className="rounded-2xl soft p-4 space-y-1">
              <div className="font-bold text-sm" dir="ltr">
                “{region.localPhrase.es}”
              </div>
              <div className="text-xs muted">{pick(region.localPhrase.en, region.localPhrase.ar)}</div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="card p-5 space-y-3">
              <div className="flex items-center gap-2 font-black text-base">
                <span className="stat-icon bg-sky-500/12 text-sky-600 dark:text-sky-300">
                  <Shirt size={20} />
                </span>
                <div>
                  <div className="text-xs muted">{pick("Regional Clothing", "اللبس التقليدي")}</div>
                  <div className="text-sm font-black">{pick(region.clothing.titleEn, region.clothing.titleAr)}</div>
                </div>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm">
                {(pick("en", "ar") === "ar" ? region.clothing.itemsAr : region.clothing.itemsEn).map((item) => (
                  <li key={item} className="rounded-xl soft px-3 py-2">
                    ✦ {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-5 space-y-3">
              <div className="flex items-center gap-2 font-black text-base">
                <span className="stat-icon bg-orange-500/12 text-orange-600 dark:text-orange-300">
                  <UtensilsCrossed size={20} />
                </span>
                <div>
                  <div className="text-xs muted">{pick("Iconic Food & Drink", "الأكل والمشروبات")}</div>
                  <div className="text-sm font-black">{pick(region.food.titleEn, region.food.titleAr)}</div>
                </div>
              </div>
              <div className="space-y-2">
                {region.food.dishes.map((dish) => (
                  <div key={dish.nameEs} className="rounded-xl soft px-3 py-2 flex items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-xs sm:text-sm" dir="ltr">
                        {dish.nameEs}
                      </div>
                      <div className="text-xs muted">{pick(dish.descEn, dish.descAr)}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakPhrase(dish.nameEs)}
                      className="btn btn-ghost btn-sm !px-2 shrink-0"
                      aria-label={dish.nameEs}
                    >
                      <Volume2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card p-5 space-y-3">
            <div className="flex items-center gap-2 font-black text-base">
              <span className="stat-icon bg-emerald-500/12 text-emerald-600 dark:text-emerald-300">
                <MapPin size={20} />
              </span>
              <span>{pick("Famous Places & Landmarks", "الأماكن والمعالم المشهورة")}</span>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              {region.landmarks.map((lm) => (
                <div key={lm.nameEs} className="rounded-2xl border border-[var(--border)] p-3 space-y-1">
                  <div className="font-bold text-sm" dir="ltr">
                    {lm.nameEs}
                  </div>
                  <div className="text-xs muted">{pick(lm.noteEn, lm.noteAr)}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5 space-y-3 border-[var(--brand)]/25 bg-[var(--brand)]/5">
            <div className="flex items-center gap-2 font-black text-sm">
              <Sparkles size={16} className="text-[var(--brand)]" />
              <span>{pick("Quick Culture Check", "تحقق سريع من ثقافة المنطقة")}</span>
            </div>
            <div className="font-bold text-sm">{pick(region.quiz.questionEn, region.quiz.questionAr)}</div>
            <div className="grid sm:grid-cols-3 gap-2">
              {region.quiz.options.map((opt, idx) => {
                const chosen = pickedQuiz[region.id] === idx;
                const right = idx === region.quiz.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => answerQuiz(idx)}
                    className={`rounded-2xl border p-3 text-start text-xs sm:text-sm font-semibold transition min-h-[44px] ${
                      chosen
                        ? right
                          ? "border-emerald-500 bg-emerald-500/15"
                          : "border-rose-500 bg-rose-500/15"
                        : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--brand)]"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
