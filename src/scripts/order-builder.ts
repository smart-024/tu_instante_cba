import { getPersonalization, parseOrderDraft, textLimit } from '../data/polaroid-options';
import { calculateOrderPrice } from '../data/pricing';
import { createPriceOdometer } from './price-odometer';
import { readOrderDraft, orderPageUrl } from './order-draft';

for (const builder of document.querySelectorAll<HTMLElement>('[data-order-builder]')) {
  const form = builder.querySelector<HTMLFormElement>('[data-order-form]');
  const textInput = builder.querySelector<HTMLTextAreaElement>('[data-order-text]');
  const preview = builder.querySelector<HTMLElement>('[data-preview-print]');
  const caption = builder.querySelector<HTMLElement>('[data-preview-text]');
  const count = builder.querySelector<HTMLElement>('[data-text-count]');
  const limitStatus = builder.querySelector<HTMLElement>('[data-text-limit-status]');
  const continueButton = builder.querySelector<HTMLButtonElement>('[data-order-continue]');
  const error = builder.querySelector<HTMLElement>('[data-order-error]');
  const priceTotal = builder.querySelector<HTMLElement>('[data-preview-total]');
  const priceDiscount = builder.querySelector<HTMLElement>('[data-preview-discount]');
  if (!form || !textInput || !preview || !caption || !count || !limitStatus || !continueButton || !error || !priceTotal || !priceDiscount) continue;
  const odometer = createPriceOdometer(priceTotal);

  const restored = readOrderDraft();
  if (restored) {
    for (const input of form.querySelectorAll<HTMLInputElement>('input[type="radio"]')) {
      if (input.name === 'size') input.checked = input.value === restored.size;
      if (input.name === 'border') input.checked = input.value === restored.border;
      if (input.name === 'quantity') input.checked = input.value === String(restored.quantity);
    }
    textInput.value = restored.text;
  }

  const readSelection = () => {
    const values = new FormData(form);
    return parseOrderDraft({
      size: values.get('size'), border: values.get('border'),
      quantity: Number(values.get('quantity')), text: textInput.value,
    });
  };

  const updateOptions = () => {
    const draft = readSelection();
    if (!draft) return;
    preview.dataset.border = draft.border;
    const price = calculateOrderPrice(draft);
    odometer.set(price.total);
    const hideDiscount = price.discountPercent === 0;
    if (priceDiscount.hidden !== hideDiscount) priceDiscount.hidden = hideDiscount;
    const discountText = hideDiscount ? '' : `(${price.discountPercent}% de descuento)`;
    if (priceDiscount.textContent !== discountText) priceDiscount.textContent = discountText;
  };

  const updateText = () => {
    const result = getPersonalization(textInput.value);
    if (result.truncated) {
      const caret = textInput.selectionStart;
      textInput.value = result.text;
      const position = Math.min(caret, result.text.length);
      textInput.setSelectionRange(position, position);
    }
    caption.textContent = result.text;
    count.textContent = String(result.count);
    const message = result.count === textLimit ? `Llegaste al límite de ${textLimit} caracteres.` : '';
    if (limitStatus.textContent !== message) limitStatus.textContent = message;
    updateOptions();
  };

  form.addEventListener('change', updateOptions);
  form.addEventListener('submit', event => {
    event.preventDefault();
    updateText();
    const draft = readSelection();
    error.hidden = draft !== null;
    if (!draft) return;
    window.location.assign(orderPageUrl('/confirmacion', draft));
  });
  textInput.addEventListener('input', event => {
    if (!(event as InputEvent).isComposing) updateText();
  });
  textInput.addEventListener('compositionend', updateText);
  window.addEventListener('pageshow', updateText);

  // Native maxlength remains the no-JS fallback. JS enforces 50 visible
  // characters so emoji and combining accents are not cut in half.
  textInput.removeAttribute('maxlength');
  updateText();
  continueButton.disabled = false;
}

