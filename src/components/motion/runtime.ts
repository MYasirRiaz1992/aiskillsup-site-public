/**
 * Motion runtime. Initialised once from BaseLayout through
 * MotionRuntime.astro. Handles the declarative data attributes the
 * wrapper components emit, plus the legacy data-reveal, data-tilt and
 * data-counter attributes already used across home and hubs, so no
 * page pays for per-instance scripts.
 */
import { motionLevel, motionPrefs } from './prefs';

function initReveal(canAnimate: boolean): void {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!items.length) return;
  if (!canAnimate || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-revealed'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  items.forEach((item) => observer.observe(item));
}

function formatCount(element: HTMLElement, value: number): string {
  const decimals = Number(element.dataset.countupDecimals ?? '0');
  const prefix = element.dataset.countupPrefix ?? '';
  const suffix = element.dataset.countupSuffix ?? '';
  const body = value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${prefix}${body}${suffix}`;
}

function initCountUp(canAnimate: boolean): void {
  const items = document.querySelectorAll<HTMLElement>(
    '[data-countup], [data-counter]',
  );
  const run = (element: HTMLElement): void => {
    const target = Number(
      element.dataset.countup ?? element.dataset.counter ?? '0',
    );
    if (!Number.isFinite(target)) return;
    if (!canAnimate || target === 0) {
      element.textContent = formatCount(element, target);
      return;
    }
    const duration = Number(element.dataset.countupDuration ?? '1200');
    const start = performance.now();
    const tick = (now: number): void => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = formatCount(element, target * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!('IntersectionObserver' in window)) {
    items.forEach(run);
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          run(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.4 },
  );
  items.forEach((item) => observer.observe(item));
}

function initPointer(canPointer: boolean): void {
  if (!canPointer) return;
  // Pointer effects run at most once per animation frame per
  // element, from a rect cached on entry (and on resize) instead of
  // a fresh getBoundingClientRect() on every pointermove, so moving
  // the pointer cannot force a reflow each event. Touch pointers
  // never tilt or pull: these effects are fine-pointer only.
  const bindPointer = (
    element: HTMLElement,
    apply: (x: number, y: number) => void,
    clear: () => void,
  ): void => {
    let rect: DOMRect | null = null;
    let queued = false;
    let latest: PointerEvent | null = null;
    const flush = (): void => {
      queued = false;
      const event = latest;
      latest = null;
      if (!event || !rect) return;
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      apply(x, y);
    };
    element.addEventListener('pointerenter', () => {
      rect = element.getBoundingClientRect();
    });
    element.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      if (!rect) rect = element.getBoundingClientRect();
      latest = event;
      if (!queued) {
        queued = true;
        requestAnimationFrame(flush);
      }
    });
    element.addEventListener('pointerleave', () => {
      rect = null;
      latest = null;
      clear();
    });
    window.addEventListener(
      'resize',
      () => {
        rect = null;
      },
      { passive: true },
    );
  };
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    const strength = Number(card.dataset.tiltStrength ?? '6');
    bindPointer(
      card,
      (x, y) => {
        card.style.transform =
          `perspective(760px) rotateX(${(-y * strength).toFixed(2)}deg) ` +
          `rotateY(${(x * (strength + 1)).toFixed(2)}deg) translateY(-5px)`;
      },
      () => {
        card.style.transform = '';
      },
    );
  });
  document
    .querySelectorAll<HTMLElement>('[data-magnetic]')
    .forEach((element) => {
      const strength = Number(element.dataset.magneticStrength ?? '6');
      bindPointer(
        element,
        (x, y) => {
          element.style.translate =
            `${(x * strength).toFixed(1)}px ${(y * strength * 0.66).toFixed(1)}px`;
        },
        () => {
          element.style.translate = '';
        },
      );
    });
}

export function initMotion(): void {
  const prefs = motionPrefs();
  const rich = motionLevel() === 'rich';
  if (!prefs.canAnimate) {
    document.documentElement.classList.add('motion-static');
  }
  initReveal(prefs.canAnimate);
  initCountUp(prefs.canAnimate);
  // Pointer effects are rich-page only. Item pages stay calm.
  initPointer(prefs.canPointer && rich);
}
