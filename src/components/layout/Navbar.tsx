import { IDENTITY, NAV_ITEMS } from '../../data/portfolio';
import { useActiveSection } from '../../hooks/useActiveSection';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const active = useActiveSection(SECTION_IDS);

  return (
    <header className="sticky top-0 z-40 h-(--header-h) bg-mist">
      <nav
        aria-label="Primary"
        className="wrap flex h-full items-center justify-between gap-4"
      >
        <a
          href="#home"
          className="whitespace-nowrap py-2 font-display text-xl sm:text-2xl"
        >
          {IDENTITY.firstName}
          <span className="max-[22.4rem]:sr-only"> M</span>
        </a>
        <ul className="flex items-center gap-4 min-[22.5rem]:gap-5 sm:gap-8">
          {NAV_ITEMS.map((item) => (
            <li
              key={item.id}
              className={item.wideOnly ? 'hidden md:block' : ''}
            >
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className="block py-3 text-base underline decoration-transparent decoration-1 underline-offset-8 transition-colors hover:decoration-current aria-[current]:decoration-current"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
