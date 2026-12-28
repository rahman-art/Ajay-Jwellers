import { Product } from './types';

export type BagItem = { product: Product; quantity: number };
export type PaymentMethod = 'upi' | 'card' | 'wallet' | 'cod';
export const paymentNames: Record<PaymentMethod, string> = {
  upi: 'UPI', card: 'Credit / debit card', wallet: 'Digital wallet', cod: 'Cash on delivery',
};
export const FREE_SHIPPING = 3500;
export const SHIPPING_FEE = 149;
export const PROMO_CODE = 'SPARKLE10';
export const money = (amount: number) => `Rs. ${amount.toLocaleString('en-IN')}`;
export function totals(items: BagItem[], promo = '', express = false) {
  const subtotal = items.reduce((sum, item) => sum + (item.product.salePrice || item.product.price) * item.quantity, 0);
  const discount = promo.trim().toUpperCase() === PROMO_CODE ? Math.round(subtotal * 0.1) : 0;
  const shipping = !items.length ? 0 : express ? 249 : subtotal >= FREE_SHIPPING ? 0 : SHIPPING_FEE;
  return { subtotal, discount, shipping, total: subtotal - discount + shipping };
}
export type DemoOrder = {
  id: string; createdAt: string; items: BagItem[];
  payment: PaymentMethod; express: boolean;
  totals: ReturnType<typeof totals>;
};
