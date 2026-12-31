import { sizes, borders } from '../data/polaroid-options';
import { calculateOrderPrice, formatArs } from '../data/pricing';
import { readOrderDraft, orderPageUrl } from './order-draft';

const confirmation = document.querySelector<HTMLElement>('[data-order-confirmation]');
if (confirmation) {
  const details = confirmation.querySelector<HTMLElement>('[data-confirmation-details]');
  const empty = confirmation.querySelector<HTMLElement>('[data-confirmation-empty]');
  const size = confirmation.querySelector<HTMLElement>('[data-confirmation-size]');
  const border = confirmation.querySelector<HTMLElement>('[data-confirmation-border]');
  const quantity = confirmation.querySelector<HTMLElement>('[data-confirmation-quantity]');
  const text = confirmation.querySelector<HTMLElement>('[data-confirmation-text]');
  const edit = confirmation.querySelector<HTMLAnchorElement>('[data-edit-order]');
  if (details && empty && size && border && quantity && text && edit) {
    const draft = readOrderDraft();
    if (draft) {
      size.textContent = sizes.find(option => option.value === draft.size)!.label;
      border.textContent = borders.find(option => option.value === draft.border)!.label;
      quantity.textContent = String(draft.quantity);
      text.textContent = draft.text.trim() ? draft.text : 'Sin texto';
      const price = calculateOrderPrice(draft);
      const fields = [
        ['[data-price-base]', formatArs(price.basePerPhoto)],
        ['[data-price-border]', formatArs(price.borderPerPhoto)],
        ['[data-price-text]', formatArs(price.textPerPhoto)],
        ['[data-price-subtotal-label]', `Subtotal (${draft.quantity} fotos)`],
        ['[data-price-subtotal]', formatArs(price.subtotal)],
        ['[data-price-discount-label]', `Descuento (${price.discountPercent}%)`],
        ['[data-price-discount]', `−${formatArs(price.discount)}`],
        ['[data-price-total]', formatArs(price.total)],
        ['[data-payment-amount]', formatArs(price.total)],
      ] as const;
      for (const [selector, value] of fields) {
        const field = confirmation.querySelector<HTMLElement>(selector);
        if (field) field.textContent = value;
      }
      const discountRow = confirmation.querySelector<HTMLElement>('[data-price-discount-row]');
      if (discountRow) discountRow.hidden = price.discountPercent === 0;
      edit.href = orderPageUrl('/tu-pedido', draft);
      details.hidden = false;
    } else {
      empty.hidden = false;
    }
  }
}
