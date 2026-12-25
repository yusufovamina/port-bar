"use client";

import { useEffect, useState } from "react";
import { CowSticker } from "@/components/CowSticker";
import { useI18n, whatsappHref } from "@/i18n/LanguageProvider";
import { locales, type Locale } from "@/i18n/dictionary";

const nav = [
  { href: "#events", key: "navEvents" as const },
  { href: "#karaoke", key: "navKaraoke" as const },
  { href: "#menu", key: "navMenu" as const },
  { href: "#visit", key: "navVisit" as const },
];

export function Header() {
  const { t, locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="paper-noise sticky top-0 z-50 bb3">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-3 focus:top-3 focus:z-50 focus:bg-acid focus:px-3 focus:py-2 focus:text-ink"
      >
        {t.skip}
      </a>
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-3 py-2 sm:px-5">
        <a href="#top" className="flex items-center gap-2">
          <CowSticker alt={t.cowAria} className="h-11 w-11" rotate={-8} />
          <span className="leading-none">
            <span className="display block text-[1.35rem] text-ink">{t.brand}</span>
            <span className="mono block text-[0.65rem] text-ink">{t.brandBar}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mono px-2 py-1 text-[0.72rem] text-ink hover:bg-acid"
            >
              {t[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch locale={locale} setLocale={setLocale} label={t.langLabel} t={t} />
          <span className="hidden md:contents">
            <a
              href={whatsappHref(t.whatsappPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-magenta text-[0.85rem]"
            >
              {t.ctaBook}
            </a>
          </span>
          <button
            type="button"
            className="outline bg-acid px-2 py-1 font-black text-ink md:hidden"
            aria-expanded={open}
            aria-label={open ? t.closeMenu : t.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t.closeMenu : t.openMenu}
          </button>
        </div>
      </div>

      {open ? (
        <div className="bt3 bg-magenta px-4 py-5 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="display text-3xl text-ink"
                onClick={() => setOpen(false)}
              >
                {t[item.key]}
              </a>
            ))}
            <a
              href={whatsappHref(t.whatsappPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-paper mt-3 w-fit"
            >
              {t.ctaBook}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function LanguageSwitch({
  locale,
  setLocale,
  label,
  t,
}: {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  label: string;
  t: { langHe: string; langEn: string; langRu: string };
}) {
  const names: Record<Locale, string> = {
    he: t.langHe,
    en: t.langEn,
    ru: t.langRu,
  };

  return (
    <div
      role="group"
      aria-label={label}
      dir="ltr"
      className="tape"
      style={{ transform: "rotate(-2deg)" }}
    >
      {locales.map((code, i) => (
        <span key={code}>
          {i > 0 ? <span className="px-0.5">|</span> : null}
          <button
            type="button"
            aria-pressed={locale === code}
            onClick={() => setLocale(code)}
            className={locale === code ? "bg-ink px-1 text-acid" : "px-1"}
          >
            {names[code]}
          </button>
        </span>
      ))}
    </div>
  );
}
