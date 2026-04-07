import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer
      className="border-t py-10 px-8"
      style={{ borderColor: 'var(--color-sage)', background: 'var(--color-slate)' }}
    >
      <div className="max-w-screen-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo + links */}
        <div className="flex flex-wrap items-center gap-6">
          <span
            className="font-playfair text-base font-semibold"
            style={{ color: 'var(--color-navy)' }}
          >
            Apex Legal
          </span>
          {[
            { label: 'Services', href: '#case-studies' },
            { label: 'Contract Guide', href: '#checklist' },
            { label: 'Document Review', href: '#upload' },
            { label: 'Privacy', href: '#' },
            { label: 'Terms', href: '#' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-inter text-sm font-medium transition-colors duration-200"
              style={{ color: 'var(--color-navy-muted)' }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = 'var(--color-emerald)')
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = 'var(--color-navy-muted)')
              }
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p
          className="font-inter text-xs"
          style={{ color: 'var(--color-navy-muted)' }}
        >
          © 2026 Apex Legal PLLC · Licensed in NY, CA, TX, FL
        </p>
      </div>
    </footer>
  );
};

export default Footer;