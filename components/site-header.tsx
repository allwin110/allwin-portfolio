'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { siteConfig, styleOptions } from '@/app/data/site';
import { useSiteStyle } from './use-style';

const links = [
  { href: '/#work', label: 'Work' },
  { href: '/#process', label: 'Process' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];

type Blob = { x: number; w: number; on: boolean };

export function SiteHeader() {
  const { style, setStyle } = useSiteStyle();
  const [open, setOpen] = useState(false);
  const [blob, setBlob] = useState<Blob>({ x: 0, w: 0, on: false });
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const modeIndex = Math.max(0, styleOptions.findIndex((option) => option.id === style));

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

  // A drop of glass that flows under whichever link is pointed at or focused.
  const moveBlob = (link: HTMLElement) => {
    const nav = navRef.current;
    if (!nav) return;
    const navBox = nav.getBoundingClientRect();
    const box = link.getBoundingClientRect();
    setBlob({ x: box.left - navBox.left, w: box.width, on: true });
  };
  const hideBlob = () => setBlob((current) => ({ ...current, on: false }));

  return (
    <header className="site-header">
      <div className="header-bar glass">
        <Link href="/" className="wordmark" onClick={() => setOpen(false)}>
          <span className="orb" aria-hidden="true" />
          Allwin Alex
        </Link>

        <nav ref={navRef} className="header-nav" aria-label="Main" onPointerLeave={hideBlob}>
          <span
            className="nav-blob"
            aria-hidden="true"
            data-on={blob.on || undefined}
            style={{ '--x': `${blob.x}px`, '--sx': blob.w / 100 } as CSSProperties}
          />
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onPointerEnter={(event) => moveBlob(event.currentTarget)}
              onFocus={(event) => moveBlob(event.currentTarget)}
              onBlur={hideBlob}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-tools">
          <div className="mode-switch" role="radiogroup" aria-label="Mode" style={{ '--i': modeIndex } as CSSProperties}>
            {styleOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={style === option.id}
                title={`${option.label}: ${option.hint}`}
                onClick={(event) => setStyle(option.id, { x: event.clientX, y: event.clientY })}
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
      </div>

      <nav id="mobile-menu" className="mobile-menu glass" aria-label="Mobile" data-open={open || undefined} inert={!open}>
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
        ))}
        <a href={siteConfig.resume} target="_blank" rel="noopener">Résumé (PDF)</a>
      </nav>
    </header>
  );
}
