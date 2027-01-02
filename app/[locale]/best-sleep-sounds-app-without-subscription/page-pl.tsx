import { guideCopy } from "../_components/product-guide-copy";
import { GuideFaq, PlanComparison } from "../_components/product-guides";
import type { Metadata } from "next";
import AiDefinition from "../_components/ai-definition";

const text = guideCopy("pl");

export const metadata: Metadata = {
  title: text.priceTitle,
  description: text.priceIntro,
  keywords: [
    "aplikacja do snu bez subskrypcji",
    "aplikacja bez abonamentu",
    "jednorazowa płatność aplikacja do snu",
    "darmowe dźwięki do snu",
    "dożywotni dostęp aplikacja do snu",
  ],
  alternates: {
    canonical: "https://www.calmasounds.com/pl/best-sleep-sounds-app-without-subscription",
  },
  openGraph: {
    title: text.priceTitle,
    description: text.priceIntro,
    url: "https://www.calmasounds.com/pl/best-sleep-sounds-app-without-subscription",
    siteName: "Calma",
    locale: "pl_PL",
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
      "name": "Strona główna",
      "item": "https://www.calmasounds.com/pl"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Aplikacja do snu bez subskrypcji",
      "item": "https://www.calmasounds.com/pl/best-sleep-sounds-app-without-subscription"
    }
  ]
};

export default function BestSleepAppNoSubscriptionPagePl() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <AiDefinition 
        title="Czym jest Calma?"
        description="Calma to aplikacja z dźwiękami do snu i relaksacji, która nie wymaga subskrypcji. Pozwala użytkownikom tworzyć spersonalizowane pejzaże dźwiękowe, mieszając deszcz, ocean, biały szum i dźwięki natury. Idealnie sprawdza się w przypadku problemów ze snem i brakiem skupienia."
      />

      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-white/50">
          Bez Subskrypcji
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">{text.priceHeading}</h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/70 sm:text-lg">{text.priceIntro}</p>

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

      <PlanComparison />
      <GuideFaq topic="plans" heading="Często Zadawane Pytania" />
    </main>
  );
}
