import { useEffect, useState } from 'react';

/** Returns the id of the section crossing the middle of the viewport, if any. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(' ');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setActive((current) =>
            isIntersecting
              ? target.id
              : current === target.id
                ? null
                : current,
          );
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );

    for (const id of key.split(' ')) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [key]);

  return active;
}
