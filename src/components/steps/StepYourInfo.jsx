import React from "react";
import FormField from "../ui/FormField";
import { useI18n } from "../../i18n/I18nContext";

export default function StepYourInfo({ data, errors, onChange }) {
  const { t } = useI18n();

  return (
    <div>
      <h1 className="font-mono text-3xl font-bold text-slate-900">
        {t("ui.yourInfoTitle")}
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        {t("ui.yourInfoSubtitle")}
      </p>

      <div className="mt-8 space-y-5">
        <FormField
          label={t("ui.nameLabel")}
          name="name"
          value={data.name}
          onChange={onChange}
          placeholder={t("ui.namePlaceholder")}
          error={errors.name}
        />
        <FormField
          label={t("ui.emailLabel")}
          name="email"
          value={data.email}
          onChange={onChange}
          placeholder={t("ui.emailPlaceholder")}
          error={errors.email}
        />
        <FormField
          label={t("ui.phoneLabel")}
          name="phone"
          value={data.phone}
          onChange={onChange}
          placeholder={t("ui.phonePlaceholder")}
          error={errors.phone}
        />
      </div>
    </div>
  );
}
