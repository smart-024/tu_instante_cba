import test from 'node:test';
import assert from 'node:assert/strict';
import { createPriceOdometer, digitSequence } from '../src/scripts/price-odometer.ts';

function fixture(t, { reduced = false, animateSupported = true } = {}) {
  const originals = Object.fromEntries(['window', 'document', 'IntersectionObserver'].map(key => [key, globalThis[key]]));
  const animations = [];
  const mediaEvents = {};
  const documentEvents = {};
  let onIntersection;
  class Element {
    children = [];
    className = '';
    style = {};
    attributes = {};
    text = '';
    classList = {
      add: name => { this.className += ` ${name}`; },
      remove: name => { this.className = this.className.split(' ').filter(value => value !== name).join(' '); },
    };
    constructor() {
      if (animateSupported) this.animate = (frames, options) => {
        const animation = { frames, options, cancelled: false, onfinish: null, cancel() { this.cancelled = true; } };
        animations.push(animation);
        return animation;
      };
    }
    set textContent(value) { this.text = String(value); this.children = []; }
    get textContent() { return this.text + this.children.map(child => child.textContent).join(''); }
    append(...children) { this.children.push(...children); }
    replaceChildren(...children) { this.text = ''; this.children = children; }
    setAttribute(name, value) { this.attributes[name] = value; }
  }
  const media = {
    matches: reduced,
    addEventListener: (type, callback) => { mediaEvents[type] = callback; },
    removeEventListener: type => { delete mediaEvents[type]; },
  };
  const document = {
    hidden: false,
    createElement: () => new Element(),
    addEventListener: (type, callback) => { documentEvents[type] = callback; },
    removeEventListener: type => { delete documentEvents[type]; },
  };
  class Observer {
    constructor(callback) { onIntersection = callback; }
    observe() {}
    disconnect() {}
  }
  globalThis.document = document;
  globalThis.window = { matchMedia: () => media, IntersectionObserver: Observer };
  globalThis.IntersectionObserver = Observer;
  const element = new Element();
  const odometer = createPriceOdometer(element);
  t.after(() => {
    odometer.destroy();
    for (const [key, value] of Object.entries(originals)) {
      if (value === undefined) delete globalThis[key];
      else globalThis[key] = value;
    }
  });
  return {
    element, odometer, animations, media, document,
    finish: () => { for (const animation of [...animations]) if (!animation.cancelled) animation.onfinish?.(); },
    changeMotion: () => mediaEvents.change(),
    changeVisibility: () => documentEvents.visibilitychange(),
    intersect: visible => onIntersection([{ isIntersecting: visible }]),
    readable: () => element.children[0].textContent,
    visual: () => element.children[1].textContent,
  };
}

test('reels roll in both directions and wrap between 9 and 0', () => {
  assert.deepEqual(digitSequence(3, 6, 1), [3, 4, 5, 6]);
  assert.deepEqual(digitSequence(8, 2, 1), [8, 9, 0, 1, 2]);
  assert.deepEqual(digitSequence(2, 8, -1), [2, 1, 0, 9, 8]);
  assert.deepEqual(digitSequence(7, 7, 1), [7]);
});

test('initial rendering is static and decorative reels are hidden from screen readers', t => {
  const f = fixture(t);
  f.odometer.set(18000);
  assert.equal(f.animations.length, 0);
  assert.equal(f.readable(), '$18.000,00');
  assert.equal(f.visual(), '$18.000,00');
  assert.equal(f.element.children[1].attributes['aria-hidden'], 'true');
});

test('changed totals animate transforms and settle on the exact amount', t => {
  const f = fixture(t);
  f.odometer.set(12000);
  f.odometer.set(34560);
  assert.equal(f.readable(), '$34.560,00');
  assert.ok(f.animations.length > 0);
  assert.ok(f.animations.every(animation => animation.frames.every(frame => Object.keys(frame).join() === 'transform')));
  f.finish();
  assert.equal(f.visual(), '$34.560,00');
  f.odometer.set(12000);
  f.finish();
  assert.equal(f.visual(), '$12.000,00');
});

test('rapid changes cancel old reels and keep the latest total', t => {
  const f = fixture(t);
  f.odometer.set(18000);
  f.odometer.set(34560);
  const old = [...f.animations];
  f.odometer.set(60480);
  assert.ok(old.every(animation => animation.cancelled));
  f.finish();
  assert.equal(f.visual(), '$60.480,00');
  const count = f.animations.length;
  f.odometer.set(60480);
  assert.equal(f.animations.length, count);
});

test('motion preferences disable rolling and settle any active reels', t => {
  const f = fixture(t, { reduced: true });
  f.odometer.set(18000);
  f.odometer.set(34560);
  assert.equal(f.animations.length, 0);
  assert.equal(f.visual(), '$34.560,00');
  f.media.matches = false;
  f.changeMotion();
  f.odometer.set(60480);
  assert.ok(f.animations.length > 0);
  f.media.matches = true;
  f.changeMotion();
  assert.ok(f.animations.every(animation => animation.cancelled));
  assert.equal(f.visual(), '$60.480,00');
});

test('hidden tabs and offscreen amounts show the final value without rolling', t => {
  const f = fixture(t);
  f.odometer.set(18000);
  f.odometer.set(34560);
  f.document.hidden = true;
  f.changeVisibility();
  assert.equal(f.visual(), '$34.560,00');
  f.odometer.set(60480);
  assert.equal(f.visual(), '$60.480,00');
  f.document.hidden = false;
  f.intersect(false);
  const count = f.animations.length;
  f.odometer.set(12000);
  assert.equal(f.animations.length, count);
  assert.equal(f.visual(), '$12.000,00');
});

test('browsers without Web Animations receive a static correct amount', t => {
  const f = fixture(t, { animateSupported: false });
  f.odometer.set(18000);
  f.odometer.set(34560);
  assert.equal(f.animations.length, 0);
  assert.equal(f.visual(), '$34.560,00');
});
