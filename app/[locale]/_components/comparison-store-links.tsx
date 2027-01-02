import { getTranslations } from "next-intl/server";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { PRODUCT } from "@/app/utils/product";

export default async function ComparisonStoreLinks() {
  const t = await getTranslations("Download");
  const stores = [
    { href: PRODUCT.stores[0], Icon: FaGooglePlay, label: t("googlePlay") },
    { href: PRODUCT.stores[1], Icon: FaApple, label: t("appStore") },
  ];

  return (
    <div className="mt-10 flex flex-wrap justify-center gap-4">
      {stores.map(({ href, Icon, label }) => (
        <a
          key={href}
          href={href}
          data-cta-location="comparison_hero"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:scale-[1.02]"
        >
          <Icon aria-hidden="true" />
          {label}
        </a>
      ))}
    </div>
  );
}
