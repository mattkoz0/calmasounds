import { useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { guideCopy } from "./product-guide-copy";

const linkStyle = "inline-block mt-4 font-medium text-emerald-300 underline underline-offset-4 hover:text-emerald-100";

export function NoiseComparisonLink() {
  const text = guideCopy(useLocale());
  return <Link className={linkStyle} href="/white-noise-brown-noise-pink-noise">{text.colors}</Link>;
}

export function SleepGuideCards() {
  const text = guideCopy(useLocale());
  return (
    <>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <h2 className="text-2xl font-semibold">{text.travelHeading}</h2>
        <p className="mt-4 leading-7 text-white/70">{text.travelIntro}</p>
        <Link className={linkStyle} href="/offline-sleep-sounds-app">{text.offlineLink}</Link>
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <h2 className="text-2xl font-semibold">{text.caption}</h2>
        <p className="mt-4 leading-7 text-white/70">{text.priceIntro}</p>
        <Link className={linkStyle} href="/best-sleep-sounds-app-without-subscription">{text.pricingLink}</Link>
      </div>
    </>
  );
}

export function PlanComparison() {
  const text = guideCopy(useLocale());
  const rows = [
    [text.sounds, 55, 193],
    [text.layers, 3, 6],
    [text.saved, 5, 25],
    [text.ads, text.banner, text.none],
    [text.payment, text.none, text.once],
  ] as const;
  return (
    <section className="mx-auto max-w-4xl px-4 sm:px-6">
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
        <table className="w-full table-fixed text-left text-sm leading-6 [overflow-wrap:anywhere] sm:text-base">
          <caption className="p-5 text-xl font-semibold sm:text-2xl">{text.caption}</caption>
          <thead className="bg-white/5">
            <tr>
              <th scope="col" className="p-3 sm:p-5">{text.feature}</th>
              <th scope="col" className="p-3 sm:p-5">{text.free}</th>
              <th scope="col" className="bg-emerald-400/10 p-3 text-emerald-200 sm:p-5">PRO</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([feature, free, pro]) => (
              <tr key={feature} className="border-t border-white/10">
                <th scope="row" className="p-3 font-medium sm:p-5">{feature}</th>
                <td className="p-3 text-white/80 sm:p-5">{free}</td>
                <td className="bg-emerald-400/5 p-3 text-emerald-100 sm:p-5">{pro}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap justify-center gap-x-8 text-center">
        <Link className={linkStyle} href="/calma-vs-calm">{text.calm}</Link>
        <Link className={linkStyle} href="/calma-vs-bettersleep">{text.betterSleep}</Link>
      </div>
    </section>
  );
}

export function TravelChecklist() {
  const text = guideCopy(useLocale());
  return (
    <section className="mx-auto max-w-4xl px-6">
      <h2 className="text-center text-2xl font-semibold">{text.testTitle}</h2>
      <ol className="mt-6 list-decimal space-y-4 rounded-3xl border border-white/10 bg-white/5 py-6 pr-6 pl-12 leading-7 text-white/80 marker:text-emerald-300">
        {[text.install, text.mix, text.test].map(step => <li key={step}>{step}</li>)}
      </ol>
    </section>
  );
}

export function GuideFaq({ topic, heading }: { topic: "travel" | "plans"; heading: string }) {
  const text = guideCopy(useLocale());
  const entries = topic === "travel"
    ? [[text.networkQuestion, text.networkAnswer], [text.screenQuestion, text.screenAnswer], [text.proRequired, text.freeOffline]]
    : [[text.tryMixer, text.recipe], [text.proRequired, text.freeOffline]];
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map(([name, answer]) => ({
      "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <h2 className="mb-8 text-center text-3xl font-semibold">{heading}</h2>
      <div className="space-y-6">
        {entries.map(([question, answer]) => (
          <div key={question} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">{question}</h3>
            <p className="mt-3 leading-7 text-white/75">{answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
