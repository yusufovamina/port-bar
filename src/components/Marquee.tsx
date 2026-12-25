"use client";

import { useI18n } from "@/i18n/LanguageProvider";

export function Marquee() {
  const { t } = useI18n();
  const items = [...t.marquee, ...t.marquee];

  return (
    <div className="by3 bg-magenta">
      <div className="marquee py-2">
        <div className="marquee-track">
          {items.map((word, i) => (
            <span
              key={`${word}-${i}`}
              className="display px-5 text-2xl text-ink sm:text-4xl"
            >
              {word}
              <span className="ps-5 text-ink">/</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
