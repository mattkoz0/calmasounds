import Image from "next/image";
import { useLocale } from "next-intl";
import { screenshotPaths } from "@/app/utils/screenshots";

const captions: Record<string, string[]> = {
  "en": [
    "Calma sound mixer with separate volume controls",
    "Sound library with 193 sounds in PRO",
    "Night Sky and guided breathing in Calma",
    "Free and PRO features compared"
  ],
  "pl": [
    "Mikser Calma z osobną regulacją głośności każdej warstwy",
    "Biblioteka 193 dźwięków w wersji PRO",
    "Nocne niebo i ćwiczenia oddechowe w aplikacji Calma",
    "Porównanie wersji bezpłatnej i PRO"
  ],
  "de": [
    "Calma-Mixer mit einzelnen Lautstärkereglern",
    "Klangbibliothek mit 193 Klängen in PRO",
    "Nachthimmel und Atemübungen in Calma",
    "Kostenlose Version und PRO im Vergleich"
  ],
  "fr": [
    "Mixeur Calma avec réglages de volume individuels",
    "Bibliothèque de 193 sons avec PRO",
    "Ciel nocturne et exercices de respiration dans Calma",
    "Comparatif des versions gratuite et PRO"
  ],
  "es": [
    "Mezclador de Calma con controles de volumen individuales",
    "Biblioteca de 193 sonidos con PRO",
    "Cielo nocturno y ejercicios de respiración en Calma",
    "Comparación de la versión gratuita y PRO"
  ],
  "pt-BR": [
    "Mixer do Calma com controles de volume individuais",
    "Biblioteca com 193 sons na versão PRO",
    "Céu noturno e exercícios de respiração no Calma",
    "Comparação das versões gratuita e PRO"
  ],
  "ja": [
    "音ごとに音量を調整できるCalmaのミキサー",
    "PRO版の193種類の音",
    "Calmaの夜空と呼吸ガイド",
    "無料版とPRO版の比較"
  ],
  "ko": [
    "소리별 볼륨 조절이 가능한 Calma 믹서",
    "PRO의 193가지 소리 모음",
    "Calma의 밤하늘과 호흡 가이드",
    "무료 버전과 PRO 비교"
  ]
};

export default function AppScreenshots({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const labels = captions[locale] ?? captions.en;
  return (
    <div className={compact ? "mt-8 grid gap-6 sm:grid-cols-2" : "grid gap-6 sm:grid-cols-2 lg:grid-cols-4"}>
      {screenshotPaths(locale, compact).map((src, index) => (
        <div key={src} className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3">
          <Image
            src={src}
            alt={labels[index]}
            width={720}
            height={1280}
            sizes={compact ? "(max-width: 640px) 90vw, 460px" : "(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 255px"}
            className="h-auto w-full rounded-2xl"
          />
        </div>
      ))}
    </div>
  );
}
