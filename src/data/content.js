// Teksty widoczne dla użytkownika (nazwy, opisy, etykiety) znajdują się
// teraz w src/i18n/translations.js. Ten plik trzyma tylko dane
// strukturalne (id, ceny, ikony, kolory), które nie zależą od języka.

export const STEPS = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }];

export const PLANS = [
  { id: "arcade", priceMonthly: 9, priceYearly: 90, icon: "arcade", color: "bg-orange-400" },
  { id: "advanced", priceMonthly: 12, priceYearly: 120, icon: "advanced", color: "bg-rose-500" },
  { id: "pro", priceMonthly: 15, priceYearly: 150, icon: "pro", color: "bg-indigo-600" },
];

export const ADDONS = [
  { id: "online-service", priceMonthly: 1, priceYearly: 10 },
  { id: "larger-storage", priceMonthly: 2, priceYearly: 20 },
  { id: "customizable-profile", priceMonthly: 2, priceYearly: 20 },
];
