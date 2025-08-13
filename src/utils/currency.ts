import { ENV } from './env';
export const money = (n: number) =>
  new Intl.NumberFormat(ENV.LOCALE, { style: 'currency', currency: ENV.CURRENCY }).format(n);
