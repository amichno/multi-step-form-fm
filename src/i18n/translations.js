// Dodanie nowego języka: dodaj nowy klucz (np. "de") do `translations`
// poniżej, skopiuj strukturę z "en" i przetłumacz wartości, a następnie
// dodaj jego nazwę wyświetlaną do `LOCALE_LABELS`.

export const translations = {
  en: {
    steps: {
      1: "Your info",
      2: "Select plan",
      3: "Add-ons",
      4: "Summary",
    },
    ui: {
      stepLabel: "Step",
      goBack: "Go Back",
      nextStep: "Next Step",
      confirm: "Confirm",

      thankYouTitle: "Thank you!",
      thankYouBody:
        "Thanks for confirming your subscription! We hope you have fun using our platform. If you ever need support, please feel free to email us at",

      yourInfoTitle: "Personal info",
      yourInfoSubtitle:
        "Please provide your name, email address, and phone number.",
      nameLabel: "Name",
      namePlaceholder: "e.g. Stephen King",
      emailLabel: "Email Address",
      emailPlaceholder: "e.g. stephenking@lorem.com",
      phoneLabel: "Phone Number",
      phonePlaceholder: "e.g. +1 234 567 890",

      selectPlanTitle: "Select your plan",
      selectPlanSubtitle: "You have the option of monthly or yearly billing.",
      monthly: "Monthly",
      yearly: "Yearly",
      monthsFree: "2 months free",

      addOnsTitle: "Pick add-ons",
      addOnsSubtitle: "Add-ons help enhance your gaming experience.",

      summaryTitle: "Finishing up",
      summarySubtitle: "Double-check everything looks OK before confirming.",
      change: "Change",
      noPlanSelected: "No plan selected",
      totalPerMonth: "Total (per month)",
      totalPerYear: "Total (per year)",

      errorRequired: "This field is required",
      errorEmail: "Enter a valid email",
      errorPhone: "Enter a valid phone number",
      errorPlan: "Please select a plan to continue",
    },
    plans: {
      arcade: { name: "Arcade" },
      advanced: { name: "Advanced" },
      pro: { name: "Pro" },
    },
    addons: {
      "online-service": {
        name: "Online service",
        description: "Access to multiplayer games",
      },
      "larger-storage": {
        name: "Larger storage",
        description: "Extra 1TB of cloud save",
      },
      "customizable-profile": {
        name: "Customizable profile",
        description: "Custom theme on your profile",
      },
    },
  },

  pl: {
    steps: {
      1: "Twoje dane",
      2: "Wybór planu",
      3: "Dodatki",
      4: "Podsumowanie",
    },
    ui: {
      stepLabel: "Krok",
      goBack: "Wstecz",
      nextStep: "Dalej",
      confirm: "Potwierdź",

      thankYouTitle: "Dziękujemy!",
      thankYouBody:
        "Dziękujemy za potwierdzenie subskrypcji! Mamy nadzieję, że korzystanie z naszej platformy sprawi Ci frajdę. Jeśli będziesz potrzebować pomocy, napisz do nas na",

      yourInfoTitle: "Dane osobowe",
      yourInfoSubtitle: "Podaj swoje imię, adres e-mail i numer telefonu.",
      nameLabel: "Imię i nazwisko",
      namePlaceholder: "np. Jan Kowalski",
      emailLabel: "Adres e-mail",
      emailPlaceholder: "np. jan.kowalski@example.com",
      phoneLabel: "Numer telefonu",
      phonePlaceholder: "np. +48 123 456 789",

      selectPlanTitle: "Wybierz swój plan",
      selectPlanSubtitle:
        "Masz do wyboru rozliczenie miesięczne lub roczne.",
      monthly: "Miesięcznie",
      yearly: "Rocznie",
      monthsFree: "2 miesiące gratis",

      addOnsTitle: "Wybierz dodatki",
      addOnsSubtitle: "Dodatki pomogą ulepszyć Twoje wrażenia z gry.",

      summaryTitle: "Ostatni krok",
      summarySubtitle: "Sprawdź, czy wszystko się zgadza przed potwierdzeniem.",
      change: "Zmień",
      noPlanSelected: "Nie wybrano planu",
      totalPerMonth: "Suma (za miesiąc)",
      totalPerYear: "Suma (za rok)",

      errorRequired: "To pole jest wymagane",
      errorEmail: "Podaj prawidłowy adres e-mail",
      errorPhone: "Podaj prawidłowy numer telefonu",
      errorPlan: "Wybierz plan, aby przejść dalej",
    },
    plans: {
      arcade: { name: "Arcade" },
      advanced: { name: "Advanced" },
      pro: { name: "Pro" },
    },
    addons: {
      "online-service": {
        name: "Usługa online",
        description: "Dostęp do gier wieloosobowych",
      },
      "larger-storage": {
        name: "Większa przestrzeń dyskowa",
        description: "Dodatkowy 1TB na zapisy w chmurze",
      },
      "customizable-profile": {
        name: "Personalizowany profil",
        description: "Własny motyw na Twoim profilu",
      },
    },
  },
};

export const LOCALES = Object.keys(translations);

export const LOCALE_LABELS = {
  en: "English",
  pl: "Polski",
};
