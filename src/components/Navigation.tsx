import React, { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

const items = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'games', label: 'Games' },
  { id: 'contact', label: 'Contact' },
];

const Navigation: React.FC = () => {
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.4;
      let current = '';
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.offsetTop <= y) current = it.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: string) => void } | null }).__lenis;
    if (lenis) lenis.scrollTo(`#${id}`);
    else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="top-bar">
      <a href="#hero" className="top-bar-name">Yash Dhanawde</a>
      <div className="flex items-center gap-3">
        <nav className="hidden md:block">
          <ul className="top-bar-pill">
            {items.map((it) => (
              <li key={it.id}>
                <button aria-current={active === it.id} onClick={() => go(it.id)}>{it.label}</button>
              </li>
            ))}
          </ul>
        </nav>
        <a className="button" href="/Yash_Dhanawde.pdf" download="Yash_Dhanawde_Resume.pdf">
          <Download size={16} /> Resume
        </a>
      </div>
    </header>
  );
};

export default Navigation;
