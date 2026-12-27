import Lenis from 'lenis';
import { useEffect } from 'react';
import { gsap, MOTION_OK, ScrollTrigger } from '../lib/motion';

/** Eases wheel scrolling and keeps it in step with GSAP. Touch stays native. */
export function useSmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches) return;

    const lenis = new Lenis({
      lerp: 0.12,
      anchors: true,
      prevent: () => document.querySelector('dialog[open]') !== null,
    });
    const tick = (time: number) => lenis.raf(time * 1000);

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    void document.fonts.ready.then(() => ScrollTrigger.refresh());

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
}
