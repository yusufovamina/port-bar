"use client";

import { CowSticker } from "@/components/CowSticker";
import { Arrow, Stamp18 } from "@/components/Marks";
import { useI18n, whatsappHref } from "@/i18n/LanguageProvider";

export function Hero() {
  const { t } = useI18n();
  const lines = [t.heroLine1, t.heroLine2, t.heroLine3];

  return (
    <section id="top" className="paper-noise relative overflow-hidden">
      <p className="mono pointer-events-none absolute inset-y-8 start-2 hidden text-[0.7rem] text-ink md:block">
        <span className="vert">{t.heroAside}</span>
      </p>

      <div className="relative mx-auto grid max-w-[1400px] items-end gap-6 px-4 pb-10 pt-8 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:pt-4">
        <div className="relative z-10 min-w-0">
          <p className="mono mb-4 inline-block bg-ink px-2 py-1 text-[0.7rem] text-paper">
            {t.heroAside}
          </p>
          <h1 className="display hero-crop text-[clamp(4.2rem,16vw,11rem)] text-ink">
            {lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="underline-scribble mt-5 max-w-md text-lg leading-snug">{t.heroSub}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={whatsappHref(t.whatsappPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-magenta"
            >
              {t.ctaWhatsapp}
            </a>
            <a href="#events" className="btn btn-cyan">
              {t.ctaWeek}
              <Arrow className="ms-2 h-4 w-10" />
            </a>
            <Stamp18 label={t.stamp18} />
          </div>
        </div>

        <div className="hero-cow relative mx-auto w-[min(78%,420px)] lg:me-4 lg:w-full">
          <div
            className="absolute -top-3 start-8 z-20 tape"
            style={{ transform: "rotate(-8deg)" }}
          >
            {t.tape}
          </div>
          <CowSticker alt={t.cowAria} className="w-full" rotate={4} priority />
          <p className="mono absolute -bottom-3 end-0 bg-signal px-2 py-1 text-[0.7rem] text-paper outline">
            {t.scrollHint} ↓
          </p>
        </div>
      </div>
    </section>
  );
}
