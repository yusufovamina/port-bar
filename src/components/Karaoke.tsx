"use client";

import { CowSticker } from "@/components/CowSticker";
import { Ltr } from "@/components/Price";
import { useI18n } from "@/i18n/LanguageProvider";

export function Karaoke() {
  const { t } = useI18n();

  return (
    <section id="karaoke" className="cut relative bg-cyan px-4 py-16 text-ink sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-[1400px] items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mono">{t.karaokeKicker}</p>
          <h2 className="display mt-2 text-[clamp(3rem,9vw,6.5rem)]">{t.karaokeTitle}</h2>
          <p className="mt-4 max-w-md text-xl">{t.karaokeLead}</p>
          <p className="mt-6 max-w-lg">{t.karaokeNote}</p>
        </div>

        <div className="relative">
          <CowSticker
            alt={t.cowAria}
            className="absolute -top-10 end-0 z-10 h-24 w-24 sm:h-32 sm:w-32"
            rotate={-12}
          />
          <div className="outline bg-ink p-6 text-paper sm:p-8">
            <p className="mono text-cyan">{t.karaokePriceLabel}</p>
            <p className="display mt-1 text-7xl text-acid">
              <Ltr>{t.karaokePrice}</Ltr>
            </p>
            <div className="mt-8 grid gap-5">
              <div className="bt3 border-paper/30 pt-4">
                <p className="mono text-[0.7rem] text-cyan">{t.karaokeNoTablesTitle}</p>
                <p className="mt-1 text-lg font-bold">{t.karaokeNoTables}</p>
              </div>
              <div className="bt3 border-paper/30 pt-4">
                <p className="mono text-[0.7rem] text-cyan">{t.karaokeAgeTitle}</p>
                <p className="display mt-1 text-5xl text-signal">
                  <Ltr>{t.karaokeAge}</Ltr>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
