import { PRODUCT } from "@/app/utils/product";

export default function Developer() {
  return (
    <>
      {PRODUCT.developer}{" · "}
      <a href={PRODUCT.stores[0]} data-cta-location="press_developer" className="underline underline-offset-4">
        {PRODUCT.developerBrand} (Google Play)
      </a>{" · "}
      <a href={PRODUCT.stores[1]} data-cta-location="press_developer" className="underline underline-offset-4">
        App Store
      </a>
    </>
  );
}
