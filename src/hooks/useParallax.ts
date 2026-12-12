import { useEffect, useState } from 'react';

export function useParallax(intensity = 0.12) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    let frameId = 0;

    const handleScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const y = window.scrollY;
        // Clamp parallax to hero region for smooth, bounded motion
        const clamped = Math.min(y, 900);
        setOffset(clamped * intensity);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [intensity]);

  return offset;
}
