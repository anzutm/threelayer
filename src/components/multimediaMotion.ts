import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const media = gsap.matchMedia();
const photo = document.querySelector<HTMLElement>('#about .photo')!;
const navbar = document.querySelector<HTMLElement>('#navbar')!;
const motion = '(prefers-reduced-motion: no-preference)';

media.add(`${motion} and (pointer: fine)`, () => {
  const menu = document.querySelector<HTMLDialogElement>('#directory')!;
  const lenis = new Lenis({
    autoRaf: true,
    stopInertiaOnNavigate: true,
    prevent: node => node === menu,
  });
  lenis.on('scroll', () => ScrollTrigger.update());

  // Cancel a pending wheel glide before the browser takes over.
  const reset = () => lenis.reset();
  const observer = new MutationObserver(reset);
  observer.observe(menu, { attributes: true, attributeFilter: ['open'] });
  window.addEventListener('keydown', reset);
  return () => {
    observer.disconnect();
    window.removeEventListener('keydown', reset);
    lenis.destroy();
  };
});

// IntersectionObserver also clips against the horizontal poster strip.
function visibleEnough(entry: IntersectionObserverEntry) {
  const { target, intersectionRatio, boundingClientRect } = entry;
  if (target.matches('.process')) return intersectionRatio >= .35;
  if (!target.matches('.frame-reveal')) return intersectionRatio >= .5;
  // A poster peeking in from the side must wait until it is swiped into view.
  if (entry.intersectionRect.width < boundingClientRect.width * .5) return false;
  // Base the threshold on the image, capped for tall covers in short windows.
  return entry.intersectionRect.height >= Math.min(boundingClientRect.height, innerHeight) * .15;
}

const textBlocks = [
  '.chapter header h2', '.chapter header p', '#about .profile > p', '#about dl > div',
  '#about .profile > a', '.video-heading', '.work-card :is(.work-meta, h4, .description, .role)',
  '.series .heading > *', '.series .caption', '.category-link', '.archive-link',
  '.timeline .position', '.timeline .notes > p', '.timeline details', '.tool-groups h3', '.tool-groups li',
  '#contact-title', '#contact .channels > *', 'footer.multimedia a',
].join(', ');

