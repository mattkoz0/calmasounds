export function screenshotPaths(locale: string, compact = false) {
  const screens = compact ? ["mixer", "library"] : ["mixer", "library", "ritual", "plans"];
  return screens.map(name => `/screenshots/${locale}/${name}.webp`);
}
