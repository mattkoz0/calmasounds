import Image from "next/image";

export type MakerApp = {
  name: string;
  url: string;
  domain: string;
  icon: string; // local /public path
  category: string;
  description: string;
  applicationCategory: string;
  operatingSystem: string;
  stores?: { apple: string; google: string };
};

// The other apps by the maker of Calma. Adding a new app is a one-object change
// (plus its localized copy below and an icon in /public).
export const makerApps: MakerApp[] = [
  {
    name: "Calma Color",
    url: "https://calmacolor.app/",
    domain: "calmacolor.app",
    icon: "/calma-color.png",
    category: "Color by number",
    description: "Pick a picture, match colors to numbers, and fill it in at your own pace.",
    applicationCategory: "GameApplication",
    operatingSystem: "Android, iOS",
    stores: {
      apple: "https://apps.apple.com/us/app/calma-color-color-by-number/id6797218195",
      google: "https://play.google.com/store/apps/details?id=com.calma.calma_color",
    },
  },
  {
    name: "PayClear",
    url: "https://www.pay-clear.com/",
    domain: "pay-clear.com",
    icon: "/PayClear_icon_512512.png",
    category: "Subscription tracker",
    description:
      "Track subscriptions, free trials and recurring bills privately. No bank login, no account — local reminders and a one-time lifetime unlock.",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Android, iOS",
  },
  {
    name: "Sereo",
    url: "https://sereo.cc/",
    domain: "sereo.cc",
    icon: "/sereo_ikona_512.png",
    category: "Trading journal",
    description:
      "A private trading journal for stocks and options with performance analytics and position-size calculators. No account, no subscription.",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Android, iOS",
  },
];

function colorLocale(locale: string) {
  if (locale === "pt-BR") return "pt";
  return ["pl", "de", "es", "fr"].includes(locale) ? locale : "en";
}

export function makerUrl(app: MakerApp, locale: string) {
  const language = colorLocale(locale);
  return app.domain === "calmacolor.app" && language !== "en" ? app.url + language : app.url;
}

const moreAppsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "More apps from the maker of Calma",
  itemListElement: makerApps.map((app, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "SoftwareApplication",
      name: app.name,
      url: app.url,
      image: `https://www.calmasounds.com${app.icon}`,
      description: app.description,
      applicationCategory: app.applicationCategory,
      operatingSystem: app.operatingSystem,
      ...(app.stores && { sameAs: [app.stores.apple, app.stores.google] }),
    },
  })),
};

type AppCopy = { category: string; description: string };

type Copy = {
  eyebrow: string;
  title: string;
  subline: string;
  apps: Record<string, AppCopy>;
};

