'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { siteConfig, styleOptions } from '@/app/data/site';
import { useSiteStyle } from './use-style';

const links = [
  { href: '/#work', label: 'Work' },
  { href: '/#process', label: 'Process' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];

export function SiteHeader() {
  const { style, setStyle } = useSiteStyle();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.body.classList.add('menu-open');
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className="site-header">
      <Link href="/" className="wordmark" onClick={() => setOpen(false)}>
        Allwin Alex<span aria-hidden="true">©</span>
      </Link>

      <nav className="header-nav" aria-label="Main">
        {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
      </nav>

      <div className="header-tools">
        <div className="style-switch" role="radiogroup" aria-label="Site style">
          {styleOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={style === option.id}
              title={`${option.label}: ${option.hint}`}
              onClick={() => setStyle(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <a className="header-cta" href={siteConfig.resume} target="_blank" rel="noopener">Résumé</a>
        <button
          ref={buttonRef}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile" hidden={!open}>
        {links.map((link, index) => (
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
            <span aria-hidden="true">0{index + 1}</span>{link.label}
          </Link>
        ))}
        <a href={siteConfig.resume} target="_blank" rel="noopener"><span aria-hidden="true">05</span>Résumé (PDF)</a>
      </nav>
    </header>
  );
}
