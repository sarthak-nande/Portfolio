import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let abortController: AbortController | null = null;
let sectionObserver: IntersectionObserver | null = null;
let createdTriggers: ScrollTrigger[] = [];
let gridRafId: number | null = null;

function splitElementForReveal(el: HTMLElement): HTMLElement[] {
  if (!el.dataset.originalText) {
    el.dataset.originalText = el.textContent ?? '';
  }

  const rawText = el.dataset.originalText.trim();
  if (!rawText) return [];

  const words = rawText.split(/\s+/);
  el.textContent = '';

  const wordNodes: HTMLElement[] = [];

  words.forEach((word, index) => {
    const mask = document.createElement('span');
    mask.className = 'reveal-mask';

    const inner = document.createElement('span');
    inner.className = 'reveal-word';
    inner.textContent = word;

    mask.appendChild(inner);
    el.appendChild(mask);
    wordNodes.push(inner);

    if (index < words.length - 1) {
      el.appendChild(document.createTextNode(' '));
    }
  });

  return wordNodes;
}

function restoreReveals() {
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    if (el.dataset.originalText !== undefined) {
      el.textContent = el.dataset.originalText;
    }
  });
}

function updateScrollProgress() {
  const bar = document.querySelector<HTMLElement>('[data-scroll-progress]');
  if (!bar) return;

  const doc = document.documentElement;
  const scrollable = doc.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  bar.style.transform = `scaleX(${progress.toFixed(4)})`;
}

function setupSectionTracking(signal: AbortSignal) {
  const sections = Array.from(document.querySelectorAll<HTMLElement>('section[data-section-id]'));
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
  const activeLabel = document.querySelector<HTMLElement>('[data-active-section]');

  if (!sections.length) return;

  const setActive = (id: string, label: string) => {
    if (activeLabel) {
      activeLabel.textContent = label;
    }
    navLinks.forEach((link) => {
      const isMatch = link.dataset.navTarget === id;
      link.toggleAttribute('data-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length > 0) {
        const target = visible[0].target as HTMLElement;
        const id = target.dataset.sectionId ?? '';
        const label = target.dataset.sectionLabel ?? '';
        if (id) setActive(id, label);
      }
    },
    {
      rootMargin: '-25% 0px -55% 0px',
      threshold: [0.05, 0.25, 0.5],
    }
  );

  sections.forEach((section) => sectionObserver?.observe(section));

  window.addEventListener('scroll', updateScrollProgress, { passive: true, signal });
  updateScrollProgress();
}

function setupSpotlightCards(signal: AbortSignal, canHover: boolean) {
  if (!canHover) return;

  const cards = document.querySelectorAll<HTMLElement>('[data-spotlight-card]');
  cards.forEach((card) => {
    card.addEventListener(
      'pointermove',
      (e: PointerEvent) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      },
      { passive: true, signal }
    );
  });
}

function setupInteractiveGrid(signal: AbortSignal, canHover: boolean, reducedMotion: boolean) {
  const grid = document.querySelector<HTMLElement>('[data-mono-grid]');
  if (!grid || !canHover || reducedMotion) return;

  let targetX = window.innerWidth * 0.5;
  let targetY = window.innerHeight * 0.35;
  let currentX = targetX;
  let currentY = targetY;
  let active = false;

  const tick = () => {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;

    const normX = (currentX / window.innerWidth - 0.5) * -14;
    const normY = (currentY / window.innerHeight - 0.5) * -14;

    grid.style.setProperty('--grid-shift-x', `${normX.toFixed(2)}px`);
    grid.style.setProperty('--grid-shift-y', `${normY.toFixed(2)}px`);
    grid.style.setProperty('--grid-cursor-x', `${currentX.toFixed(1)}px`);
    grid.style.setProperty('--grid-cursor-y', `${currentY.toFixed(1)}px`);

    if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
      gridRafId = requestAnimationFrame(tick);
    } else {
      active = false;
      gridRafId = null;
    }
  };

  window.addEventListener(
    'pointermove',
    (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        gridRafId = requestAnimationFrame(tick);
      }
    },
    { passive: true, signal }
  );
}

