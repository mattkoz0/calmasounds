import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Dźwięki Natury do Relaksu i Snu | Calma",
  description:
    "Stwórz uspokajające miksy z dźwiękami natury, deszczu i lasu. Użyj aplikacji Calma, aby się odprężyć i poprawić jakość snu.",
  keywords: [
    "aplikacja z dźwiękami natury",
    "dźwięki natury do snu",
    "dźwięki natury aplikacja",
    "kojące dźwięki natury",
    "dźwięki natury dla niemowląt",
    "calma dźwięki natury",
  ],
  alternates: {
    canonical: "https://www.calmasounds.com/pl/nature-sounds-app",
  },
  openGraph: {
    title: "Dźwięki Natury do Relaksu i Snu | Calma",
    description:
    "Stwórz uspokajające miksy z dźwiękami natury, deszczu i lasu. Użyj aplikacji Calma, aby się odprężyć i poprawić jakość snu.",
    url: "https://www.calmasounds.com/pl/nature-sounds-app",
    siteName: "Calma",
    locale: "pl_PL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dźwięki Natury do Relaksu i Snu | Calma",
    description:
    "Stwórz uspokajające miksy z dźwiękami natury, deszczu i lasu. Użyj aplikacji Calma, aby się odprężyć i poprawić jakość snu.",
  },
};

const breadcrumbJsonLd = {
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
      "name": "Aplikacja z dźwiękami natury",
      "item": "https://www.calmasounds.com/pl/nature-sounds-app"
    }
  ]
};

export default function NatureSoundsAppPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />


      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-white/50">
          Aplikacja z dźwiękami natury
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
          Dźwięki natury dla lepszego snu i spokojniejszego otoczenia
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-white/70 sm:text-lg">
          Połącz fale oceanu, szum leśnego strumienia i odgłosy deszczu. W aplikacji Calma możesz ustawić głośność każdej warstwy i zapisać miks do słuchania offline.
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
            <h2 className="text-2xl font-semibold">Fale i delikatny deszcz</h2>
            <p className="mt-4 leading-7 text-white/70">
              Wybierz Distant Ocean, dodaj Light Rainfall i ścisz deszcz tak, żeby nadal słyszeć rytm fal.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">Las w tle</h2>
            <p className="mt-4 leading-7 text-white/70">
              Wypróbuj Forest Stream podczas czytania. Jeśli chcesz urozmaicić tło, dodaj cichy deszcz.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-semibold">Słuchanie offline</h2>
            <p className="mt-4 leading-7 text-white/70">
              Po instalacji odtwarzaj dostępne nagrania także w trybie samolotowym.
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
            Zobacz, jak połączyć odgłosy natury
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

              alt="Biblioteka dźwięków w aplikacji Calma"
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
              alt="Interfejs miksera do tworzenia własnych miksów z odgłosami natury"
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
            Poznaj odgłosy natury
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <a
            href="/pl/blog/korzysci-z-dzwiekow-natury-dla-relaksu"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">Dźwięki natury do snu</h3>
            <p className="mt-3 text-white/70">
              Sprawdź, jak wybrać między odgłosami lasu, deszczu i fal.
            </p>
          </a>
          <a
            href="/pl/blog/dzwieki-deszczu-vs-bialy-szum"
            className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold text-white">Deszcz a biały szum</h3>
            <p className="mt-3 text-white/70">
              Posłuchaj obu próbek i porównaj zmienny rytm deszczu z jednostajnym szumem.
            </p>
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50">FAQ</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            FAQ – Dźwięki natury
          </h2>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h3 className="text-xl font-semibold">
              Jakie odgłosy natury są dostępne za darmo?
            </h3>
            <p className="mt-3 leading-7 text-white/70">
              W darmowej bibliotece znajdziesz między innymi szum fal Distant Ocean, lekki deszcz Light Rainfall i leśny strumień Forest Stream.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h3 className="text-xl font-semibold">
              Czy można jednocześnie słuchać fal i deszczu?
            </h3>
            <p className="mt-3 leading-7 text-white/70">
              Tak. Wybierz Distant Ocean i dodaj Light Rainfall. Ustaw osobno głośność deszczu i fal, a potem zapisz miks.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h3 className="text-xl font-semibold">
              Czy potrzebuję internetu podczas słuchania?
            </h3>
            <p className="mt-3 leading-7 text-white/70">
              Po zainstalowaniu aplikacji możesz odtwarzać dostępne dźwięki bez połączenia z siecią. Internet jest potrzebny między innymi do zakupów i reklam z nagrodą.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-10 shadow-2xl shadow-black/20 sm:p-12">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Zabierz odgłosy natury ze sobą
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
