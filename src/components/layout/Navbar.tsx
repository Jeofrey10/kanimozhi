import { IDENTITY, NAV_ITEMS } from '../../data/portfolio';
import { useActiveSection } from '../../hooks/useActiveSection';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const active = useActiveSection(SECTION_IDS);

  return (
    <header className="site-header">
      <nav aria-label="Primary" className="wrap">
        <a href="#home" className="brand">
          {IDENTITY.name}
        </a>
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.id} className={item.wideOnly ? 'max-md:hidden' : ''}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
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
