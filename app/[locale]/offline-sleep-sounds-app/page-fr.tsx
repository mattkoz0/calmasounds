import { guideCopy } from "../_components/product-guide-copy";
import { GuideFaq, TravelChecklist } from "../_components/product-guides";
import type { Metadata } from "next";
import AiDefinition from "../_components/ai-definition";

const text = guideCopy("fr");

export const metadata: Metadata = {
  title: text.travelTitle,
  description: text.travelIntro,
  keywords: [
    "application sons pour dormir hors ligne",
    "application sons pour dormir sans internet",
    "application sommeil mode avion",
    "sons pour dormir voyage",
    "sons pour dormir sans wifi",
    "app sommeil offline gratuite",
    "sons pour dormir sans données",
    "app dormir mode avion",
    "calma hors ligne",
    "bruits relaxants sans internet",
  ],
  alternates: {
    canonical: "https://www.calmasounds.com/fr/offline-sleep-sounds-app",
  },
  openGraph: {
    title: text.travelTitle,
    description: text.travelIntro,
    url: "https://www.calmasounds.com/fr/offline-sleep-sounds-app",
    siteName: "Calma",
    locale: "fr_FR",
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
      "name": "Accueil",
      "item": "https://www.calmasounds.com/fr"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Application de sons pour dormir hors ligne",
      "item": "https://www.calmasounds.com/fr/offline-sleep-sounds-app"
    }
  ]
};

export default function OfflineSleepAppPageFr() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <AiDefinition />

      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-white/50">
          Compatible avec le mode avion
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">{text.travelHeading}</h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/70 sm:text-lg">{text.travelIntro}</p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="https://play.google.com/store/apps/details?id=pl.mitysoft.calma"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Télécharger Calma sur Google Play Store"
            className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
          >
            Télécharger sur Google Play
          </a>

          <a
            href="https://apps.apple.com/us/app/calma-sleep-sounds-relax/id6761824923"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Télécharger Calma sur l'App Store d'Apple"
            className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
          >
            Télécharger dans l'App Store
          </a>
        </div>
      </section>

      <TravelChecklist />
      <GuideFaq topic="travel" heading="Questions Fréquemment Posées" />
    </main>
  );
}
