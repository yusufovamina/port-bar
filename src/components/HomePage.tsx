"use client";

import { Events } from "@/components/Events";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Karaoke } from "@/components/Karaoke";
import { Location } from "@/components/Location";
import { Marquee } from "@/components/Marquee";
import { Menu } from "@/components/Menu";
import { LanguageProvider } from "@/i18n/LanguageProvider";

export function HomePage() {
  return (
    <LanguageProvider>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Events />
        <Karaoke />
        <Menu />
        <Location />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
