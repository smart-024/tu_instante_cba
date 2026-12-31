import { deserializeOrderDraft, type OrderDraft } from '../data/polaroid-options';

const storageKey = 'tu-instante:order-draft';
type OrderPage = '/tu-pedido' | '/confirmacion';

export function readOrderDraft(): OrderDraft | null {
  // A fragment carries the draft when browser session storage is unavailable.
  // Personalized text stays out of request URLs and referrer headers.
  const fragment = new URLSearchParams(window.location.hash.slice(1)).get('pedido');
  if (fragment !== null) return deserializeOrderDraft(fragment);
  try { return deserializeOrderDraft(window.sessionStorage.getItem(storageKey)); }
  catch { return null; }
}

export function orderPageUrl(path: OrderPage, draft: OrderDraft): string {
  const serialized = JSON.stringify(draft);
  try {
    window.sessionStorage.setItem(storageKey, serialized);
    return path;
  } catch {
    const fragment = new URLSearchParams({ pedido: serialized });
    return `${path}#${fragment}`;
  }
}
