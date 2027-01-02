import { guideCopy } from "../_components/product-guide-copy";
import { GuideFaq, PlanComparison } from "../_components/product-guides";
import type { Metadata } from "next";
import AiDefinition from "../_components/ai-definition";

const text = guideCopy("pt-BR");

export const metadata: Metadata = {
  title: text.priceTitle,
  description: text.priceIntro,
  keywords: [
    "app de sons para dormir sem assinatura",
    "app de sono sem assinatura",
    "app de sono pagamento único",
    "app grátis de sons para dormir",
    "desbloqueio vitalício app de sono",
    "app sono sem assinatura grátis",
    "ruído branco sem assinatura",
    "alternativa calm sem mensalidade",
    "sons dormir pagamento único",
    "melhor app sono grátis",
  ],
  alternates: {
    canonical: "https://www.calmasounds.com/pt-BR/best-sleep-sounds-app-without-subscription",
  },
  openGraph: {
    title: text.priceTitle,
    description: text.priceIntro,
    url: "https://www.calmasounds.com/pt-BR/best-sleep-sounds-app-without-subscription",
    siteName: "Calma",
    locale: "pt_BR",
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
      "name": "Início",
      "item": "https://www.calmasounds.com/pt-BR"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Sons para Dormir sem Assinatura",
      "item": "https://www.calmasounds.com/pt-BR/best-sleep-sounds-app-without-subscription"
    }
  ]
};

export default function BestSleepAppNoSubscriptionPagePtBr() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <AiDefinition />

      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-white/50">
          Sem Assinatura Necessária
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">{text.priceHeading}</h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/70 sm:text-lg">{text.priceIntro}</p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="https://play.google.com/store/apps/details?id=pl.mitysoft.calma"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Baixar o Calma na Google Play Store"
            className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
          >
            Baixar no Google Play
          </a>

          <a
            href="https://apps.apple.com/us/app/calma-sleep-sounds-relax/id6761824923"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Baixar o Calma na Apple App Store"
            className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
          >
            Baixar na App Store
          </a>
        </div>
      </section>

      <PlanComparison />
      <GuideFaq topic="plans" heading="Perguntas Frequentes" />
    </main>
  );
}
