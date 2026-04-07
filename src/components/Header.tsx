'use client';

import React, { useEffect, useState } from 'react';


const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'nav-glass py-3' : 'py-5'
      }`}
      style={{ background: scrolled ? undefined : 'transparent' }}
    >
      <div className="max-w-screen-2xl mx-auto px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <span
            className="font-playfair text-xl font-semibold tracking-tight"
            style={{ color: 'var(--color-navy)' }}
          >
            Apex Legal
          </span>
          <span
            className="hidden sm:inline-block text-2xs font-inter font-medium tracking-editorial uppercase"
            style={{
              color: 'var(--color-navy-muted)',
              borderLeft: '1px solid var(--color-sage)',
              paddingLeft: '0.75rem',
            }}
          >
            Business Law
          </span>
        </div>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { label: 'Services', href: '#case-studies' },
            { label: 'Document Review', href: '#upload' },
            { label: 'Resources', href: '#checklist' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="font-inter text-sm font-medium tracking-wide transition-colors duration-200"
              style={{ color: 'var(--color-navy-light)' }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = 'var(--color-emerald)')
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = 'var(--color-navy-light)')
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#upload"
          className="btn-primary text-xs hidden sm:inline-flex"
        >
          Book Consultation
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </header>
  );
};

export default Header;