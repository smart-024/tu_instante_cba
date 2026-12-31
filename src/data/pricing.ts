import type { OrderDraft } from './polaroid-options';

export const examplePricing = {
  basePerPhoto: { mini: 1000, clasica: 1500 },
  borderPerPhoto: 300,
  textPerPhoto: 300,
  discountPercent: { 12: 0, 24: 10, 36: 20 },
} as const;

export function calculateOrderPrice(order: OrderDraft) {
  const basePerPhoto = examplePricing.basePerPhoto[order.size];
  const borderPerPhoto = order.border === 'blanco' ? 0 : examplePricing.borderPerPhoto;
  const textPerPhoto = order.text.trim() ? examplePricing.textPerPhoto : 0;
  const pricePerPhoto = basePerPhoto + borderPerPhoto + textPerPhoto;
  const subtotal = pricePerPhoto * order.quantity;
  const discountPercent = examplePricing.discountPercent[order.quantity];
  const discount = Math.round(subtotal * discountPercent / 100);
  return { basePerPhoto, borderPerPhoto, textPerPhoto, pricePerPhoto, subtotal, discountPercent, discount, total: subtotal - discount };
}

const arsFormatter = new Intl.NumberFormat('es-AR', {
  style: 'currency', currency: 'ARS', currencyDisplay: 'narrowSymbol',
  minimumFractionDigits: 2, maximumFractionDigits: 2,
});

export const formatArs = (amount: number) => arsFormatter.format(amount).replace(/\s/gu, '');
