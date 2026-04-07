'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import GuaranteeSeal from './GuaranteeSeal';

const HeroSection: React.FC = () => {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = leftRef.current?.querySelectorAll('.hero-reveal');
    elements?.forEach((el, i) => {
      (el as HTMLElement).style.opacity = '0';
      (el as HTMLElement).style.transform = 'translateY(20px)';
      setTimeout(() => {
        (el as HTMLElement).style.transition =
        'opacity 0.9s cubic-bezier(0.23,1,0.32,1), transform 0.9s cubic-bezier(0.23,1,0.32,1)';
        (el as HTMLElement).style.opacity = '1';
        (el as HTMLElement).style.transform = 'translateY(0)';
      }, 200 + i * 120);
    });

    const rightEl = rightRef.current;
    if (rightEl) {
      rightEl.style.opacity = '0';
      rightEl.style.transform = 'translateX(20px)';
      setTimeout(() => {
        rightEl.style.transition =
        'opacity 1.2s cubic-bezier(0.23,1,0.32,1), transform 1.2s cubic-bezier(0.23,1,0.32,1)';
        rightEl.style.opacity = '1';
        rightEl.style.transform = 'translateX(0)';
      }, 400);
    }
  }, []);

  return (
    <section className="flex flex-col lg:flex-row min-h-screen">
      {/* LEFT PANEL */}
      <div
        className="w-full lg:w-1/2 flex flex-col items-center justify-center px-10 py-24 lg:py-0 relative"
        style={{ background: 'var(--color-slate)', minHeight: '100vh' }}>
        
        <div className="noise-overlay" />

        {/* Top label */}
        <div
          ref={leftRef}
          className="w-full max-w-md flex flex-col items-center text-center">
          
          <div className="hero-reveal mb-10">
            <span className="issue-badge">
              <span
                style={{
                  width: '5px',
                  height: '5px',
                  borderRadius: '50%',
                  background: 'var(--color-emerald)',
                  display: 'inline-block'
                }} />
              
              Business Contracts · Edition VIII
            </span>
          </div>

          {/* Seal */}
          <div className="hero-reveal animate-float mb-10">
            <GuaranteeSeal />
          </div>

          {/* Tagline */}
          <div className="hero-reveal">
            <p
              className="font-inter text-sm leading-relaxed"
              style={{
                color: 'var(--color-navy-light)',
                maxWidth: '320px'
              }}>
              
              Complex legal documents shouldn't be obstacles. 
              We transform fine print into clear business advantages.
            </p>
          </div>

          {/* CTA row */}
          <div className="hero-reveal mt-8 flex flex-wrap gap-3 justify-center">
            <a href="#checklist" className="btn-primary">
              Get Legal Guide
            </a>
            <a href="#case-studies" className="btn-outline">
              View Success Stories
            </a>
          </div>

          {/* Credential strip */}
          <div
            className="hero-reveal mt-12 pt-8 w-full flex flex-wrap justify-center gap-6"
            style={{ borderTop: '1px solid var(--color-sage)' }}>
            
            {[
            { stat: '500+', label: 'Contracts Reviewed' },
            { stat: '42', label: 'States Served' },
            { stat: '$3.8B', label: 'Client Deal Value' }].
            map((item) =>
            <div key={item.stat} className="text-center">
                <p
                className="font-playfair font-semibold"
                style={{ fontSize: '1.25rem', color: 'var(--color-obsidian)' }}>
                
                  {item.stat}
                </p>
                <p
                className="font-inter mt-0.5"
                style={{
                  fontSize: '0.6875rem',
                  fontWeight: 500,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--color-navy-muted)'
                }}>
                
                  {item.label}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL — Editorial Photo */}
      <div
        ref={rightRef}
        className="w-full lg:w-1/2 editorial-photo relative"
        style={{ minHeight: '60vh', height: '100vh' }}>
        
        <AppImage
          src="https://images.unsplash.com/photo-1589829085413-56a858d76c3e?w=800&q=80"
          alt="Legal professional reviewing business contracts with focused concentration"
          fill
          className="object-cover"
          priority />
        
        {/* Warm overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
            'linear-gradient(160deg, rgba(248,250,252,0.08) 0%, rgba(15,23,42,0.32) 100%)'
          }} />
        

        {/* Floating caption card */}
        <div
          className="absolute bottom-10 left-8 right-8 lg:left-10 lg:right-auto lg:max-w-xs p-6"
          style={{
            background: 'rgba(248,250,252,0.94)',
            backdropFilter: 'blur(8px)',
            border: '1px solid var(--color-sage)',
            borderRadius: '8px'
          }}>
          
          <p
            className="font-inter text-2xs font-semibold tracking-editorial uppercase mb-2"
            style={{ color: 'var(--color-emerald)' }}>
            
            Our Focus Areas
          </p>
          <p
            className="font-playfair text-sm leading-snug font-medium italic"
            style={{ color: 'var(--color-obsidian)' }}>
            
            "Liability clauses. Termination provisions. 
            Intellectual property rights. These critical sections 
            determine your business protection."
          </p>
          <p
            className="font-inter text-2xs mt-3"
            style={{ color: 'var(--color-navy-muted)' }}>
            
            — Sarah Chen, Senior Partner
          </p>
        </div>

        {/* Issue number */}
        <div
          className="absolute top-8 right-8 text-right"
          style={{ color: 'rgba(248,250,252,0.7)' }}>
          
          <p
            className="font-playfair"
            style={{ fontSize: '0.625rem', letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 500 }}>
            
            Apex Legal Review
          </p>
          <p
            className="font-playfair font-light"
            style={{ fontSize: '2rem', lineHeight: 1 }}>
            
            No. 8
          </p>
        </div>
      </div>
    </section>);

};

export default HeroSection;