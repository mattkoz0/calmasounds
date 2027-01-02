import { guideCopy } from "../_components/product-guide-copy";
import { GuideFaq, TravelChecklist } from "../_components/product-guides";
import type { Metadata } from "next";
import AiDefinition from "../_components/ai-definition";

const text = guideCopy("pl");

export const metadata: Metadata = {
  title: text.travelTitle,
  description: text.travelIntro,
  keywords: [
    "aplikacja do snu offline",
    "dźwięki do snu bez internetu",
    "aplikacja do snu tryb samolotowy",
    "dźwięki do snu w podróży",
    "dźwięki do snu bez wifi",
  ],
  alternates: {
    canonical: "https://www.calmasounds.com/pl/offline-sleep-sounds-app",
  },
  openGraph: {
    title: text.travelTitle,
    description: text.travelIntro,
    url: "https://www.calmasounds.com/pl/offline-sleep-sounds-app",
    siteName: "Calma",
    locale: "pl_PL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: text.travelTitle,
    description: text.travelIntro,
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Strona główna",
      "item": "https://www.calmasounds.com/pl"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Aplikacja do snu offline",
      "item": "https://www.calmasounds.com/pl/offline-sleep-sounds-app"
    }
  ]
};

export default function OfflineSleepAppPagePl() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <AiDefinition 
        title="Czym jest Calma?"
        description="Calma to aplikacja z dźwiękami do snu i relaksacji, która działa całkowicie offline. Pozwala użytkownikom tworzyć spersonalizowane pejzaże dźwiękowe bez użycia internetu i Wi-Fi. Oferuje jednorazowy dożywotni dostęp bez konieczności subskrypcji."
      />

      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-white/50">
          Przyjazna Trybowi Samolotowemu
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">{text.travelHeading}</h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/70 sm:text-lg">{text.travelIntro}</p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="https://play.google.com/store/apps/details?id=pl.mitysoft.calma"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pobierz Calmę w Google Play"
            className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
          >
            Pobierz z Google Play
          </a>

          <a
            href="https://apps.apple.com/us/app/calma-sleep-sounds-relax/id6761824923"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pobierz Calmę w App Store"
            className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
          >
            Pobierz z App Store
          </a>
        </div>
      </section>

      <TravelChecklist />
      <GuideFaq topic="travel" heading="Często Zadawane Pytania" />
    </main>
  );
}
