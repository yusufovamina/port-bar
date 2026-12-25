"use client";

import { CowSticker } from "@/components/CowSticker";
import { Tape } from "@/components/Marks";
import { useI18n } from "@/i18n/LanguageProvider";

const layout = [
  { rotate: -2, bg: "bg-magenta", featured: true },
  { rotate: 3, bg: "bg-cyan", featured: false },
  { rotate: -4, bg: "bg-paper", featured: false },
  { rotate: 2, bg: "bg-signal text-paper", featured: false },
  { rotate: -1, bg: "bg-paper", featured: false },
  { rotate: 4, bg: "bg-acid", featured: false },
];

export function Events() {
  const { t } = useI18n();

  return (
    <section id="events" className="relative overflow-x-clip bg-ink px-4 py-16 sm:px-8 sm:py-24">
      <p className="mono mb-3 text-cyan">{t.eventsKicker}</p>
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-6">
        <h2 className="display max-w-xl text-[clamp(3.2rem,10vw,7.5rem)] text-paper">
          {t.eventsTitle}
        </h2>
        <p className="max-w-md text-pretty text-paper/80">{t.eventsLead}</p>
      </div>

      <div className="relative mt-12 pb-8">
        <CowSticker
          alt={t.cowAria}
          className="pointer-events-none absolute -bottom-6 -end-10 z-0 hidden h-36 w-36 lg:block"
          rotate={18}
        />
        <div className="relative grid gap-6 md:grid-cols-6">
          {t.events.map((event, i) => {
            const look = layout[i] ?? layout[1];
            const span = look.featured
              ? "md:col-span-4 md:row-span-2"
              : "md:col-span-2";
            return (
              <article
                key={event.id}
                className={`ticket ${look.bg} ${span} p-5 sm:p-6`}
                style={{ transform: `rotate(${look.rotate}deg)` }}
              >
                <div className="flex items-start justify-between gap-3">
                  <Tape rotate={look.rotate * -1}>{event.tag}</Tape>
                  <span className="mono text-[0.7rem]">0{i + 1}</span>
                </div>
                <div className="perf mt-4 pt-4">
                  <h3
                    className={`display ${look.featured ? "text-5xl sm:text-7xl" : "text-3xl"}`}
                  >
                    {event.title}
                  </h3>
                  <p className={`mt-3 leading-snug ${look.featured ? "max-w-md text-lg" : "text-sm"}`}>
                    {event.text}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
