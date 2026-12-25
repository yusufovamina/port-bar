"use client";

import { CowSticker } from "@/components/CowSticker";
import { Ltr } from "@/components/Price";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/constants";
import { useI18n, whatsappHref } from "@/i18n/LanguageProvider";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="bg-ink px-4 py-10 text-paper sm:px-8">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-3">
          <CowSticker alt={t.cowAria} className="h-14 w-14" rotate={8} />
          <div>
            <p className="display text-3xl">{t.brand}</p>
            <p className="max-w-xs text-sm text-paper/80">{t.footerTag}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <span className="stamp h-12 w-12 text-[0.7rem] text-signal">{t.footerAge}</span>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="mono text-cyan">
            <Ltr>{INSTAGRAM_HANDLE}</Ltr>
          </a>
          <a href={whatsappHref(t.whatsappPrefill)} className="mono text-magenta">
            {t.ctaWhatsapp}
          </a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-[1400px] text-sm leading-snug text-acid">
        {t.disclaimer}
      </p>
      <p className="mx-auto mt-3 max-w-[1400px] mono text-[0.7rem] text-paper/50">
        {t.footerRights}
      </p>
    </footer>
  );
}
