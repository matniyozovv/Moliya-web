import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('uz-UZ', {
    style: 'currency',
    currency: currency === 'USD' ? 'USD' : (currency === 'UZS' ? 'UZS' : 'USD'),
    minimumFractionDigits: 0,
  }).format(amount);
};
