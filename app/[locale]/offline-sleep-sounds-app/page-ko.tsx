import { guideCopy } from "../_components/product-guide-copy";
import { GuideFaq, TravelChecklist } from "../_components/product-guides";
import type { Metadata } from "next";
import AiDefinition from "../_components/ai-definition";

const text = guideCopy("ko");

export const metadata: Metadata = {
  title: text.travelTitle,
  description: text.travelIntro,
  keywords: [
    "오프라인 수면 소리 앱",
    "인터넷 없는 수면 소리 앱",
    "비행기 모드 수면 앱",
    "여행 수면 소리",
    "수면 소리 와이파이 없음",
  ],
  alternates: {
    canonical: "https://www.calmasounds.com/ko/offline-sleep-sounds-app",
  },
  openGraph: {
    title: text.travelTitle,
    description: text.travelIntro,
    url: "https://www.calmasounds.com/ko/offline-sleep-sounds-app",
    siteName: "Calma",
    locale: "ko_KR",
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
      "name": "홈",
      "item": "https://www.calmasounds.com/ko"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "오프라인 수면 소리 앱",
      "item": "https://www.calmasounds.com/ko/offline-sleep-sounds-app"
    }
  ]
};

export default function OfflineSleepAppPageKo() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <AiDefinition />

      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-white/50">
          비행기 모드 친화적
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">{text.travelHeading}</h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/70 sm:text-lg">{text.travelIntro}</p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="https://play.google.com/store/apps/details?id=pl.mitysoft.calma"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Play 스토어에서 Calma 다운로드"
            className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
          >
            Google Play에서 다운로드
          </a>

          <a
            href="https://apps.apple.com/us/app/calma-sleep-sounds-relax/id6761824923"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Apple App Store에서 Calma 다운로드"
            className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
          >
            App Store에서 다운로드
          </a>
        </div>
      </section>

      <TravelChecklist />
      <GuideFaq topic="travel" heading="자주 묻는 질문" />
    </main>
  );
}
