import React from "react";
import { useI18n } from "../../i18n/I18nContext";

export default function AddOnItem({ addon, billing, checked, onToggle }) {
  const { t } = useI18n();
  const price = billing === "yearly" ? addon.priceYearly : addon.priceMonthly;
  const suffix = billing === "yearly" ? "/yr" : "/mo";

  return (
    <label
      className={`flex cursor-pointer items-center gap-4 rounded-lg border px-4 py-3.5 transition-colors ${
        checked
          ? "border-indigo-600 bg-indigo-50"
          : "border-slate-300 hover:border-indigo-400"
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onToggle(addon.id)}
        className="h-5 w-5 flex-none rounded accent-indigo-600"
      />
      <div className="flex-1">
        <p className="text-sm font-bold text-slate-900">
          {t(`addons.${addon.id}.name`)}
        </p>
        <p className="text-xs text-slate-500">
          {t(`addons.${addon.id}.description`)}
        </p>
      </div>
      <p className="flex-none text-sm text-indigo-600">
        +${price}{suffix}
      </p>
    </label>
  );
}
