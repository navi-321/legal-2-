'use client';

import React, { useEffect, useRef } from 'react';

const CaseStudyTwo: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const revealEls = sectionRef.current?.querySelectorAll('.reveal-el-2');
            revealEls?.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.transition =
                  'opacity 0.8s cubic-bezier(0.23,1,0.32,1), transform 0.8s cubic-bezier(0.23,1,0.32,1)';
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 100);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      const els = sectionRef.current.querySelectorAll('.reveal-el-2');
      els.forEach((el) => {
        (el as HTMLElement).style.opacity = '0';
        (el as HTMLElement).style.transform = 'translateY(28px)';
      });
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="flex flex-col lg:flex-row-reverse"
      style={{ borderTop: '1px solid var(--color-sage)' }}
    >
      {/* RIGHT (visually left on desktop due to flex-row-reverse) — Narrative */}
      <div
        className="w-full lg:w-1/2 px-10 lg:px-16 py-20 lg:py-24 flex flex-col justify-center"
        style={{ background: 'var(--color-slate)' }}
      >
        <div className="max-w-lg ml-auto">
          <div className="reveal-el-2 flex items-center gap-4 mb-8">
            <span className="section-number">02</span>
            <div>
              <p className="case-label">Case Study</p>
              <p
                className="font-inter text-xs font-medium mt-0.5"
                style={{ color: 'var(--color-navy-muted)' }}
              >
                Commercial Lease · Manufacturing Facility
              </p>
            </div>
          </div>

          <h2
            className="reveal-el-2 font-playfair font-semibold leading-tight mb-6"
            style={{
              fontSize: 'clamp(1.6rem, 3vw, 2.25rem)',
              color: 'var(--color-obsidian)',
              fontStyle: 'italic',
            }}
          >
            Hidden Costs That
            <br />
            Nearly Killed the Deal.
          </h2>

          <div className="emerald-rule reveal-el-2 mb-8" />

          <div className="reveal-el-2 space-y-5">
            <p
              className="font-inter leading-relaxed"
              style={{ fontSize: '0.9375rem', color: 'var(--color-navy-light)' }}
            >
              Marcus Thompson had operated his manufacturing business for twelve
              years when the lease renewal notice arrived. The landlord's 
              "standard renewal" included a $2.4 million capital improvement 
              requirement buried in Section 14.2 — a clause added in a 2021 
              lease amendment that required tenant-funded HVAC and electrical 
              upgrades without which the lease would not renew.
            </p>
            <p
              className="font-inter leading-relaxed"
              style={{ fontSize: '0.9375rem', color: 'var(--color-navy-light)' }}
            >
              Apex Legal's review identified three independent grounds for
              challenging the capital improvement requirement: (1) the original 
              lease investment summary did not include the modernization costs,
              creating a material disclosure deficiency; (2) the amendment was 
              issued without proper notice under state commercial lease law; 
              and (3) comparable tenants in the same industrial park had 
              successfully negotiated renovation deferrals through strategic 
              legal pressure.
            </p>
            <div className="pull-quote py-4">
              <p
                className="font-playfair italic leading-snug"
                style={{ fontSize: '1.05rem', color: 'var(--color-obsidian)' }}
              >
                "The landlord agreed to phase the improvements over 48 months,
                cap costs at $800,000 total, and grant a 10-year renewal
                rather than the standard 5. Marcus saved $1.6 million in immediate
                capital requirements."
              </p>
            </div>
            <p
              className="font-inter leading-relaxed"
              style={{ fontSize: '0.9375rem', color: 'var(--color-navy-light)' }}
            >
              The negotiated lease also removed the landlord's unilateral right to 
              relocate Marcus's operations within the industrial park — a provision
              that had been quietly inserted in the 2021 amendment and which three
              other tenants had already triggered.
            </p>
          </div>

          <div className="reveal-el-2 flex flex-wrap gap-2 mt-8">
            {[
              'Lease Renewal Negotiation',
              'Capital Improvement Cap',
              'Cost Phasing Agreement',
              '$1.6M Deferred Capital',
              'Relocation Protection',
            ].map((tag) => (
              <span
                key={tag}
                className="font-inter text-2xs font-semibold"
                style={{
                  padding: '0.3rem 0.75rem',
                  border: '1px solid var(--color-sage)',
                  borderRadius: '999px',
                  color: 'var(--color-navy-muted)',
                  letterSpacing: '0.06em',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* LEFT — Artifact: Term Comparison */}
      <div
        className="w-full lg:w-1/2 px-10 lg:px-14 py-20 lg:py-24 flex flex-col justify-center"
        style={{ background: 'var(--color-pearl)' }}
      >
        <div className="max-w-lg mx-auto w-full">
          <div className="reveal-el-2 artifact-card p-0 overflow-hidden">
            <div
              className="px-6 py-4 flex items-center justify-between"
              style={{ borderBottom: '1px solid var(--color-fog)' }}
            >
              <div>
                <p
                  className="font-inter text-2xs font-bold tracking-editorial uppercase"
                  style={{ color: 'var(--color-emerald)' }}
                >
                  Lease Renewal — Term Comparison
                </p>
                <p
                  className="font-inter text-2xs mt-0.5"
                  style={{ color: 'var(--color-navy-muted)' }}
                >
                  Manufacturing Facility · 85,000 Sq Ft · Industrial Park
                </p>
              </div>
              <div
                className="font-inter text-2xs font-semibold px-2 py-1"
                style={{
                  background: 'rgba(16, 185, 129, 0.1)',
                  color: 'var(--color-emerald)',
                  borderRadius: '8px',
                }}
              >
                EXECUTED
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--color-fog)' }}>
                    {['Term', 'Landlord Offer', 'Negotiated'].map((h) => (
                      <th
                        key={h}
                        className="font-inter text-left py-3 px-4"
                        style={{
                          fontSize: '0.625rem',
                          fontWeight: 700,
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: 'var(--color-navy-muted)',
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { term: 'Lease Term', offer: '5 years', negotiated: '10 years', highlight: true },
                    { term: 'Capital Improvements', offer: '$2.4M upfront', negotiated: '$800K capped', highlight: true },
                    { term: 'Improvement Timeline', offer: 'Prior to renewal', negotiated: '48-month phase', highlight: true },
                    { term: 'Base Rent Increase', offer: '15% annual', negotiated: '8% annual (capped)', highlight: true },
                    { term: 'Relocation Clause', offer: 'Landlord discretion', negotiated: 'Removed', highlight: true },
                    { term: 'Security Deposit', offer: '$500,000', negotiated: '$250,000', highlight: false },
                    { term: 'Sublease Rights', offer: 'Not permitted', negotiated: 'Not permitted', highlight: false },
                  ].map((row, i) => (
                    <tr
                      key={i}
                      className={row.highlight ? 'comparison-row-highlight' : ''}
                      style={{ borderBottom: '1px solid var(--color-sage)' }}
                    >
                      <td
                        className="py-3 px-4 font-inter text-xs font-semibold"
                        style={{ color: 'var(--color-navy)' }}
                      >
                        {row.term}
                      </td>
                      <td
                        className="py-3 px-4 font-inter text-xs"
                        style={{ color: 'var(--color-navy-muted)' }}
                      >
                        <span style={{ textDecoration: row.highlight ? 'line-through' : 'none', opacity: row.highlight ? 0.55 : 1 }}>
                          {row.offer}
                        </span>
                      </td>
                      <td
                        className="py-3 px-4 font-inter text-xs font-semibold"
                        style={{ color: row.highlight ? 'var(--color-emerald)' : 'var(--color-navy-light)' }}
                      >
                        {row.negotiated}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Impact summary */}
            <div
              className="px-6 py-5 grid grid-cols-3 gap-4"
              style={{ borderTop: '1px solid var(--color-sage)', background: 'rgba(16, 185, 129, 0.03)' }}
            >
              {[
                { value: '$1.6M', label: 'Capital Deferred' },
                { value: '10 Yrs', label: 'Lease Secured' },
                { value: '85K Sq Ft', label: 'Protected' },
              ].map((stat) => (
                <div key={stat.value} className="text-center">
                  <p
                    className="font-playfair font-semibold"
                    style={{ fontSize: '1.1rem', color: 'var(--color-emerald)' }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="font-inter text-2xs mt-0.5 uppercase tracking-wider"
                    style={{ color: 'var(--color-navy-muted)', letterSpacing: '0.1em' }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="px-6 py-3" style={{ borderTop: '1px solid var(--color-sage)' }}>
              <p className="footnote">
                * Negotiated terms executed under confidential settlement.
                State disclosure deficiency not pursued; resolved through
                contractual negotiation. Single facility agreement governs
                the entire industrial park location.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyTwo;