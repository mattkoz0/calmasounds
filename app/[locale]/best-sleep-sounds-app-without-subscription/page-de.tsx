import { guideCopy } from "../_components/product-guide-copy";
import { GuideFaq, PlanComparison } from "../_components/product-guides";
import type { Metadata } from "next";
import AiDefinition from "../_components/ai-definition";

const text = guideCopy("de");

export const metadata: Metadata = {
  title: text.priceTitle,
  description: text.priceIntro,
  keywords: [
    "schlafgeräusche app ohne abo",
    "kein abo schlaf app",
    "einmalzahlung schlaf app",
    "kostenlose schlafgeräusche app",
    "lebenslange freischaltung schlaf app",
    "schlaf app ohne abonnement",
    "weißes rauschen app kein abo",
    "calm alternative ohne abo",
    "schlafgeräusche einmalzahlung",
    "beste schlaf app gratis",
  ],
  alternates: {
    canonical: "https://www.calmasounds.com/de/best-sleep-sounds-app-without-subscription",
  },
  openGraph: {
    title: text.priceTitle,
    description: text.priceIntro,
    url: "https://www.calmasounds.com/de/best-sleep-sounds-app-without-subscription",
    siteName: "Calma",
    locale: "de_DE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: text.priceTitle,
    description: text.priceIntro,
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Startseite",
      "item": "https://www.calmasounds.com/de"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Schlafgeräusche ohne Abo",
      "item": "https://www.calmasounds.com/de/best-sleep-sounds-app-without-subscription"
    }
  ]
};

export default function BestSleepAppNoSubscriptionPageDe() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <AiDefinition />

      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-white/50">
          Kein Abonnement erforderlich
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">{text.priceHeading}</h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/70 sm:text-lg">{text.priceIntro}</p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="https://play.google.com/store/apps/details?id=pl.mitysoft.calma"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Calma im Google Play Store herunterladen"
            className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
          >
            Bei Google Play herunterladen
          </a>

          <a
            href="https://apps.apple.com/us/app/calma-sleep-sounds-relax/id6761824923"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Calma im Apple App Store herunterladen"
            className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
          >
            Im App Store herunterladen
          </a>
        </div>
      </section>

      <PlanComparison />
      <GuideFaq topic="plans" heading="Häufig gestellte Fragen" />
    </main>
  );
}
