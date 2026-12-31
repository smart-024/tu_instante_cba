import { formatArs } from '../data/pricing.ts';

export function digitSequence(from: number, to: number, direction: 1 | -1): number[] {
  const distance = ((to - from) * direction + 10) % 10;
  return Array.from({ length: distance + 1 }, (_, index) => (from + index * direction + 10) % 10);
}

export function createPriceOdometer(element: HTMLElement) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce), (update: slow)');
  const accessible = document.createElement('span');
  accessible.className = 'price-odometer__accessible';
  const visual = document.createElement('span');
  visual.className = 'price-odometer__visual';
  visual.setAttribute('aria-hidden', 'true');
  const running = new Set<{ animation: Animation; settle: () => void }>();
  let previous: number | null = null;
  let visible = true;

  const settleAnimations = () => {
    for (const motion of running) {
      motion.animation.onfinish = null;
      motion.animation.cancel();
      motion.settle();
    }
    running.clear();
  };
  const onVisibility = () => { if (document.hidden) settleAnimations(); };
  const onMotionPreference = () => { if (media.matches) settleAnimations(); };
  document.addEventListener('visibilitychange', onVisibility);
  media.addEventListener('change', onMotionPreference);
  const observer = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting ?? true;
      if (!visible) settleAnimations();
    })
    : null;
  observer?.observe(element);

  return {
    set(amount: number) {
      if (!Number.isFinite(amount) || amount < 0 || amount === previous) return;
      settleAnimations();
      const formatted = formatArs(amount);
      const oldDigits = previous === null ? [] : Array.from(formatArs(previous)).filter(character => /\d/.test(character));
      const newDigits = Array.from(formatted).filter(character => /\d/.test(character));
      const direction = previous === null || amount > previous ? 1 : -1;
      const animate = previous !== null && visible && !document.hidden && !media.matches && typeof element.animate === 'function';
      const wheels: Array<{ track: HTMLSpanElement; values: number[]; digit: number; index: number }> = [];
      let digitIndex = 0;

      const columns = Array.from(formatted, character => {
        const column = document.createElement('span');
        if (!/\d/.test(character)) {
          column.textContent = character;
          return column;
        }
        const digit = Number(character);
        const oldIndex = oldDigits.length - newDigits.length + digitIndex;
        const from = Number(oldDigits[oldIndex] ?? '0');
        const values = animate ? digitSequence(from, digit, direction) : [digit];
        column.className = 'price-odometer__digit';
        const track = document.createElement('span');
        track.className = 'price-odometer__track';
        const ordered = direction === 1 ? values : [...values].reverse();
        for (const value of ordered) {
          const row = document.createElement('span');
          row.className = 'price-odometer__row';
          row.textContent = String(value);
          track.append(row);
        }
        column.append(track);
        wheels.push({ track, values, digit, index: digitIndex++ });
        return column;
      });

      // Only the final amount enters the live region; reel digits are decorative.
      accessible.textContent = formatted;
      visual.replaceChildren(...columns);
      if (previous === null) {
        element.classList.add('price-odometer');
        element.replaceChildren(accessible, visual);
      }
      previous = amount;

      for (const { track, values, digit, index } of wheels) {
        if (values.length === 1 || typeof track.animate !== 'function') continue;
        const offset = ((values.length - 1) * 1.2).toFixed(1);
        const start = direction === 1 ? 'translateY(0)' : `translateY(-${offset}em)`;
        const end = direction === 1 ? `translateY(-${offset}em)` : 'translateY(0)';
        track.style.transform = end;
        track.classList.add('price-odometer__track--rolling');
        const settle = () => {
          const row = document.createElement('span');
          row.className = 'price-odometer__row';
          row.textContent = String(digit);
          track.replaceChildren(row);
          track.style.transform = 'none';
          track.classList.remove('price-odometer__track--rolling');
        };
        const animation = track.animate([{ transform: start }, { transform: end }], {
          duration: 560, delay: index * 20,
          easing: 'cubic-bezier(0.22, 0.8, 0.25, 1)', fill: 'backwards',
        });
        const motion = { animation, settle };
        running.add(motion);
        animation.onfinish = () => {
          running.delete(motion);
          animation.onfinish = null;
          animation.cancel();
          settle();
        };
      }
    },
    destroy() {
      settleAnimations();
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      media.removeEventListener('change', onMotionPreference);
    },
  };
}
