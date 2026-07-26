import React from "react";
import { ChevronDown } from "lucide-react";
import { useI18n } from "../i18n/I18nContext";
import { LOCALE_LABELS } from "../i18n/translations";

export default function LanguageSwitcher({ className = "" }) {
  const { locale, setLocale, locales } = useI18n();

  return (
    <div className={`relative inline-block ${className}`}>
      <select
        value={locale}
        onChange={(e) => setLocale(e.target.value)}
        aria-label="Language"
        className="appearance-none rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-8 text-sm font-medium text-slate-900 outline-none transition-colors hover:border-indigo-400 focus:border-indigo-600"
      >
        {locales.map((code) => (
          <option key={code} value={code}>
            {LOCALE_LABELS[code] ?? code}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
    </div>
  );
}
