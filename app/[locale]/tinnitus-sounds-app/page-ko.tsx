import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "수면을 위한 이명 사운드 마스킹 앱 | Calma",
  description:
    "백색·핑크 노이즈와 자연의 소리를 섞어 잠자리에서 이명이 덜 느껴지도록 해 보세요. Calma는 iOS와 Android에서 오프라인으로 작동하며 구독이 필요 없습니다.",
  keywords: ["이명 앱","이명 사운드 마스킹","이명 백색소음","귀울림 앱","이명 수면","칼마 이명"],
  alternates: {
    canonical: "https://www.calmasounds.com/ko/tinnitus-sounds-app",
  },
  openGraph: {
    title: "수면을 위한 이명 사운드 마스킹 앱 | Calma",
    description:
      "백색·핑크 노이즈와 자연의 소리를 섞어 잠자리에서 이명이 덜 느껴지도록 해 보세요. Calma는 iOS와 Android에서 오프라인으로 작동하며 구독이 필요 없습니다.",
    url: "https://www.calmasounds.com/ko/tinnitus-sounds-app",
    siteName: "Calma",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "수면을 위한 이명 사운드 마스킹 앱 | Calma",
    description:
      "백색·핑크 노이즈와 자연의 소리를 섞어 잠자리에서 이명이 덜 느껴지도록 해 보세요. Calma는 iOS와 Android에서 오프라인으로 작동하며 구독이 필요 없습니다.",
  },
};

const faqs = [
  { question: "이명을 위한 무료 백색소음 앱이 있나요?", answer: "네. Calma는 백색·핑크·브라운 노이즈를 포함한 무료 사운드스케이프를 제공하며, 밤에 이명을 가리기 위해 차분한 소리 환경을 찾는 분들이 자주 사용합니다." },
  { question: "이명에는 어떤 색의 노이즈가 가장 좋나요?", answer: "정답은 하나가 아닙니다. 백색이나 핑크 노이즈를 선호하는 사람도 있고, 빗소리, 파도, 선풍기 소리를 선호하는 사람도 있습니다. 편안한 볼륨으로 들어 보고 가장 거슬리지 않는 믹스를 고르세요." },
  { question: "사운드 마스킹이 밤에 이명에 도움이 되나요?", answer: "이명과 조용한 방 사이의 대비를 줄여 일부 사람들에게 도움이 될 수 있습니다. 사운드 마스킹은 관리 보조 수단이지 치료법이 아니며, 효과는 사람마다 다릅니다." },
  { question: "귀울림(이명)에 좋은 앱은 무엇인가요?", answer: "듣기 취향은 사람마다 다르므로 쉽게 조절할 수 있는 앱이 좋습니다. Calma에서는 백색·핑크·브라운 노이즈를 자연의 소리와 섞고 편안한 믹스를 저장할 수 있습니다." },
  { question: "이명 사운드 테라피는 실제로 효과가 있나요?", answer: "소리로 환경을 채우면 일부 사람들은 이명을 덜 느낄 수 있지만, 연구에서 모든 사람에게 효과가 있는 치료법으로 확인되지는 않았습니다. 이명이 계속되거나 한쪽에만 있거나 맥박처럼 뛰거나 갑자기 달라진다면 청각 전문가와 상담하세요." },
];

const combinedJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: "https://www.calmasounds.com/ko" },
        { "@type": "ListItem", position: 2, name: "이명 사운드 앱", item: "https://www.calmasounds.com/ko/tinnitus-sounds-app" },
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

export default function TinnitusSoundsAppPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(combinedJsonLd) }}
      />

      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-16 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-white/50">
          이명 사운드 앱
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
          수면과 휴식을 위한 이명 사운드 앱
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/70 sm:text-lg">
          Calma는 백색·핑크·브라운 노이즈를 빗소리 등 자연의 소리와 섞을 수 있는 사운드 마스킹 앱입니다. 이명을 치료하는 것이 아니라, 조용한 방이나 잠자리에서 이명이 덜 두드러지도록 편안한 배경음을 만드는 것이 목적입니다. 어떤 소리를 고를지는 <Link href="/ko/blog/sounds-for-tinnitus-relief" className="underline underline-offset-4">이명 완화를 위한 소리 가이드</Link>에서 확인하세요.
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
            <h2 className="text-2xl font-semibold">더 편안한 잠자리</h2>
            <p className="mt-4 leading-7 text-white/70">
              일정한 배경음은 조용한 침실의 적막함을 덜어 주고 잠드는 과정을 부드럽게 도와줄 수 있습니다.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">이명과 정적의 대비 줄이기</h2>
            <p className="mt-4 leading-7 text-white/70">
              조절 가능한 소리 레이어로 이명과 주변의 정적 사이의 차이를 줄이고, 갑작스러운 소리도 부드럽게 만드세요.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">간단하고 차분하게</h2>
            <p className="mt-4 leading-7 text-white/70">
              Calma는 복잡한 도구가 아니라 일상 루틴의 일부처럼 느껴지도록 깔끔하고 가볍게 디자인되었습니다.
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
            Calma 안의 사운드 마스킹 미리보기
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
              alt="Calma 이명 사운드 앱 화면 - 사운드 마스킹을 위한 소리 설정"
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
              alt="Calma 사운드 믹서 - 이명 마스킹용 나만의 믹스 만들기"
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
            이명과 소리 더 알아보기
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/ko/blog/sounds-for-tinnitus-relief"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">이명 완화를 위한 소리</h3>
            <p className="mt-3 text-white/70">
              이명 관리에 쓰이는 소리와 사운드 테라피, 그리고 연구가 말하는 한계를 알아보세요.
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
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50">FAQ</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            이명 사운드 앱 FAQ
          </h2>
        </div>

        <div className="space-y-6">
          {faqs.map(item => (
            <div key={item.question} className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold">{item.question}</h3>
              <p className="mt-3 leading-7 text-white/70">{item.answer}</p>
            </div>
          ))}
          <p className="text-sm leading-6 text-white/50">
            Calma는 웰니스 앱이며 의료기기가 아닙니다. 이명을 진단하거나 치료하지 않습니다. 증상이 걱정된다면{" "}
            <a href="https://www.nidcd.nih.gov/health/tinnitus" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              미국 NIDCD의 이명 안내(영문)
            </a>
            를 참고하거나 자격을 갖춘 청각 전문가와 상담하세요.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-10 shadow-2xl shadow-black/20 sm:p-12">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Calma로 더 편안한 밤을 시작하세요
          </h2>
          <p className="mt-4 leading-7 text-white/70">
            Calma를 다운로드하고 조절 가능한 사운드 마스킹과 나만의 사운드스케이프로 차분한 소리 환경을 만드세요.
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
