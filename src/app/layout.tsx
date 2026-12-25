import type { Metadata } from "next";
import { Heebo, IBM_Plex_Mono, Oswald, Rubik } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--font-oswald",
  preload: true,
});

const rubik = Rubik({
  subsets: ["hebrew", "cyrillic", "latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
  variable: "--font-rubik",
  preload: true,
});

const heebo = Heebo({
  subsets: ["latin", "hebrew"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
  variable: "--font-heebo",
  preload: true,
});

const mono = IBM_Plex_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-mono",
  preload: true,
});

export const metadata: Metadata = {
  title: "PORT BAR — karaoke & events, Haifa",
  description:
    "Karaoke bar at Pier 9, Haifa Port. Championship, quizzes, stand-up, lectures, movies, 90s disco, birthdays, craft beer. 18+.",
};

const bootLocale = `(function(){try{var k='port-lang';var l=localStorage.getItem(k);if(l!=='he'&&l!=='en'&&l!=='ru'){var n=(navigator.language||'en').toLowerCase();l=(n.indexOf('he')===0||n.indexOf('iw')===0)?'he':(n.indexOf('ru')===0?'ru':'en');}document.documentElement.lang=l;document.documentElement.dir=l==='he'?'rtl':'ltr';}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${oswald.variable} ${rubik.variable} ${heebo.variable} ${mono.variable}`}
    >
      <head>
        <link rel="preload" href="/cow.png" as="image" />
        <link rel="preload" href="/grain.svg" as="image" type="image/svg+xml" />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: bootLocale }} />
        {children}
      </body>
    </html>
  );
}
