// Preserve valid campaign names. Keep a stable suffix when two labels share a prefix.
export function campaignToken(value: string) {
  if (/^[A-Za-z0-9_-]{1,30}$/.test(value)) return value;
  const prefix = value.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  let code = 0;
  for (const char of value) code = (Math.imul(code, 31) + char.codePointAt(0)!) >>> 0;
  return `${prefix.slice(0, 22) || "calma"}_${code.toString(36)}`;
}

export function storeCampaign(params: URLSearchParams, fallbackContent: string) {
  const values = new URLSearchParams({
    utm_source: params.get("utm_source") || "website",
    utm_medium: params.get("utm_medium") || "referral",
    utm_campaign: params.get("utm_campaign") || "website_download",
  });
  const content = params.get("utm_content") || fallbackContent;
  if (content) values.set("utm_content", content);
  return values;
}
