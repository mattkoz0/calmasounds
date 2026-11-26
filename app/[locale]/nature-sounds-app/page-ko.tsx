import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "수면을 위한 자연의 소리 앱 — 무료·오프라인 | Calma",
  description:
    "빗소리, 파도 소리, 숲 소리 등 자연의 소리를 섞어 수면과 휴식에 활용하세요. Calma는 오프라인으로 작동하며 구독 없는 무료 버전을 제공합니다.",
  keywords: ["자연의 소리 앱","수면 자연 소리","빗소리 앱","숲 소리 앱","파도 소리 수면","무료 자연의 소리 앱","칼마 자연의 소리"],
  alternates: {
    canonical: "https://www.calmasounds.com/ko/nature-sounds-app",
  },
  openGraph: {
    title: "수면을 위한 자연의 소리 앱 — 무료·오프라인 | Calma",
    description:
      "빗소리, 파도 소리, 숲 소리 등 자연의 소리를 섞어 수면과 휴식에 활용하세요. Calma는 오프라인으로 작동하며 구독 없는 무료 버전을 제공합니다.",
    url: "https://www.calmasounds.com/ko/nature-sounds-app",
    siteName: "Calma",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "수면을 위한 자연의 소리 앱 — 무료·오프라인 | Calma",
    description:
      "빗소리, 파도 소리, 숲 소리 등 자연의 소리를 섞어 수면과 휴식에 활용하세요. Calma는 오프라인으로 작동하며 구독 없는 무료 버전을 제공합니다.",
  },
};

const faqs = [
  { question: "자연의 소리 앱이란 무엇인가요?", answer: "자연의 소리 앱은 수면, 휴식, 차분한 소리 환경에 도움이 되는 일정한 배경음을 만들어 줍니다." },
  { question: "자연의 소리를 오프라인으로 들을 수 있나요?", answer: "네. 앱을 설치하면 Wi-Fi나 모바일 데이터 없이도 Calma의 소리를 들을 수 있습니다." },
  { question: "자연의 소리가 수면에 도움이 되나요?", answer: "많은 사람들이 취침 시간을 더 차분하게 만들고 주변의 방해되는 소리를 덜 느끼기 위해 자연의 소리를 사용합니다." },
  { question: "잠잘 때 가장 좋은 자연의 소리는 무엇인가요?", answer: "꾸준한 빗소리, 잔잔한 파도, 흐르는 물, 나무 사이로 부는 바람 등이 많이 쓰입니다. 일정한 녹음은 갑작스러운 주변 소리를 덜 두드러지게 할 수 있지만, 모든 사람에게 가장 좋은 소리는 없습니다." },
  { question: "자연의 소리는 왜 휴식에 도움이 되나요?", answer: "익숙하고 일정한 자연의 소리는 편안하게 느껴지고 방 안의 신경 쓰이는 변화를 가려 줄 수 있습니다. 반응은 사람마다 다르므로 치료법이 아니라 차분한 루틴의 선택적인 부분으로 생각하세요." },
  { question: "Calma는 자연의 소리만 제공하나요?", answer: "아니요. 수면 사운드, 편안한 사운드스케이프, 집중용 믹스도 지원하므로 필요에 맞게 조합할 수 있습니다." },
];

const combinedJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: "https://www.calmasounds.com/ko" },
        { "@type": "ListItem", position: 2, name: "자연의 소리 앱", item: "https://www.calmasounds.com/ko/nature-sounds-app" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(item => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

export default function NatureSoundsAppPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(combinedJsonLd) }}
      />

      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-16 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-white/50">
          자연의 소리 앱
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
          수면과 휴식을 위한 자연의 소리 앱
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/70 sm:text-lg">
          꾸준한 빗소리, 파도 소리, 숲의 소리 등 자연의 소리를 섞어 취침이나 휴식 루틴에 맞는 사운드스케이프를 만드세요. Calma는 오프라인으로 작동하고, 레이어마다 따로 조절할 수 있으며, 월 구독 없이 쓸 수 있는 무료 버전을 제공합니다.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            data-cta-location="hero"
            href="https://play.google.com/store/apps/details?id=pl.mitysoft.calma"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Play에서 Calma 받기 (새 창에서 열림)"
            className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
          >
            Google Play에서 받기
          </a>
          <a
            data-cta-location="hero"
            href="https://apps.apple.com/us/app/calma-sleep-sounds-relax/id6761824923"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="App Store에서 Calma 받기 (새 창에서 열림)"
            className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
          >
            App Store에서 받기
          </a>

          <Link
            href="/ko"
            className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white transition hover:bg-white/10"
          >
            홈으로 돌아가기
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">원하는 대로 자연의 소리 믹스</h2>
            <p className="mt-4 leading-7 text-white/70">
              빗소리, 바다, 숲 등 여러 소리를 겹치고, 고정된 트랙 하나 대신 소리마다 볼륨을 조절하세요.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">완전한 오프라인 재생</h2>
            <p className="mt-4 leading-7 text-white/70">
              앱을 설치하면 Wi-Fi나 모바일 데이터 없이도 소리를 들을 수 있어 잠자리, 여행 중, 비행기 모드에서도 유용합니다.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">또 하나의 구독은 그만</h2>
            <p className="mt-4 leading-7 text-white/70">
              무료 버전으로 시작하세요. 프리미엄 기능이 필요하면 월간·연간 결제 대신 1회 평생 잠금 해제를 선택할 수 있습니다.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50">
            앱 미리보기
          </p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Calma 안의 자연의 소리 미리보기
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3">
            <Image
              sizes="(max-width: 640px) calc(100vw - 74px), (max-width: 1024px) calc((100vw - 124px) / 2), 232px"
              src="/screenshots/1_en.png"
              alt="Calma 앱 화면 - 수면 사운드와 휴식 카테고리 목록"
              width={720}
              height={1600}
              className="h-auto w-full rounded-2xl"
            />
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3">
            <Image
              sizes="(max-width: 640px) calc(100vw - 74px), (max-width: 1024px) calc((100vw - 124px) / 2), 232px"
              src="/screenshots/2_en.png"
              alt="Calma 자연의 소리 앱 화면 - 수면과 휴식을 위한 자연의 소리 설정"
              width={720}
              height={1600}
              className="h-auto w-full rounded-2xl"
            />
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3">
            <Image
              sizes="(max-width: 640px) calc(100vw - 74px), (max-width: 1024px) calc((100vw - 124px) / 2), 232px"
              src="/screenshots/3_en.png"
              alt="Calma 수면 사운드 믹서 화면"
              width={720}
              height={1600}
              className="h-auto w-full rounded-2xl"
            />
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3">
            <Image
              sizes="(max-width: 640px) calc(100vw - 74px), (max-width: 1024px) calc((100vw - 124px) / 2), 232px"
              src="/screenshots/4_en.png"
              alt="Calma 사운드 믹서 - 나만의 자연의 소리 믹스 만들기"
              width={720}
              height={1600}
              className="h-auto w-full rounded-2xl"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50">가이드</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            자연의 소리 더 알아보기
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/ko/blog/rain-sounds-for-better-sleep-and-focus"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">수면과 집중을 위한 빗소리</h3>
            <p className="mt-3 text-white/70">
              빗소리가 마음을 차분하게 하는 자연의 소리로 자주 쓰이는 이유를 알아보세요.
            </p>
          </Link>
          <Link
            href="/ko/blog/benefits-of-nature-sounds-for-relaxation"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">자연의 소리와 휴식</h3>
            <p className="mt-3 text-white/70">
              자연의 소리가 휴식에 도움이 될 수 있는 이유를 알아보세요.
            </p>
          </Link>
          <Link
            href="/ko/blog/best-sounds-for-sleep"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">수면에 좋은 소리</h3>
            <p className="mt-3 text-white/70">
              빗소리부터 파도 소리까지, 상황에 맞는 수면용 자연의 소리를 비교해 보세요.
            </p>
          </Link>
          <Link
            href="/ko/blog/green-noise-for-sleep"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">수면을 위한 그린 노이즈</h3>
            <p className="mt-3 text-white/70">
              숲과 시냇물 소리를 닮은 그린 노이즈에 대해 알아보세요.
            </p>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50">FAQ</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            자연의 소리 앱 FAQ
          </h2>
        </div>

        <div className="space-y-6">
          {faqs.map(item => (
            <div key={item.question} className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold">{item.question}</h3>
              <p className="mt-3 leading-7 text-white/70">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-10 shadow-2xl shadow-black/20 sm:p-12">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Calma로 더 편안한 밤을 시작하세요
          </h2>
          <p className="mt-4 leading-7 text-white/70">
            Calma를 다운로드하고 자연의 소리와 나만의 사운드스케이프로 차분한 소리 환경을 만드세요.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              data-cta-location="end"
              href="https://play.google.com/store/apps/details?id=pl.mitysoft.calma"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Play에서 Calma 받기 (새 창에서 열림)"
              className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
            >
              Google Play
            </a>
            <a
              data-cta-location="end"
              href="https://apps.apple.com/us/app/calma-sleep-sounds-relax/id6761824923"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="App Store에서 Calma 받기 (새 창에서 열림)"
              className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
            >
              App Store
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
