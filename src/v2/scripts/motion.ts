// Chorégraphie au défilement. Sans JavaScript ou avec « réduire les animations », tout reste visible et immobile.
import { animate, scroll } from 'motion';

const root = document.documentElement;
const all = <T extends Element = HTMLElement>(selector: string, parent: ParentNode = document) =>
  Array.from(parent.querySelectorAll<T>(selector));

const header = () => root.classList.toggle('scrolled', window.scrollY > 24);
addEventListener('scroll', header, { passive: true });
header();

const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Le bandeau de paysages défile à l'horizontale pendant le défilement vertical (grands écrans).
const pan = document.querySelector<HTMLElement>('[data-panorama]');
const track = pan?.querySelector<HTMLElement>('[data-track]');
if (pan && track) {
  const wide = window.matchMedia('(min-width: 900px) and (min-height: 600px)');
  let stop: VoidFunction | undefined;
  const setup = () => {
    stop?.();
    stop = undefined;
    pan.classList.remove('is-pinned');
    pan.style.height = '';
    track.style.transform = '';
    track.tabIndex = 0;
    if (still || !wide.matches) return;
    pan.classList.add('is-pinned');
    track.removeAttribute('tabindex');
    track.scrollLeft = 0;
    const travel = track.scrollWidth - track.clientWidth;
    pan.style.height = `${window.innerHeight + travel}px`;
    stop = scroll((progress: number) => {
      track.style.transform = `translate3d(${-progress * travel}px,0,0)`;
      pan.style.setProperty('--season', String(progress));
    }, { target: pan, offset: ['start start', 'end end'] });
  };
  setup();
  let width = window.innerWidth;
  addEventListener('resize', () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    setup();
  });
  track.addEventListener('scroll', () => {
    if (pan.classList.contains('is-pinned')) return;
    pan.style.setProperty('--season', String(track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth)));
  }, { passive: true });
}

if (!still) {
  const hero = document.querySelector<HTMLElement>('[data-horizon]');
  if (hero) {
    const range = { target: hero, offset: ['start start', 'end start'] as ['start start', 'end start'] };
    const word = hero.querySelector<HTMLElement>('[data-sink]');
    if (word) scroll(animate(word, { transform: ['translateY(0%)', 'translateY(110%)'] }, { ease: 'linear' }), range);
    all('[data-land]', hero).forEach((el) =>
      scroll(animate(el, { transform: ['translateY(0px)', 'translateY(90px)'] }, { ease: 'linear' }), range));
  }

  // Les phrases s'allument mot à mot.
  all('[data-words]').forEach((block) => {
    const words = all('[data-word]', block);
    block.classList.add('is-dimmed');
    scroll((progress: number) => {
      words.forEach((word, i) => word.classList.toggle('is-lit', progress * words.length > i));
    }, { target: block, offset: ['start 0.85', 'end 0.45'] });
  });

  all('[data-drift]').forEach((el) => {
    const amount = Number(el.dataset.drift) || 40;
    scroll(animate(el, { transform: [`translateY(${amount}px)`, `translateY(${-amount}px)`] }, { ease: 'linear' }),
      { target: el.parentElement!, offset: ['start end', 'end start'] });
  });

  all<SVGPathElement>('[data-draw]').forEach((path) => {
    scroll(animate(path, { pathLength: [0, 1] }, { ease: 'linear' }),
      { target: path.closest('svg') as unknown as HTMLElement, offset: ['start 0.85', 'end 0.55'] });
  });
}
