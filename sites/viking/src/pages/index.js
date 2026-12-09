import './tw.css';
import './index.css';
import './index_new.css';
import '../images/favicon.svg';

import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitText from 'gsap/SplitText';
import ScrollSmoother from 'gsap/ScrollSmoother';
import Observer from 'gsap/Observer';

gsap.registerPlugin(Observer, ScrollTrigger, SplitText, ScrollSmoother);

export { gsap, ScrollTrigger, SplitText };
export let smoother = null;
export const getSmoother = () => smoother;

const quizForm = document.forms.quiz;
if (quizForm) {
  const updateFields = () => {
    const tankType = quizForm.elements.rezervuartype.value;
    for (const fieldset of quizForm.querySelectorAll('fieldset[id^="sizes-"], fieldset[id^="staff-"]')) {
      const prefix = fieldset.id.startsWith('sizes-') ? 'sizes-' : 'staff-';
      fieldset.classList.toggle('hidden', fieldset.id !== prefix + tankType);
    }
  };

  for (const radio of quizForm.querySelectorAll('.formquiz__inputcheckbox')) {
    radio.addEventListener('change', updateFields);
  }
  updateFields();
}

const animationMedia = gsap.matchMedia();
const desktopMotion = '(min-width: 1026px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

animationMedia.add(desktopMotion, () => {
  smoother = ScrollSmoother.create({ smooth: 2, effects: true, normalizeScroll: true });

  const catalog = document.querySelector('.home-catalog');
  const viewport = catalog.querySelector('.home-catalog__viewport');
  const track = catalog.querySelector('.home-catalog__track');
  const trackDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
  const pinnedClass = 'home-catalog__viewport_scroll_pinned';
  if (trackDistance() > 0) {
    viewport.classList.add(pinnedClass);
    gsap.fromTo(viewport, { scrollLeft: 0 }, {
      scrollLeft: trackDistance,
      ease: 'none',
      scrollTrigger: {
        trigger: catalog,
        start: 'top top',
        end: () => `+=${trackDistance()}`,
        scrub: true,
        pin: true,
        invalidateOnRefresh: true,
      },
    });
  }

  const animatedTitle = document.querySelector('#animated-text');
  const titleClass = 'home-catalog__title_overlay_active';
  animatedTitle.classList.add(titleClass);
  const split = SplitText.create(animatedTitle, {
    type: 'lines',
    autoSplit: true,
    onSplit({ lines }) {
      return gsap.from(lines, {
        clipPath: 'inset(0 100% 0 0)',
        stagger: .08,
        ease: 'none',
        scrollTrigger: {
          trigger: animatedTitle,
          start: 'top 80%',
          end: 'bottom 35%',
          scrub: true,
        },
      });
    },
  });

  const comparison = document.querySelector('.home-comparison');
  const comparisonClass = 'home-comparison_animated';
  comparison.classList.add(comparisonClass);
  const afterImage = comparison.querySelector('.afterImage');
  const comparisonTimeline = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: comparison,
      start: 'top top',
      end: () => `+=${comparison.offsetWidth}`,
      scrub: true,
      pin: true,
    },
  });
  comparisonTimeline
    .to(comparison.querySelector('.home-comparison__words'), { yPercent: -50, duration: .1 }, .05)
    .fromTo(afterImage, { xPercent: 100, x: 0 }, { xPercent: 0 }, 0)
    .fromTo(afterImage.querySelector('img'), { xPercent: -100, x: 0 }, { xPercent: 0 }, 0)
    .to(comparison.querySelector('.button-1'), { opacity: 1, duration: .01 }, .1)
    .to(comparison.querySelector('.button-2'), { opacity: 1, duration: .01 }, .3)
    .to(comparison.querySelector('.button-3'), { opacity: 1, duration: .01 }, .4);

  const footer = document.querySelector('.viking-layout__footer .footer');
  gsap.fromTo(footer, { yPercent: -100 }, {
    yPercent: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '.home-page__main',
      start: 'bottom bottom',
      end: () => `+=${footer.offsetHeight}`,
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

  return () => {
    split.revert();
    animatedTitle.classList.remove(titleClass);
    comparison.classList.remove(comparisonClass);
    viewport.classList.remove(pinnedClass);
    smoother?.kill();
    smoother = null;
  };
});
