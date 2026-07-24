import React from "react";
import { useI18n } from "../i18n/I18nContext";
import { LOCALE_LABELS } from "../i18n/translations";

export default function LanguageSwitcher({ className = "" }) {
  const { locale, setLocale, locales } = useI18n();

  return (
    <select
      value={locale}
      onChange={(e) => setLocale(e.target.value)}
      aria-label="Language"
      className={`rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-600 outline-none transition-colors focus:border-indigo-600 ${className}`}
    >
      {locales.map((code) => (
        <option key={code} value={code}>
          {LOCALE_LABELS[code] ?? code}
        </option>
      ))}
    </select>
  );
}