const copy: Record<string, Copy> = {
  en: {
    eyebrow: "From the maker of Calma",
    title: "More apps built the same way.",
    subline:
      "Private by design, useful offline and no extra subscription — the same philosophy behind Calma.",
    apps: {
      "Calma Color": {
        category: "Color by number",
        description: "Pick a picture, match colors to numbers, and fill it in at your own pace.",
      },
      PayClear: {
        category: "Subscription tracker",
        description:
          "Track subscriptions, free trials and recurring bills privately. No bank login, no account — local reminders and a one-time lifetime unlock.",
      },
      Sereo: {
        category: "Trading journal",
        description:
          "A private trading journal for stocks and options with performance analytics and position-size calculators. No account, no subscription.",
      },
    },
  },
  pl: {
    eyebrow: "Od twórcy Calmy",
    title: "Więcej aplikacji zbudowanych tak samo.",
    subline:
      "Prywatność w standardzie, działanie offline i bez dodatkowej subskrypcji — ta sama filozofia, która stoi za Calmą.",
    apps: {
      "Calma Color": {
        category: "Kolorowanie po numerach",
        description: "Wybierz obrazek, dopasuj kolory do numerów i koloruj we własnym tempie.",
      },
      PayClear: {
        category: "Menedżer subskrypcji",
        description:
          "Śledź subskrypcje, darmowe okresy próbne i cykliczne rachunki z zachowaniem prywatności. Bez logowania do banku i bez konta — lokalne przypomnienia i jednorazowe odblokowanie na zawsze.",
      },
      Sereo: {
        category: "Dziennik tradera",
        description:
          "Prywatny dziennik transakcji na akcjach i opcjach z analizą wyników i kalkulatorami wielkości pozycji. Bez konta i bez subskrypcji.",
      },
    },
  },
  es: {
    eyebrow: "Del creador de Calma",
    title: "Más apps creadas de la misma manera.",
    subline:
      "Privadas por diseño, útiles sin conexión y sin suscripción adicional: la misma filosofía detrás de Calma.",
    apps: {
      "Calma Color": {
        category: "Colorear por números",
        description: "Elige una imagen y colorea cada zona a tu ritmo siguiendo los números.",
      },
      PayClear: {
        category: "Control de suscripciones",
        description:
          "Controla suscripciones, pruebas gratuitas y facturas recurrentes de forma privada. Sin acceso bancario ni cuenta: recordatorios locales y un desbloqueo único de por vida.",
      },
      Sereo: {
        category: "Diario de trading",
        description:
          "Un diario de trading privado para acciones y opciones con análisis de rendimiento y calculadoras de tamaño de posición. Sin cuenta y sin suscripción.",
      },
    },
  },
  de: {
    eyebrow: "Vom Entwickler von Calma",
    title: "Weitere Apps, gebaut nach derselben Idee.",
    subline:
      "Privat by Design, offline nutzbar und ohne zusätzliches Abo — dieselbe Philosophie wie hinter Calma.",
    apps: {
      "Calma Color": {
        category: "Malen nach Zahlen",
        description: "Wähle ein Bild und male die nummerierten Felder in deinem Tempo aus.",
      },
      PayClear: {
        category: "Abo-Tracker",
        description:
          "Verwalte Abos, Gratis-Testphasen und wiederkehrende Rechnungen privat. Kein Bank-Login, kein Konto — lokale Erinnerungen und eine einmalige Lifetime-Freischaltung.",
      },
      Sereo: {
        category: "Trading-Tagebuch",
        description:
          "Ein privates Trading-Tagebuch für Aktien und Optionen mit Performance-Analysen und Rechnern für Positionsgrößen. Kein Konto, kein Abo.",
      },
    },
  },
  fr: {
    eyebrow: "Du créateur de Calma",
    title: "D'autres apps conçues de la même façon.",
    subline:
      "Privées par conception, utiles hors ligne et sans abonnement supplémentaire — la même philosophie que Calma.",
    apps: {
      "Calma Color": {
        category: "Coloriage par numéro",
        description: "Choisissez une image et coloriez chaque zone à votre rythme en suivant les numéros.",
      },
      PayClear: {
        category: "Suivi d'abonnements",
        description:
          "Suivez vos abonnements, essais gratuits et factures récurrentes en toute confidentialité. Sans connexion bancaire ni compte — rappels locaux et déblocage unique à vie.",
      },
      Sereo: {
        category: "Journal de trading",
        description:
          "Un journal de trading privé pour actions et options avec analyses de performance et calculateurs de taille de position. Sans compte, sans abonnement.",
      },
    },
  },
  ko: {
    eyebrow: "Calma 개발자의 다른 앱",
    title: "같은 철학으로 만든 앱들",
    subline:
      "설계부터 지키는 프라이버시, 오프라인 사용, 추가 구독 없음 — Calma와 같은 철학으로 만들었습니다.",
    apps: {
      "Calma Color": {
        category: "숫자 색칠하기",
        description: "마음에 드는 그림을 고르고 숫자에 맞춰 내 속도로 색을 채워 보세요.",
      },
      PayClear: {
        category: "구독 관리",
        description:
          "구독, 무료 체험, 반복 청구를 프라이버시를 지키며 관리하세요. 은행 로그인과 계정이 필요 없으며, 로컬 알림과 일회성 평생 잠금 해제를 제공합니다.",
      },
      Sereo: {
        category: "매매 일지",
        description:
          "주식과 옵션을 위한 프라이빗 매매 일지로, 성과 분석과 포지션 크기 계산기를 제공합니다. 계정도 구독도 필요 없습니다.",
      },
    },
  },
  ja: {
    eyebrow: "Calmaの開発者によるアプリ",
    title: "同じ考え方で作られたアプリ",
    subline:
      "プライバシー重視の設計、オフラインで使える、追加のサブスクなし — Calmaと同じ哲学で作られています。",
    apps: {
      "Calma Color": {
        category: "数字で塗り絵",
        description: "好きな絵を選び、数字に合う色で自分のペースで塗りましょう。",
      },
      PayClear: {
        category: "サブスク管理",
        description:
          "サブスク、無料トライアル、定期的な支払いをプライベートに管理。銀行連携もアカウントも不要 — ローカル通知と買い切りの永久アンロック。",
      },
      Sereo: {
        category: "トレード日誌",
        description:
          "株式とオプションのためのプライベートなトレード日誌。パフォーマンス分析とポジションサイズ計算機を搭載。アカウント不要、サブスクなし。",
      },
    },
  },
  "pt-BR": {
    eyebrow: "Do criador do Calma",
    title: "Mais apps criados do mesmo jeito.",
    subline:
      "Privados por padrão, úteis offline e sem assinatura extra — a mesma filosofia por trás do Calma.",
    apps: {
      "Calma Color": {
        category: "Pintura por números",
        description: "Escolha uma imagem e pinte no seu ritmo seguindo as cores indicadas pelos números.",
      },
      PayClear: {
        category: "Controle de assinaturas",
        description:
          "Acompanhe assinaturas, testes grátis e contas recorrentes com privacidade. Sem login bancário e sem conta — lembretes locais e um desbloqueio vitalício único.",
      },
      Sereo: {
        category: "Diário de trading",
        description:
          "Um diário de trading privado para ações e opções com análises de desempenho e calculadoras de tamanho de posição. Sem conta, sem assinatura.",
      },
    },
  },
};

