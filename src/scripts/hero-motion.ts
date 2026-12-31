// No per-frame JavaScript: CSS handles motion; events only update its state.
const targets = [...document.querySelectorAll<HTMLElement>('[data-hero-motion]')];
const staticMotion = window.matchMedia('(prefers-reduced-motion: reduce), (update: slow)');
const visibility = new WeakMap<HTMLElement, boolean>();
// No per-frame JavaScript: CSS handles motion; events only update its state.

const sync = () => {
  for (const target of targets) {
    target.dataset.motionReady = String(!staticMotion.matches);
    target.dataset.paused = String(document.hidden || visibility.get(target) === false);
  }
};

if (targets.length) {
  staticMotion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  if ('IntersectionObserver' in window) {
    const observedTargets = new Map<Element, HTMLElement[]>();
    for (const target of targets) {
      const selector = target.dataset.motionObserve;
      const observed = (selector && document.querySelector(selector)) || target;
      const group = observedTargets.get(observed) ?? [];
      group.push(target);
      observedTargets.set(observed, group);
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        for (const target of observedTargets.get(entry.target) ?? []) {
          visibility.set(target, entry.isIntersecting);
        }
      }
      sync();
    }, { rootMargin: '40px' });
    for (const observed of observedTargets.keys()) observer.observe(observed);
  }
  sync();
}
