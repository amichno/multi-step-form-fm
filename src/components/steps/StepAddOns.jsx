import React from "react";
import AddOnItem from "../ui/AddOnItem";
import { ADDONS } from "../../data/content";
import { useI18n } from "../../i18n/I18nContext";

export default function StepAddOns({ data, onToggleAddon }) {
  const { t } = useI18n();

  return (
    <div>
      <h1 className="font-mono text-3xl font-bold text-slate-900">
        {t("ui.addOnsTitle")}
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        {t("ui.addOnsSubtitle")}
      </p>

      <div className="mt-6 space-y-3">
        {ADDONS.map((addon) => (
          <AddOnItem
            key={addon.id}
            addon={addon}
            billing={data.billing}
            checked={data.addons.includes(addon.id)}
            onToggle={onToggleAddon}
          />
        ))}
      </div>
    </div>
  );
}
