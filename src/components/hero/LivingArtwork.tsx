import { useEffect } from 'react';
import type { CSSProperties } from 'react';
import figure from '../../assets/hero-figure.webp';
import sky from '../../assets/hero-sky.webp';
import { prefersReducedMotion, useScrollProgress } from '../../hooks/useMotion';

const BIRDS = [
  { x: 0, y: 0, size: 1 },
  { x: -34, y: 15, size: 0.8 },
  { x: -52, y: -9, size: 0.7 },
  { x: -84, y: 9, size: 0.85 },
  { x: -112, y: -4, size: 0.6 },
];

/** The illustration in depth: sky, a passing flock, then Kanimozhi in front. */
export function LivingArtwork() {
  const ref = useScrollProgress<HTMLDivElement>();

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let target = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      at.x += (target.x - at.x) * 0.07;
      at.y += (target.y - at.y) * 0.07;
      el.style.setProperty('--mx', at.x.toFixed(4));
      el.style.setProperty('--my', at.y.toFixed(4));
      const settled =
        Math.abs(target.x - at.x) + Math.abs(target.y - at.y) < 0.002;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || window.scrollY > window.innerHeight)
        return;
      target = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
      frame ||= requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
    };
  }, [ref]);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Illustrated portrait of Kanimozhi holding a laptop, with palm trees against a pink and orange sunset"
      className="hero-art relative w-full overflow-hidden max-md:min-h-72 max-md:flex-1 md:aspect-[4/5] lg:aspect-[3/4] lg:h-[max(34rem,calc(100svh-var(--header-h)))] lg:w-auto lg:max-w-[48vw]"
    >
      <div className="art-sky absolute inset-0">
        <img
          src={sky}
          alt=""
          width={768}
          height={1024}
          fetchPriority="high"
          className="size-full object-cover object-[50%_20%]"
        />
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 300 400"
        preserveAspectRatio="xMidYMin slice"
        className="absolute inset-0 size-full"
      >
        <g className="flock">
          {BIRDS.map((bird, i) => (
            <g
              key={i}
              transform={`translate(${bird.x} ${bird.y}) scale(${bird.size})`}
            >
              <path
                className="bird"
                style={{ '--i': i } as CSSProperties}
                d="M-9 -4C-6 -5 -2 -3 0 0C2 -3 6 -5 9 -4C6 -3.4 2 -1 0 2C-2 -1 -6 -3.4 -9 -4Z"
              />
            </g>
          ))}
        </g>
      </svg>
      <div className="art-figure absolute inset-0">
        <img
          src={figure}
          alt=""
          width={768}
          height={1024}
          fetchPriority="high"
          className="size-full object-cover object-[50%_20%]"
        />
      </div>
    </div>
  );
}
