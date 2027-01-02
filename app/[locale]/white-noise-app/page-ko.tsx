import { NoiseComparisonLink } from "../_components/product-guides";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AudioPlayer } from "../blog/_components/audio-player";

export const metadata: Metadata = {
  title: "무료 백색소음 앱 — 수면과 집중을 위한 오프라인 믹서 | Calma",
  description:
    "백색소음, 브라운 노이즈, 핑크 노이즈를 빗소리와 자연의 소리와 섞어 보세요. Calma는 iOS와 Android에서 오프라인으로 작동하며 무료 버전을 제공하고 구독이 필요 없습니다.",
  keywords: ["백색소음 앱","무료 백색소음 앱","잠잘때 백색소음","공부 백색소음","백색소음 기계 앱","칼마 백색소음"],
  alternates: {
    canonical: "https://www.calmasounds.com/ko/white-noise-app",
  },
  openGraph: {
    title: "무료 백색소음 앱 — 수면과 집중을 위한 오프라인 믹서 | Calma",
    description:
      "백색소음, 브라운 노이즈, 핑크 노이즈를 빗소리와 자연의 소리와 섞어 보세요. Calma는 iOS와 Android에서 오프라인으로 작동하며 무료 버전을 제공하고 구독이 필요 없습니다.",
    url: "https://www.calmasounds.com/ko/white-noise-app",
    siteName: "Calma",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "무료 백색소음 앱 — 수면과 집중을 위한 오프라인 믹서 | Calma",
    description:
      "백색소음, 브라운 노이즈, 핑크 노이즈를 빗소리와 자연의 소리와 섞어 보세요. Calma는 iOS와 Android에서 오프라인으로 작동하며 무료 버전을 제공하고 구독이 필요 없습니다.",
  },
};

const faqs = [
  { question: "백색소음 앱을 오프라인으로 사용할 수 있나요?", answer: "네. Calma는 iPhone과 Android에서 오프라인 재생을 지원합니다. 오프라인으로 전환하기 전에 원하는 소리를 앱에서 사용할 수 있는지 확인하세요." },
  { question: "무료 백색소음 앱에는 무엇이 포함되나요?", answer: "무료 버전에서는 최대 3개의 소리 레이어를 섞고 각각의 볼륨을 조절할 수 있습니다. PRO는 프리미엄 기능과 최대 6개 레이어를 제공하는 선택 사항인 1회 잠금 해제이며, 정기 구독은 필요하지 않습니다." },
  { question: "백색소음이 수면에 도움이 되나요?", answer: "백색소음은 교통 소음이나 개 짖는 소리처럼 갑작스러운 배경 소음을 덮어 조용한 방과 소음 사이의 차이를 줄여 줍니다. 효과는 사람마다 다릅니다." },
  { question: "공부할 때 백색소음은 어떻게 사용하나요?", answer: "작고 일정한 백색소음이나 브라운 노이즈 레이어를 틀고, 주변 소음은 가려 주되 그 자체로 신경 쓰이지 않을 정도로 볼륨을 맞춰 보세요. 느끼는 효과는 사람마다 다릅니다." },
  { question: "백색소음과 브라운 노이즈 중 수면에는 무엇이 더 좋나요?", answer: "백색소음은 알람, 목소리, 개 짖는 소리 같은 높은 소리를 가리는 데 유리합니다. 브라운 노이즈는 먼 천둥처럼 더 낮고 깊게 울려 잠들 때 더 편안하게 느끼는 사람이 많습니다. Calma에서는 두 소리를 함께 섞을 수 있습니다." },
  { question: "사운드 머신 대신 백색소음 앱을 써도 되나요?", answer: "네. Calma는 사운드 머신처럼 일정한 소리를 재생하면서 나만의 믹스, 수면 타이머, 오프라인 재생을 함께 제공합니다. 무료 버전으로 시작할 수 있습니다." },
];

const combinedJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: "https://www.calmasounds.com/ko" },
        { "@type": "ListItem", position: 2, name: "백색소음 앱", item: "https://www.calmasounds.com/ko/white-noise-app" },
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

export default function WhiteNoiseAppPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(combinedJsonLd) }}
      />

      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-16 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-white/50">
          백색소음 앱
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
          오프라인 재생과 나만의 믹스를 지원하는 무료 백색소음 앱
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/70 sm:text-lg">
          일정한 백색소음 레이어를 틀고 빗소리, 핑크 노이즈, 자연의 소리를 함께 섞어 보세요. Calma에서는 고정된 녹음 하나에 의존하지 않고 레이어마다 볼륨을 따로 조절할 수 있습니다. iPhone과 Android에서 무료 3레이어 믹서를 사용하고, 오프라인으로 듣고, 페이드아웃 타이머를 설정할 수 있으며 구독은 필요하지 않습니다.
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
            <h2 className="text-2xl font-semibold">노이즈 색상과 자연의 소리 믹스</h2>
            <p className="mt-4 leading-7 text-white/70">
              백색·핑크·브라운 노이즈를 빗소리와 자연의 소리와 겹치고, 소리마다 볼륨을 조절해 나만의 믹스를 만드세요.
            </p>
            <NoiseComparisonLink />
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">오프라인 재생</h2>
            <p className="mt-4 leading-7 text-white/70">
              iOS와 Android에서 인터넷 연결 없이 소리를 재생하고 믹스할 수 있습니다. 여행 중이나 비행기 모드에서도 사용할 수 있습니다.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">구독 필요 없음</h2>
            <p className="mt-4 leading-7 text-white/70">
              무료 버전으로 시작하세요. 프리미엄 기능은 월간·연간 요금제 대신 선택 사항인 1회 평생 잠금 해제로 제공됩니다.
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
            Calma의 백색소음 믹서 미리보기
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
              alt="Calma 백색소음 앱 화면 - 수면과 집중을 위한 백색소음 설정"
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
              alt="Calma 사운드 믹서 - 나만의 백색소음 믹스 만들기"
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
            백색소음 더 알아보기
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/ko/blog/white-noise-for-sleep"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">수면을 위한 백색소음</h3>
            <p className="mt-3 text-white/70">
              백색소음이 안정적인 취침 환경을 만드는 데 어떻게 도움이 되는지 알아보세요.
            </p>
          </Link>
          <Link
            href="/ko/blog/brown-noise-vs-white-noise-vs-pink-noise"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">노이즈 색상 비교</h3>
            <p className="mt-3 text-white/70">
              백색·핑크·브라운·그린 노이즈의 차이를 비교해 나에게 맞는 소리를 찾으세요.
            </p>
          </Link>
          <Link
            href="/ko/blog/best-free-white-noise-app"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">무료 백색소음 앱 비교</h3>
            <p className="mt-3 text-white/70">
              기능, 음질, 가격 면에서 Calma와 다른 백색소음 앱을 비교해 보세요.
            </p>
          </Link>
          <Link
            href="/ko/blog/rain-sounds-vs-white-noise"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">빗소리 vs 백색소음</h3>
            <p className="mt-3 text-white/70">
              자연의 빗소리와 일정한 백색소음 중 수면에 더 맞는 소리는 무엇일까요?
            </p>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50">FAQ</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            백색소음 앱 FAQ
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

      <section className="mx-auto max-w-3xl px-6 py-8">
        <h2 className="text-2xl font-semibold">다운로드 전에 백색소음 들어 보기</h2>
        <AudioPlayer src="/white_noise.m4a" title="백색소음 샘플" description="편안한 볼륨으로 재생하고 나에게 맞는 질감을 골라 보세요." />
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-10 shadow-2xl shadow-black/20 sm:p-12">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Calma로 더 편안한 밤을 시작하세요
          </h2>
          <p className="mt-4 leading-7 text-white/70">
            Calma를 다운로드하고 백색소음과 나만의 사운드스케이프로 차분한 소리 환경을 만드세요.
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
