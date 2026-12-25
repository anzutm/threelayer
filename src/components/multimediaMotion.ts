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

const seen = new WeakSet<HTMLElement>();
media.add(motion, () => {
  const targets = document.querySelectorAll<HTMLElement>('.chapter header h2, .gallery-link, .timeline .period');
  let firstRowStart = 0;
  function finish(target: HTMLElement) {
    target.removeAttribute('data-sweep');
    target.removeAttribute('data-enter');
    target.removeAttribute('data-roll');
    target.style.removeProperty('--enter-delay');
  }

  for (const target of targets) {
    if (seen.has(target)) continue;
    const item = target.closest<HTMLElement>('.work-card') ?? target;
    ScrollTrigger.create({
      trigger: item,
      start: 'top bottom',
      once: true,
      onEnter() {
        seen.add(target);
        // Skip jumps, restored positions and direct navigation to the section.
        if (item.getBoundingClientRect().top < innerHeight * .5 ||
            target.matches(':target, :focus, :target header h2, :target .period')) return;
        if (target.matches('h2')) {
          target.setAttribute('data-sweep', '');
          if (target.id === 'works-title') firstRowStart = performance.now() + 440;
        } else if (target.matches('.period')) {
          const digits = target.querySelectorAll('[data-digit]');
          if (!digits.length || matchMedia('(forced-colors: active)').matches) return;
          target.setAttribute('data-roll', '');
          digits[digits.length - 1].addEventListener('animationend', () => finish(target), { once: true });
        } else {
          // Leave room for the section introduction during a quick swipe.
          const lead = Math.max(0, firstRowStart - performance.now());
          target.style.setProperty('--enter-delay', `${lead + columnOf(item) * 80}ms`);
          target.setAttribute('data-enter', '');
          const done = () => {
            finish(target);
            target.removeEventListener('focus', done);
            target.removeEventListener('animationend', done);
            target.removeEventListener('animationcancel', done);
          };
          target.addEventListener('focus', done);
          target.addEventListener('animationend', done);
          target.addEventListener('animationcancel', done);
        }
      },
    });
  }
  return () => targets.forEach(finish);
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
