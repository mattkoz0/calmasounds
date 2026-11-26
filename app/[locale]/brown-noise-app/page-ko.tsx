import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AudioPlayer } from "../blog/_components/audio-player";

export const metadata: Metadata = {
  title: "브라운 노이즈 앱 — 무료 오프라인 믹서 | Calma",
  description:
    "브라운 노이즈를 빗소리, 핑크 노이즈, 자연의 소리와 섞어 보세요. 190가지 이상의 소리, 오프라인 재생, 무료 3레이어 믹서를 Calma에서 이용할 수 있습니다.",
  keywords: ["브라운 노이즈 앱","갈색소음","브라운 노이즈 수면","브라운 노이즈 집중","무료 브라운 노이즈 앱","칼마 브라운 노이즈"],
  alternates: {
    canonical: "https://www.calmasounds.com/ko/brown-noise-app",
  },
  openGraph: {
    title: "브라운 노이즈 앱 — 무료 오프라인 믹서 | Calma",
    description:
      "브라운 노이즈를 빗소리, 핑크 노이즈, 자연의 소리와 섞어 보세요. 190가지 이상의 소리, 오프라인 재생, 무료 3레이어 믹서를 Calma에서 이용할 수 있습니다.",
    url: "https://www.calmasounds.com/ko/brown-noise-app",
    siteName: "Calma",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "브라운 노이즈 앱 — 무료 오프라인 믹서 | Calma",
    description:
      "브라운 노이즈를 빗소리, 핑크 노이즈, 자연의 소리와 섞어 보세요. 190가지 이상의 소리, 오프라인 재생, 무료 3레이어 믹서를 Calma에서 이용할 수 있습니다.",
  },
};

const faqs = [
  { question: "Calma에서 브라운 노이즈를 오프라인으로 재생할 수 있나요?", answer: "네. Calma는 오프라인 재생을 지원합니다. 연결을 끊기 전에 선택한 소리를 앱에서 사용할 수 있는지 확인하세요." },
  { question: "무료 브라운 노이즈 앱에는 무엇이 포함되나요?", answer: "무료 버전에서는 최대 3개의 소리 레이어를 섞고 각각의 볼륨을 조절할 수 있습니다. PRO는 프리미엄 기능과 최대 6개 레이어를 제공하는 선택 사항인 1회 잠금 해제이며, 정기 구독은 필요하지 않습니다." },
  { question: "브라운 노이즈 앱이란 무엇인가요?", answer: "브라운 노이즈 앱은 강한 폭포, 먼 천둥, 큰 선풍기 소리처럼 깊고 낮은 주파수의 소리를 만들어 줍니다. 브라운이라는 이름은 색이 아니라 브라운 운동을 설명한 로버트 브라운에서 왔습니다. 백색소음보다 낮은 주파수가 훨씬 강해 더 깊고 부드럽게 들립니다." },
  { question: "브라운 노이즈가 수면에 도움이 되나요?", answer: "많은 사람들이 취침 시간을 더 차분하게 만들고 주변의 방해되는 소리를 덜 느끼기 위해 브라운 노이즈를 사용합니다." },
  { question: "브라운 노이즈가 ADHD에 도움이 되나요?", answer: "사람마다 다릅니다. 일부 연구에서는 ADHD가 있는 일부 청소년에게 백색·핑크 노이즈가 과제 수행에 약간 도움이 된다는 결과가 있었지만, 해당 검토에는 브라운 노이즈 연구가 포함되지 않았습니다. 브라운 노이즈는 ADHD 치료법이 아닙니다." },
  { question: "브라운 노이즈와 백색소음의 차이는 무엇인가요?", answer: "백색소음은 모든 주파수를 같은 세기로 담고 있어 밝은 쉬익 소리처럼 들립니다. 브라운 노이즈는 높은 주파수가 크게 줄어들어 폭포나 창문을 두드리는 굵은 빗소리처럼 훨씬 깊고 따뜻하게 들립니다. 오래 들어도 덜 자극적이어서 수면용으로 선호하는 사람이 많습니다." },
  { question: "Calma는 브라운 노이즈만 제공하나요?", answer: "아니요. 백색소음, 핑크 노이즈, 자연의 소리, 수면 사운드스케이프, 집중용 믹스도 제공하므로 필요에 맞게 조합할 수 있습니다." },
];

const combinedJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: "https://www.calmasounds.com/ko" },
        { "@type": "ListItem", position: 2, name: "브라운 노이즈 앱", item: "https://www.calmasounds.com/ko/brown-noise-app" },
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

export default function BrownNoiseAppPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(combinedJsonLd) }}
      />

      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-16 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-white/50">
          브라운 노이즈 앱
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
          오프라인 재생과 나만의 믹스를 지원하는 브라운 노이즈 앱
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/70 sm:text-lg">
          깊고 낮은 브라운 노이즈를 빗소리나 자연의 소리와 섞어 원하는 배경음을 만드세요. iPhone과 Android에서 Calma의 무료 3레이어 믹서로 시작해 볼륨을 레이어별로 조절하고 페이드아웃 수면 타이머를 사용할 수 있습니다. 오프라인 재생과 선택 사항인 1회 PRO 잠금 해제 덕분에 정기 구독이 필요 없습니다.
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
            <h2 className="text-2xl font-semibold">더 편안한 수면 환경</h2>
            <p className="mt-4 leading-7 text-white/70">
              브라운 노이즈는 취침 시간에 더 안정적인 소리 배경을 만들어 잠드는 과정을 부드럽게 해 줄 수 있습니다.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">방해되는 소음 줄이기</h2>
            <p className="mt-4 leading-7 text-white/70">
              조절 가능한 오디오 레이어로 갑작스러운 소리를 부드럽게 하고 주변을 더 차분하게 만드세요.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">브라운 노이즈 오프라인 재생</h2>
            <p className="mt-4 leading-7 text-white/70">
              선택한 소리를 앱에 두고 스트리밍 없이 들을 수 있습니다. 여행 전에 믹스를 확인하고 Wi-Fi나 모바일 데이터 없이 사용하세요.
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
            Calma의 브라운 노이즈 믹서 미리보기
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
              alt="Calma 브라운 노이즈 앱 화면 - 수면과 집중을 위한 브라운 노이즈 설정"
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
              alt="Calma 사운드 믹서 - 나만의 브라운 노이즈 믹스 만들기"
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
            브라운 노이즈 더 알아보기
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/ko/blog/brown-noise-vs-white-noise-vs-pink-noise"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">브라운 vs 백색 vs 핑크 노이즈</h3>
            <p className="mt-3 text-white/70">
              노이즈 색상의 차이와 수면, 집중에 맞는 소리를 알아보세요.
            </p>
          </Link>
          <Link
            href="/ko/blog/best-color-noise-for-adhd"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">ADHD와 노이즈 색상</h3>
            <p className="mt-3 text-white/70">
              ADHD와 집중에 브라운 노이즈가 자주 언급되는 이유와 연구의 한계를 확인하세요.
            </p>
          </Link>
          <Link
            href="/ko/blog/best-sounds-for-sleep"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">수면에 좋은 소리</h3>
            <p className="mt-3 text-white/70">
              브라운 노이즈를 포함해 숙면을 위한 다양한 소리를 비교해 보세요.
            </p>
          </Link>
          <Link
            href="/ko/blog/best-sounds-for-studying"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">공부할 때 좋은 소리</h3>
            <p className="mt-3 text-white/70">
              브라운 노이즈를 공부 배경음으로 활용하는 방법을 알아보세요.
            </p>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50">FAQ</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            브라운 노이즈 앱 FAQ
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
        <h2 className="text-2xl font-semibold">다운로드 전에 브라운 노이즈 들어 보기</h2>
        <AudioPlayer src="/brown_noise.m4a" title="브라운 노이즈 샘플" description="편안한 볼륨으로 재생하고 내 취향과 비교해 보세요." />
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-10 shadow-2xl shadow-black/20 sm:p-12">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Calma로 더 편안한 밤을 시작하세요
          </h2>
          <p className="mt-4 leading-7 text-white/70">
            Calma를 다운로드하고 브라운 노이즈와 나만의 사운드스케이프로 차분한 소리 환경을 만드세요.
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
