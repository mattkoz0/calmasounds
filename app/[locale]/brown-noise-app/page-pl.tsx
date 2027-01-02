import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Aplikacja z Brązowym Szumem | Calma",
  description:
    "Stwórz spokojne miksy do snu z brązowym i białym szumem. Użyj aplikacji Calma, aby się zrelaksować, skupić uwagę i zasnąć.",
  keywords: [
    "aplikacja z brązowym szumem",
    "brązowy szum do snu",
    "brązowy szum aplikacja",
    "kojący brązowy szum",
    "brązowy szum dla niemowląt",
    "calma brązowy szum",
  ],
  alternates: {
    canonical: "https://www.calmasounds.com/pl/brown-noise-app",
  },
  openGraph: {
    title: "Aplikacja z Brązowym Szumem | Calma",
    description:
    "Stwórz spokojne miksy do snu z brązowym i białym szumem. Użyj aplikacji Calma, aby się zrelaksować, skupić uwagę i zasnąć.",
    url: "https://www.calmasounds.com/pl/brown-noise-app",
    siteName: "Calma",
    locale: "pl_PL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aplikacja z Brązowym Szumem | Calma",
    description:
    "Stwórz spokojne miksy do snu z brązowym i białym szumem. Użyj aplikacji Calma, aby się zrelaksować, skupić uwagę i zasnąć.",
  },
};

const combinedJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.calmasounds.com/pl"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": metadata.title,
      "item": "https://www.calmasounds.com/pl/brown-noise-app"
    }
  ]
},
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Czym różni się brązowy szum od białego?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "W brązowym szumie dominują niskie częstotliwości. Brzmi głębiej niż biały szum, w którym wyraźniej słychać wysokie tony."
          }
        },
        {
          "@type": "Question",
          "name": "Czy brązowy szum jest dostępny za darmo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tak. Wybierz Deep Brown Noise z darmowej biblioteki. Możesz dołożyć dwa inne bezpłatne dźwięki i osobno ustawić ich głośność."
          }
        },
        {
          "@type": "Question",
          "name": "Jak połączyć brązowy szum z deszczem?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Włącz Deep Brown Noise, dodaj Steady Rain i powoli ściszaj szum, aż usłyszysz krople na pierwszym planie. Zapisz ustawienia jako własny miks."
          }
        }
      ]
    }
  ]
};

export default function BrownNoiseAppPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(combinedJsonLd) }}
      />


      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-white/50">
          Aplikacja z brązowym szumem
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
          Brązowy szum dla lepszego snu i spokojniejszego otoczenia
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/70 sm:text-lg">
          Wybierz Deep Brown Noise, żeby usłyszeć niski, równomierny szum. Dodaj deszcz lub wentylator i ustaw głośność każdej warstwy. Wszystkie trzy dźwięki znajdziesz w darmowej wersji aplikacji Calma.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="https://play.google.com/store/apps/details?id=pl.mitysoft.calma"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pobierz Calmę ze sklepu Google Play (otwiera się w nowym oknie)"
            className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
          >
            Pobierz w Google Play
          </a>

          <a
            href="https://apps.apple.com/us/app/calma-sleep-sounds-relax/id6761824923"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pobierz Calmę z App Store (otwiera się w nowym oknie)"
            className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
          >
            Pobierz w App Store
          </a>

          <a
            href="/pl"
            className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white transition hover:bg-white/10"
          >
            Wróć do strony głównej
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">Głębokie brzmienie</h2>
            <p className="mt-4 leading-7 text-white/70">
              Zacznij od samego brązowego szumu. Porównaj jego niski ton z jaśniejszym brzmieniem białego szumu.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">Własne proporcje</h2>
            <p className="mt-4 leading-7 text-white/70">
              Połącz szum z deszczem i dopasuj proporcje suwakiem. Zapisz miks, aby wrócić do niego wieczorem.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">Stopniowe wyciszenie</h2>
            <p className="mt-4 leading-7 text-white/70">
              Ustaw minutnik, żeby dźwięk stopniowo cichł przed zakończeniem odtwarzania.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50">
            Podgląd aplikacji
          </p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Jak wygląda mikser dźwięków?
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3">
            <Image
              src="/screenshots/1_en.png"

              alt="Interfejs aplikacji mobilnej Calma pokazujący listę dźwięków i kategorii"
              width={720}
              height={1600}
              className="h-auto w-full rounded-2xl"
            />
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3">
            <Image
              src="/screenshots/2_en.png"

              alt="Wybór dźwięku w aplikacji Calma"
              width={720}
              height={1600}
              className="h-auto w-full rounded-2xl"
            />
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3">
            <Image
              src="/screenshots/3_en.png"
              alt="Mikser dźwięków Calma"
              width={720}
              height={1600}
              className="h-auto w-full rounded-2xl"
            />
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3">
            <Image
              src="/screenshots/4_en.png"
              alt="Interfejs miksera do tworzenia własnych miksów z brązowym szumem"
              width={720}
              height={1600}
              className="h-auto w-full rounded-2xl"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50">
            Poradniki
          </p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Porównaj różne rodzaje szumu
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <a
            href="/pl/blog/najlepsze-dzwieki-do-snu"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">Brązowy szum do snu</h3>
            <p className="mt-3 text-white/70">
              Sprawdź, jak dobrać dźwięk do wieczornej rutyny.
            </p>
          </a>
          <a
            href="/pl/blog/szum-brazowy-vs-bialy-vs-rozowy"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">Wyjaśnienie kolorów szumu</h3>
            <p className="mt-3 text-white/70">
              Poznaj różnice między białym, różowym, brązowym i zielonym szumem, aby znaleźć swój idealny dźwięk.
            </p>
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50">FAQ</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            FAQ – Brązowy szum
          </h2>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h3 className="text-xl font-semibold">
              Czym różni się brązowy szum od białego?
            </h3>
            <p className="mt-3 leading-7 text-white/70">
              W brązowym szumie dominują niskie częstotliwości. Brzmi głębiej niż biały szum, w którym wyraźniej słychać wysokie tony.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h3 className="text-xl font-semibold">
              Czy brązowy szum jest dostępny za darmo?
            </h3>
            <p className="mt-3 leading-7 text-white/70">
              Tak. Wybierz Deep Brown Noise z darmowej biblioteki. Możesz dołożyć dwa inne bezpłatne dźwięki i osobno ustawić ich głośność.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h3 className="text-xl font-semibold">
              Jak połączyć brązowy szum z deszczem?
            </h3>
            <p className="mt-3 leading-7 text-white/70">
              Włącz Deep Brown Noise, dodaj Steady Rain i powoli ściszaj szum, aż usłyszysz krople na pierwszym planie. Zapisz ustawienia jako własny miks.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-10 shadow-2xl shadow-black/20 sm:p-12">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Wypróbuj brązowy szum w aplikacji Calma
          </h2>
          <p className="mt-4 leading-7 text-white/70">
            Pobierz aplikację na Androida lub iPhone’a i zapisz swój pierwszy miks.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="https://play.google.com/store/apps/details?id=pl.mitysoft.calma"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pobierz Calmę ze sklepu Google Play"
              className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
            >
              Google Play
            </a>
            <a
              href="https://apps.apple.com/us/app/calma-sleep-sounds-relax/id6761824923"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pobierz Calmę z App Store"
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
