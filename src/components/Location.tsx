"use client";

import { CowSticker } from "@/components/CowSticker";
import { Ltr } from "@/components/Price";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, MAPS_URL, WHATSAPP_DISPLAY } from "@/lib/constants";
import { useI18n, whatsappHref } from "@/i18n/LanguageProvider";

export function Location() {
  const { t } = useI18n();

  return (
    <section id="visit" className="relative overflow-hidden bg-magenta px-4 py-16 text-ink sm:px-8 sm:py-24">
      <CowSticker
        alt={t.cowAria}
        className="pointer-events-none absolute -bottom-16 -start-10 h-48 w-48 sm:h-64 sm:w-64"
        rotate={-22}
      />
      <div className="relative mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-2">
        <div>
          <p className="mono">{t.visitKicker}</p>
          <h2 className="display mt-2 text-[clamp(3.4rem,10vw,7rem)]">{t.visitTitle}</h2>
          <p className="mt-4 max-w-md text-xl">{t.visitLead}</p>
          <dl className="mt-8 space-y-3">
            <div className="outline bg-paper p-4" style={{ transform: "rotate(-1.5deg)" }}>
              <dt className="mono text-[0.7rem]">{t.addressLabel}</dt>
              <dd className="display text-3xl">
                <Ltr>{t.address}</Ltr>
              </dd>
              <dd>
                <Ltr>{t.neighborhood}</Ltr>
              </dd>
            </div>
            <div className="outline bg-ink p-4 text-paper" style={{ transform: "rotate(1.8deg)" }}>
              <dt className="mono text-[0.7rem] text-cyan">WhatsApp</dt>
              <dd className="text-2xl font-black">
                <a href={whatsappHref(t.whatsappPrefill)}>
                  <Ltr>{WHATSAPP_DISPLAY}</Ltr>
                </a>
              </dd>
            </div>
            <div className="outline bg-acid p-4" style={{ transform: "rotate(-2.5deg)" }}>
              <dt className="mono text-[0.7rem]">{t.instagramCta}</dt>
              <dd className="text-2xl font-black">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  <Ltr>{INSTAGRAM_HANDLE}</Ltr>
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <div className="flex flex-col justify-end gap-4">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-paper w-fit"
          >
            {t.mapsCta}
          </a>
          <a
            href={whatsappHref(t.whatsappPrefill)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ink w-fit"
          >
            {t.ctaBook}
          </a>
          <p className="display text-[clamp(4rem,12vw,8rem)] leading-none text-ink/20">
            18+
          </p>
        </div>
      </div>
    </section>
  );
}
