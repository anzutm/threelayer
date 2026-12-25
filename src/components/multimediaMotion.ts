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

// Count real grid neighbours so delays restart after a wrap or breakpoint.
function columnOf(item: HTMLElement) {
  let column = 0;
  let previous = item.previousElementSibling;
  while (previous instanceof HTMLElement && previous.offsetTop === item.offsetTop) {
    column++;
    previous = previous.previousElementSibling;
  }
  return column;
}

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

const seen = new WeakSet<HTMLElement>();
media.add(motion, () => {
  if (!('IntersectionObserver' in window)) return;
  const targets = document.querySelectorAll<HTMLElement>(
    '.chapter header h2, .gallery-link, .timeline .period, #about .process'
  );
  const pending = new Map<Element, HTMLElement>();
  const listeners = new AbortController();
  const { signal } = listeners;
  let firstRowStart = 0;
  let navigating = false;
  let timer = 0;

  function finish(target: HTMLElement) {
    for (const attr of ['data-sweep', 'data-enter', 'data-roll', 'data-play']) {
      target.removeAttribute(attr);
    }
    target.style.removeProperty('--enter-delay');
  }

  function reveal(target: HTMLElement) {
    if (target.matches('h2')) {
      target.setAttribute('data-sweep', '');
      if (target.id === 'works-title') firstRowStart = performance.now() + 440;
    } else if (target.matches('.process')) {
      target.setAttribute('data-play', '');
    } else if (target.matches('.period')) {
      const digits = target.querySelectorAll('[data-digit]');
      if (!digits.length || matchMedia('(forced-colors: active)').matches) return;
      target.setAttribute('data-roll', '');
      digits[digits.length - 1].addEventListener('animationend', () => finish(target), { once: true, signal });
    } else {
      const item = target.closest<HTMLElement>('.work-card') ?? target;
      const lead = Math.max(0, firstRowStart - performance.now());
      const column = item.closest('.strip')?.scrollLeft ? 0 : columnOf(item);
      target.style.setProperty('--enter-delay', `${lead + column * 80}ms`);
      target.setAttribute('data-enter', '');
      const done = () => finish(target);
      target.addEventListener('animationend', done, { once: true, signal });
      target.addEventListener('animationcancel', done, { once: true, signal });
    }
  }

  function consume(box: Element, target: HTMLElement) {
    observer.unobserve(box);
    pending.delete(box);
    seen.add(target);
  }

  const observer = new IntersectionObserver(entries => {
    if (navigating || signal.aborted) return;
    for (const entry of entries) {
      const target = pending.get(entry.target);
      if (!target || !entry.isIntersecting || !visibleEnough(entry)) continue;
      consume(entry.target, target);
      if (!target.matches(':target, :focus, :target header h2, :target .period, :target .process')) {
        reveal(target);
      }
    }
  }, { threshold: [.05, .1, .15, .2, .35, .5] });

  for (const target of targets) {
    if (seen.has(target)) continue;
    const box = target.querySelector('.frame-reveal') ?? target;
    pending.set(box, target);
    observer.observe(box);
    if (target.matches('.gallery-link')) {
      target.addEventListener('focus', () => {
        consume(box, target);
        finish(target);
      }, { signal });
    }
  }

  // Pause only one-shot entrances during native anchor scrolling. Reobserve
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

// Fade the side light into the existing footer artwork as the contact section enters.
media.add(motion, () => {
  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: '#pengalaman',
      start: 'top bottom',
      endTrigger: '#contact',
      end: () => `top ${navbar.clientHeight}px`,
      scrub: true,
    },
  })
    .to('.ember-light', { opacity: 1, duration: 0.35 })
    .to('.ember-light', { opacity: 0, duration: 0.5 }, 0.5);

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
