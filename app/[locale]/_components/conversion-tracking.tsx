"use client";

import { useEffect } from "react";
import { campaignToken, storeCampaign } from "@/app/utils/store-campaign";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function compactLabel(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 60);
}

function getLinkLocation(anchor: HTMLAnchorElement) {
  if (anchor.dataset.ctaLocation) return anchor.dataset.ctaLocation;
  if (anchor.closest("header")) return "header";
  if (anchor.closest("footer")) return "footer";
  if (anchor.closest("article")) return "article";
  return "page";
}

export default function ConversionTracking() {
  useEffect(() => {
    const landingPath = window.location.pathname;
    const entry = new URL(window.location.href).searchParams;
    const trackConversionClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const destination = new URL(anchor.href, window.location.href);
      const isGooglePlay = destination.hostname === "play.google.com" && destination.searchParams.get("id") === "pl.mitysoft.calma";
      const isAppStore = destination.hostname === "apps.apple.com" && /\/id6761824923\/?$/.test(destination.pathname);
      const linkText = compactLabel(anchor.textContent || anchor.getAttribute("aria-label") || "cta");
      const pagePath = window.location.pathname;
      const current = new URL(window.location.href).searchParams;
      const params = current.has("utm_campaign") || current.has("utm_source") ? current : entry;
      const linkLocation = getLinkLocation(anchor);
      const isDownloadPage = destination.origin === window.location.origin && /\/download\/?$/.test(destination.pathname);

      if (isDownloadPage) {
        for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
          const value = params.get(key);
          if (value && !destination.searchParams.has(key)) destination.searchParams.set(key, value);
        }
        anchor.href = destination.toString();
      }

      if (anchor.dataset.ctaLocation || isDownloadPage) {
        window.gtag?.("event", "cta_click", {
          page_path: pagePath,
          landing_path: landingPath,
          link_text: linkText || linkLocation,
          link_location: linkLocation,
          link_url: destination.pathname,
        });
      }

      if (!isGooglePlay && !isAppStore) return;

      const store = isGooglePlay ? "google_play" : "app_store";

      const label = compactLabel(`${pagePath === "/" ? "home" : pagePath}_${linkLocation}`);
      const campaign = storeCampaign(params, label);
      if (isGooglePlay && !destination.searchParams.has("referrer")) {
        destination.searchParams.set("referrer", campaign.toString());
      }

      if (isAppStore) {
        if (!destination.searchParams.has("pt")) destination.searchParams.set("pt", "127453443");
        const explicit = destination.searchParams.get("ct");
        const name = params.get("utm_campaign");
        destination.searchParams.set("ct", campaignToken(explicit || (name ? `${name}_${label}` : label)));
      }

      anchor.href = destination.toString();
      window.gtag?.("event", "store_click", {
        store,
        landing_path: landingPath,
        page_path: pagePath,
        link_text: linkText || linkLocation,
        link_location: linkLocation,
      });
    };

    document.addEventListener("click", trackConversionClick, { capture: true });
    return () => document.removeEventListener("click", trackConversionClick, { capture: true });
  }, []);

  return null;
}
