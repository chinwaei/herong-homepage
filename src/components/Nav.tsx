import { useEffect, useState } from 'react';
import { scrollToId } from '@/lib/hooks';

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'horizon', label: 'Horizon' },
  { id: 'explorer', label: 'Explorer' },
  { id: 'root', label: 'Root' },
  { id: 'odyssey', label: 'Odyssey' },
];

export function Nav() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-paper/90 backdrop-blur-sm border-b border-line">
      <nav className="mx-auto max-w-6xl px-6 md:px-10 h-14 flex items-center justify-between">
        <button
          onClick={() => scrollToId('home')}
          className="font-mono text-xs tracking-[0.2em] text-ink"
        >
          陈和荣 · Herong
        </button>
        <ul className="flex items-center gap-4 md:gap-7">
          {NAV.map(({ id, label }) => (
            <li key={id}>
              <button
                onClick={() => scrollToId(id)}
                className={`font-mono text-[11px] tracking-widest transition-colors duration-300 ${
                  active === id ? 'text-indigo2' : 'text-mut hover:text-ink'
                }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
