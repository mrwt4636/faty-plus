import React, { useState } from 'react';
import Logo from './Logo.jsx';
import { navLinks } from '../data.js';
import { goTo } from '../utils/scroll.js';

export default function Navbar({ active, onNavigate }) {
  const [open, setOpen] = useState(false); // mobile menu

  const handle = (id) => (e) => {
    goTo(id)(e);
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fp-nav">
      <Logo />
      <nav className={open ? 'is-open' : ''} aria-label="القائمة الرئيسية">
        {navLinks.map((link) => (
          <a key={link.id} href={`#${link.id}`} className={active === link.id ? 'is-on' : ''} onClick={handle(link.id)}>
            {link.label}
          </a>
        ))}
      </nav>
      <a className="fp-cta" href="#app" onClick={goTo('app')}>
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"
            fill="none"
            stroke="#0f2a47"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        حمل التطبيق
      </a>
      <button type="button" className="fp-burger" aria-label="القائمة" aria-expanded={open} onClick={() => setOpen(!open)}>
        <i />
        <i />
        <i />
      </button>
    </header>
  );
}
