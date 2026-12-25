"use client";

import { Ltr } from "@/components/Price";
import { useI18n } from "@/i18n/LanguageProvider";

export function Menu() {
  const { t } = useI18n();
  const rows = [
    { title: t.menuCocktails, price: t.menuCocktailsPrice, text: t.menuCocktailsText },
    { title: t.menuShots, price: t.menuShotsPrice, text: t.menuShotsText },
    { title: t.menuSeasonal, price: t.menuSeasonalPrice, text: t.menuSeasonalText },
  ];

  return (
    <section id="menu" className="paper-noise px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="mono">{t.menuKicker}</p>
          <h2 className="display mt-2 text-[clamp(3rem,8vw,6rem)]">{t.menuTitle}</h2>
          <p className="mt-4 max-w-sm text-lg">{t.menuLead}</p>
        </div>

        <div
          className="outline relative bg-paper p-6 font-[family-name:var(--font-mono)] sm:p-10"
          style={{ transform: "rotate(1.2deg)" }}
        >
          <div className="absolute -top-3 start-10 tape" style={{ transform: "rotate(-4deg)" }}>
            {t.receiptHead}
          </div>
          <p className="mono text-center text-[0.7rem]">{t.receiptHead}</p>
          <div className="mt-6 space-y-5">
            {rows.map((row) => (
              <div key={row.title} className="bb3 pb-4 last:border-b-0">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="display text-3xl sm:text-4xl">{row.title}</h3>
                  <span className="display text-2xl">
                    <Ltr>{row.price}</Ltr>
                  </span>
                </div>
                <p className="mt-1 font-[family-name:var(--font-heebo)] text-sm">{row.text}</p>
              </div>
            ))}
          </div>
          <p className="mono mt-6 text-center text-[0.7rem]">{t.receiptFoot}</p>
        </div>
      </div>
    </section>
  );
}