function AppCard({ app, appCopy, locale }: { app: MakerApp; appCopy: AppCopy; locale: string }) {
  const referrer = new URLSearchParams({
    utm_source: app.domain,
    utm_medium: "web",
    utm_campaign: colorLocale(locale),
  });
  const button = "inline-flex min-h-11 items-center rounded-xl border border-white/20 px-3 text-sm font-medium hover:bg-white/10";
  return (
    <article className="flex min-w-0 flex-col rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:border-white/20">
      <a href={makerUrl(app, locale)} target="_blank" rel="noopener" className="group flex-1">
        <div className="flex items-center gap-4">
          <Image src={app.icon} alt="" width={56} height={56} className="size-14 shrink-0 rounded-2xl shadow-lg shadow-black/30" />
          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-white">{app.name}</h3>
            <p className="text-sm text-white/70">{appCopy.category}</p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-6 text-white/75">{appCopy.description}</p>
        <p className="mt-3 text-sm font-medium text-emerald-300 group-hover:underline">
          {app.domain} <span aria-hidden="true">↗</span>
        </p>
      </a>
      {app.stores && (
        <div className="mt-4 flex flex-wrap gap-2">
          <a className={button} href={app.stores.apple} target="_blank" rel="noopener noreferrer" aria-label={app.name + " – App Store"}>App Store</a>
          <a className={button} href={app.stores.google + "&referrer=" + encodeURIComponent(referrer.toString())} target="_blank" rel="noopener noreferrer" aria-label={app.name + " – Google Play"}>Google Play</a>
        </div>
      )}
    </article>
  );
}

export default function MoreApps({
  locale,
  variant = "full",
}: {
  locale: string;
  variant?: "full" | "compact";
}) {
  const text = copy[locale] ?? copy.en;
  const jsonLdScript = (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(moreAppsJsonLd) }}
    />
  );
  const cards = (
    <div className="grid gap-5 md:grid-cols-3">
      {makerApps.map((app) => (
        <AppCard locale={locale} key={app.url} app={app} appCopy={text.apps[app.name]} />
      ))}
    </div>
  );

  if (variant === "compact") {
    return (
      <section
        id="more-apps"
        className="bg-slate-950 px-6 pb-20 text-white"
        aria-labelledby="more-apps-title"
      >
        {jsonLdScript}
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-white/[0.03] p-4 sm:p-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/50">
            {text.eyebrow}
          </p>
          <h2 id="more-apps-title" className="mt-3 text-2xl font-semibold sm:text-3xl">
            {text.title}
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-white/70">{text.subline}</p>
          <div className="mt-8">{cards}</div>
        </div>
      </section>
    );
  }

  return (
    <section id="more-apps" className="mx-auto max-w-6xl px-6 py-16" aria-labelledby="more-apps-title">
      {jsonLdScript}
      <div className="mb-12 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-white/50">{text.eyebrow}</p>
        <h2 id="more-apps-title" className="mt-4 text-3xl font-semibold sm:text-4xl">
          {text.title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/70">{text.subline}</p>
      </div>
      {cards}
    </section>
  );
}
