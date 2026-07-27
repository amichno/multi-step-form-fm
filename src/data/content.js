export const STEPS = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }];

export const PLANS = [
  {
    id: 'arcade',
    priceMonthly: 9,
    priceYearly: 90,
    icon: 'arcade',
    color: 'bg-orange-400',
  },
  {
    id: 'advanced',
    priceMonthly: 12,
    priceYearly: 120,
    icon: 'advanced',
    color: 'bg-rose-500',
  },
  {
    id: 'pro',
    priceMonthly: 15,
    priceYearly: 150,
    icon: 'pro',
    color: 'bg-indigo-600',
  },
];

export const ADDONS = [
  { id: 'online-service', priceMonthly: 1, priceYearly: 10 },
  { id: 'larger-storage', priceMonthly: 2, priceYearly: 20 },
  { id: 'customizable-profile', priceMonthly: 2, priceYearly: 20 },
];

export const EMAIL_SUPPORT = 'support@lorumgaming.com';

export const INITIAL_DATA = {
  name: '',
  email: '',
  phone: '',
  plan: '',
  billing: 'monthly',
  addons: [],
};

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_REGEX = /^[+\d][\d\s-]{7,}$/;