const seen = new WeakSet<HTMLElement>();
media.add(motion, () => {
  if (!('IntersectionObserver' in window)) return;
  const targets = document.querySelectorAll<HTMLElement>(
    '.gallery-link, .timeline .period, #about .process, ' + textBlocks
  );
  const pending = new Map<Element, HTMLElement>();
  const listeners = new AbortController();
  const { signal } = listeners;
  // Give the first video row a beat after the heading.
  let videosReadyAt = 0;
  let navigating = false;
  let timer = 0;

  function finish(target: HTMLElement) {
    for (const attr of ['data-enter', 'data-roll', 'data-play', 'data-slide']) {
      target.removeAttribute(attr);
    }
    target.style.removeProperty('--enter-delay');
  }

  function reveal(target: HTMLElement, delay: number) {
    if (target.matches(textBlocks)) {
      target.setAttribute('data-slide', '');
    } else if (target.matches('.process')) {
      target.setAttribute('data-play', '');
    } else if (target.matches('.period')) {
      const digits = target.querySelectorAll('[data-digit]');
      if (!digits.length || matchMedia('(forced-colors: active)').matches) return;
      target.setAttribute('data-roll', '');
      digits[digits.length - 1].addEventListener('animationend', () => finish(target), { once: true, signal });
    } else {
      target.style.setProperty('--enter-delay', `${delay}ms`);
      target.setAttribute('data-enter', '');
      // Caption animations bubble through the link independently of the cover.
      const frame = target.querySelector('.frame-reveal')!;
      const done = () => finish(target);
      frame.addEventListener('animationend', done, { once: true, signal });
      frame.addEventListener('animationcancel', done, { once: true, signal });
    }
  }

  function consume(box: Element, target: HTMLElement) {
    observer.unobserve(box);
    pending.delete(box);
    seen.add(target);
  }

  // A 16px entrance can move the observed text back outside the viewport.
  // Reset farther down so the animation cannot cancel and retrigger itself.
  const resetText = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting && entry.boundingClientRect.top >= innerHeight) {
        entry.target.removeAttribute('data-slide');
      }
    }
  }, { rootMargin: '0px 0px 32px' });

  const observer = new IntersectionObserver(entries => {
    if (navigating || signal.aborted) return;
    // IntersectionObserver reports in observation order (the gallery's DOM order).
    // Each new row or later swipe starts at zero, even if previous cards were skipped.
    const rows = new Map<number, number>();
    const now = performance.now();
    for (const entry of entries) {
      const target = pending.get(entry.target);
      if (!target) continue;
      if (target.matches(textBlocks)) {
        if (!entry.isIntersecting || target.hasAttribute('data-slide')) continue;
      } else {
        if (!entry.isIntersecting || !visibleEnough(entry)) continue;
        consume(entry.target, target);
      }
      if (target.closest('.gallery-link:focus, .tool-groups ul:focus') || target.matches(':focus-within, :target, :target .period, :target .process')) continue;
      if (target.id === 'works-title') videosReadyAt = now + 360;

      let delay = 0;
      if (target.matches('.gallery-link')) {
        const row = Math.round(entry.boundingClientRect.top);
        const column = rows.get(row) ?? 0;
        rows.set(row, column + 1);
        delay = [0, 80, 140, 200][column] ?? 0;
        if (target.closest('.work-card')) delay += Math.max(0, videosReadyAt - now);
      }
      reveal(target, delay);
    }
  }, { threshold: [0, .05, .1, .15, .2, .35, .5] });

  for (const target of targets) {
    if (seen.has(target)) continue;
    const box = target.querySelector('.frame-reveal') ?? target;
    pending.set(box, target);
    observer.observe(box);
    if (target.matches(textBlocks)) resetText.observe(target);
    if (target.matches('.gallery-link')) {
      target.addEventListener('focus', () => {
        consume(box, target);
        finish(target);
      }, { signal });
    }
  }

  document.addEventListener('focusin', event => {
    if (!(event.target instanceof HTMLElement)) return;
    const scope = event.target.closest('.gallery-link, .tool-groups ul') ?? event.target;
    scope.querySelectorAll('[data-slide]').forEach(el => el.removeAttribute('data-slide'));
    scope.closest('[data-slide]')?.removeAttribute('data-slide');
  }, { signal });

  // Pause entrances during native anchor scrolling. Reobserve
  // from the actual landing point, including when the user interrupts the jump.
  function resume() {
    if (!navigating) return;
    navigating = false;
    clearTimeout(timer);
    for (const box of pending.keys()) observer.observe(box);
  }
  function scheduleResume() {
    if (!navigating) return;
    clearTimeout(timer);
    timer = window.setTimeout(resume, 160);
  }
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || !document.getElementById(link.hash.slice(1))) return;
    navigating = true;
    observer.disconnect();
    scheduleResume();
  }, { signal });
  document.addEventListener('scroll', scheduleResume, { passive: true, signal });
  document.addEventListener('scrollend', resume, { signal });

  return () => {
    listeners.abort();
    clearTimeout(timer);
    observer.disconnect();
    resetText.disconnect();
    targets.forEach(finish);
  };
});

media.add(motion, () => {
  gsap.from(photo.querySelector('img')!, {
    scale: 1.16,
    ease: 'none',
    scrollTrigger: {
      trigger: photo,
      start: 'top bottom',
      end: 'center center',
      scrub: true,
    },
  });
});

media.add(`${motion} and (min-width: 52rem) and (min-height: 36rem)`, () => {
  // CSS holds the panorama in place. Measure the moving bio, not the sticky image.
  gsap.to(photo, {
    opacity: 0.35,
    ease: 'none',
    scrollTrigger: {
      trigger: '#about .profile',
      start: () => `top ${navbar.clientHeight + photo.clientHeight}px`,
      end: 'top top',
      scrub: true,
    },
  });
});

// Opening a job changes the height of the timeline and the positions below it.
document.querySelectorAll('#pengalaman details').forEach(details =>
  details.addEventListener('toggle', () => ScrollTrigger.refresh())
);

// One background layer, with each transition anchored to its own sections.
media.add(motion, () => {
  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: '[data-series="design"]',
      start: 'top bottom',
      endTrigger: '[data-series="photo"]',
      end: 'top top',
      scrub: true,
    },
  })
    .to('.ember-light', { '--gallery-glow': 0.85, duration: 0.5 })
    .to('.ember-light', { '--gallery-glow': 0, duration: 0.5 });

  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: '#pengalaman',
      start: 'top bottom',
      endTrigger: '#karya',
      end: () => `top ${navbar.clientHeight}px`,
      scrub: true,
    },
  })
    .to('.ember-light', { '--experience-glow': 1, duration: 0.35 })
    .to('.ember-light', { '--experience-glow': 0, duration: 0.5 }, 0.5);

  gsap.from('#contact .closing-wave', {
    opacity: 0.25,
    yPercent: 12,
    ease: 'none',
    scrollTrigger: {
      trigger: '#contact .closing-wave',
      start: 'top bottom',
      end: 'bottom bottom',
      scrub: true,
    },
  });
});
