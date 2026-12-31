export const sizes = [
  { value: 'mini', label: 'Mini' },
  { value: 'clasica', label: 'Clásica' },
] as const;

export const borders = [
  { value: 'blanco', label: 'Blanco' },
  { value: 'margaritas', label: 'Margaritas' },
  { value: 'corazones', label: 'Corazones' },
] as const;

export const quantities = [12, 24, 36] as const;
export const textLimit = 50;

export const initialSelection = {
  size: 'clasica',
  border: 'blanco',
  quantity: 12,
} as const;

export interface OrderDraft {
  size: typeof sizes[number]['value'];
  border: typeof borders[number]['value'];
  quantity: typeof quantities[number];
  text: string;
}

export function parseOrderDraft(value: unknown): OrderDraft | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const candidate = value as Record<string, unknown>;
  const size = sizes.find(option => option.value === candidate.size);
  const border = borders.find(option => option.value === candidate.border);
  const quantity = quantities.find(option => option === candidate.quantity);
  if (!size || !border || !quantity || typeof candidate.text !== 'string') return null;
  if (getPersonalization(candidate.text).truncated) return null;
  return { size: size.value, border: border.value, quantity, text: candidate.text };
}

export function deserializeOrderDraft(value: string | null): OrderDraft | null {
  if (!value) return null;
  try { return parseOrderDraft(JSON.parse(value)); }
  catch { return null; }
}

const segmenter = typeof Intl.Segmenter === 'function'
  ? new Intl.Segmenter('es', { granularity: 'grapheme' })
  : null;

// Count visible characters, keeping accents and joined emoji together.
export function getPersonalization(value: string) {
  const characters = segmenter
    ? Array.from(segmenter.segment(value), part => part.segment)
    : Array.from(value);
  return {
    text: characters.slice(0, textLimit).join(''),
    count: Math.min(characters.length, textLimit),
    truncated: characters.length > textLimit,
  };
}