function setupMagneticControls(signal: AbortSignal, canHover: boolean, reducedMotion: boolean) {
  if (!canHover || reducedMotion) return;

  const items = document.querySelectorAll<HTMLElement>('[data-magnetic]');
  items.forEach((item) => {
    const strength = Number(item.dataset.magneticStrength ?? '0.24');
    const maxOffset = Number(item.dataset.magneticMax ?? '7');
    const xTo = gsap.quickTo(item, 'x', { duration: 0.38, ease: 'power3.out' });
    const yTo = gsap.quickTo(item, 'y', { duration: 0.38, ease: 'power3.out' });

    item.addEventListener(
      'pointermove',
      (e: PointerEvent) => {
        const rect = item.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
        xTo(Math.max(-maxOffset, Math.min(maxOffset, dx)));
        yTo(Math.max(-maxOffset, Math.min(maxOffset, dy)));
      },
      { passive: true, signal }
    );

    item.addEventListener(
      'pointerleave',
      () => {
        xTo(0);
        yTo(0);
      },
      { passive: true, signal }
    );
  });
}

function setupTextAndGroupReveals(reducedMotion: boolean) {
  const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');

  if (reducedMotion) {
    revealEls.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  revealEls.forEach((el) => {
    const mode = el.dataset.reveal ?? 'scroll';
    const words = splitElementForReveal(el);
    if (!words.length) return;

    if (mode === 'hero') {
      gsap.fromTo(
        words,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.032,
          ease: 'power3.out',
          clearProps: 'transform,willChange',
        }
      );
    } else {
      const tween = gsap.fromTo(
        words,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.028,
          ease: 'power3.out',
          clearProps: 'transform,willChange',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
      if (tween.scrollTrigger) createdTriggers.push(tween.scrollTrigger);
    }
  });

  document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
    if (!items.length) return;

    const tween = gsap.fromTo(
      items,
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.62,
        stagger: 0.055,
        ease: 'power3.out',
        clearProps: 'transform,willChange',
        scrollTrigger: {
          trigger: group,
          start: 'top 86%',
          once: true,
        },
      }
    );
    if (tween.scrollTrigger) createdTriggers.push(tween.scrollTrigger);
  });
}

function setupAnchorLinks(signal: AbortSignal, reducedMotion: boolean) {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener(
      'click',
      (e: MouseEvent) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;

        const target =
          href === '#top'
            ? document.documentElement
            : document.querySelector<HTMLElement>(href);
        if (!target) return;

        e.preventDefault();

        const mobileNav = document.querySelector<HTMLElement>('[data-mobile-nav]');
        const mobileBtn = document.querySelector<HTMLButtonElement>('[data-mobile-toggle]');
        if (mobileNav && !mobileNav.classList.contains('hidden')) {
          mobileNav.classList.add('hidden');
          mobileBtn?.setAttribute('aria-expanded', 'false');
        }

        if (lenisInstance && !reducedMotion) {
          lenisInstance.scrollTo(href === '#top' ? 0 : target, {
            offset: href === '#top' ? 0 : -64,
          });
        } else {
          target.scrollIntoView({ behavior: 'auto' });
        }

        if (history.replaceState) {
          history.replaceState(null, '', href);
        }
      },
      { signal }
    );
  });
}

export function cleanupPortfolioMotion() {
  if (abortController) {
    abortController.abort();
    abortController = null;
  }

  if (gridRafId !== null) {
    cancelAnimationFrame(gridRafId);
    gridRafId = null;
  }

  if (sectionObserver) {
    sectionObserver.disconnect();
    sectionObserver = null;
  }

  createdTriggers.forEach((trigger) => trigger.kill());
  createdTriggers = [];
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }

  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }

  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    gsap.set(el, { clearProps: 'transform' });
  });

  restoreReveals();
}

export function initPortfolioMotion() {
  cleanupPortfolioMotion();

  abortController = new AbortController();
  const { signal } = abortController;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

  const reducedMotion = motionQuery.matches;
  const canHover = hoverQuery.matches;

  if (!reducedMotion) {
    lenisInstance = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisInstance.on('scroll', () => {
      ScrollTrigger.update();
      updateScrollProgress();
    });

    tickerCallback = (time: number) => {
      lenisInstance?.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);
  }

  setupSectionTracking(signal);
  setupAnchorLinks(signal, reducedMotion);
  setupSpotlightCards(signal, canHover);
  setupInteractiveGrid(signal, canHover, reducedMotion);
  setupMagneticControls(signal, canHover, reducedMotion);
  setupTextAndGroupReveals(reducedMotion);

  motionQuery.addEventListener(
    'change',
    () => {
      initPortfolioMotion();
    },
    { signal }
  );

  ScrollTrigger.refresh();
}
