export function initOrderingGuide(carousel: HTMLElement): void {
  const track = carousel.querySelector<HTMLOListElement>('[data-guide-track]');
  const viewport = carousel.querySelector<HTMLElement>('[data-guide-viewport]');
  const slides = [...carousel.querySelectorAll<HTMLElement>('[data-guide-slide]')];
  const previous = carousel.querySelector<HTMLButtonElement>('[data-guide-previous]');
  const next = carousel.querySelector<HTMLButtonElement>('[data-guide-next]');
  const status = carousel.querySelector<HTMLElement>('[data-guide-status]');
  const progress = carousel.querySelector<HTMLElement>('[data-guide-progress]');
  const dots = [...carousel.querySelectorAll<HTMLElement>('[data-guide-dot]')];

  if (!track || !viewport || !previous || !next || !status || slides.length < 2 || carousel.dataset.ready) return;

  let current = 0;
  let touch: { x: number; y: number; id: number } | null = null;

  const render = (announce = false) => {
    track.style.setProperty('--slide-offset', `${-current * 100}%`);
    previous.setAttribute('aria-disabled', String(current === 0));
    next.setAttribute('aria-disabled', String(current === slides.length - 1));

    slides.forEach((slide, index) => {
      slide.inert = index !== current;
      slide.setAttribute('aria-hidden', String(index !== current));
      slide.setAttribute('aria-posinset', String(index + 1));
      slide.setAttribute('aria-setsize', String(slides.length));
      dots[index]?.setAttribute('data-active', String(index === current));
      // Load the current and upcoming illustration before the next swipe.
      const image = slide.querySelector('img');
      if (image && Math.abs(index - current) <= 1) image.loading = 'eager';
    });

    if (announce) {
      status.textContent = `Paso ${current + 1} de ${slides.length}: ${slides[current].querySelector('h3')?.textContent ?? ''}`;
    }
  };

  const goTo = (index: number) => {
    const destination = Math.max(0, Math.min(index, slides.length - 1));
    if (destination === current) return;
    current = destination;
    render(true);
  };

  previous.addEventListener('click', () => goTo(current - 1));
  next.addEventListener('click', () => goTo(current + 1));
  carousel.addEventListener('keydown', event => {
    const destinations: Record<string, number> = {
      ArrowLeft: current - 1,
      ArrowRight: current + 1,
      Home: 0,
      End: slides.length - 1,
    };
    if (!(event.key in destinations) || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    goTo(destinations[event.key]);
  });

  viewport.addEventListener('pointerdown', event => {
    if (!event.isPrimary || (event.pointerType !== 'touch' && event.pointerType !== 'pen')) return;
    touch = { x: event.clientX, y: event.clientY, id: event.pointerId };
  });
  viewport.addEventListener('pointerup', event => {
    if (!touch || event.pointerId !== touch.id) return;
    const dx = event.clientX - touch.x;
    const dy = event.clientY - touch.y;
    touch = null;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      goTo(current + (dx < 0 ? 1 : -1));
    }
  });
  viewport.addEventListener('pointercancel', () => { touch = null; });

  render();
  carousel.dataset.ready = 'true';
  carousel.setAttribute('role', 'group');
  carousel.setAttribute('aria-roledescription', 'carrusel');
  carousel.setAttribute('aria-label', 'Pasos para pedir tus Polaroids');
  carousel.tabIndex = 0;
  previous.hidden = false;
  next.hidden = false;
  if (progress) progress.hidden = false;
}
