import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { prefersReducedMotion } from '../../hooks/useMotion';

const REST = 300;
const HEAVIEST = 680;

/**
 * The name as a living line of type: letters thicken under the pointer, and a
 * slow swell of weight passes through them when nobody is touching it.
 */
export function LivingName({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const letters = Array.from(el.children) as HTMLElement[];
    const weights = letters.map(() => 100);
    let centres: number[] = [];
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    const measure = () => {
      centres = letters.map((l) => l.offsetLeft + l.offsetWidth / 2);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const box = el.getBoundingClientRect();
      const near =
        e.clientY > box.top - box.height && e.clientY < box.bottom + box.height;
      pointer = near
        ? {
            x: e.clientX - box.left,
            y: (e.clientY - (box.top + box.height / 2)) / box.height,
          }
        : null;
    };

    const tick = (time: number) => {
      const reach = el.offsetWidth * 0.2;
      letters.forEach((letter, i) => {
        let pull: number;
        if (pointer) {
          const dx = (centres[i] - pointer.x) / reach;
          pull = Math.exp(-dx * dx - pointer.y * pointer.y);
        } else {
          // The swell crosses the word in about 3s, then rests before returning.
          const crest = ((time / 7000) % 1) * letters.length * 2.4 - 2;
          pull = 0.42 * Math.exp(-((i - crest) ** 2) / 2.2);
        }
        const target = REST + (HEAVIEST - REST) * pull;
        weights[i] += (target - weights[i]) * 0.09;
        letter.style.fontWeight = weights[i].toFixed(0);
      });
      frame = requestAnimationFrame(tick);
    };

    // Only animate while the name is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        measure();
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(el);
    void document.fonts.ready.then(measure);
    window.addEventListener('resize', measure);
    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true" className="relative inline-block">
        {Array.from(text).map((letter, i) => (
          <span
            key={i}
            className="name-letter"
            style={{ '--i': i } as CSSProperties}
          >
            {letter}
          </span>
        ))}
      </span>
    </>
  );
}
