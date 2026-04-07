'use client';

import React, { useEffect, useRef } from 'react';

const CaseStudyOne: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const revealEls = sectionRef.current?.querySelectorAll('.reveal-el');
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
      { threshold: 0.12 }
    );

    if (sectionRef.current) {
      const els = sectionRef.current.querySelectorAll('.reveal-el');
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
      id="case-studies"
      ref={sectionRef}
      className="flex flex-col lg:flex-row"
      style={{ borderTop: '1px solid var(--color-sage)' }}
    >
      {/* LEFT — Narrative */}
      <div
        className="w-full lg:w-1/2 px-10 lg:px-16 py-20 lg:py-24 flex flex-col justify-center"
        style={{ background: 'var(--color-slate)' }}
      >
        <div className="max-w-lg">
          {/* Case label */}
          <div className="reveal-el flex items-center gap-4 mb-8">
            <span className="section-number">01</span>
            <div>
              <p className="case-label">Case Study</p>
              <p
                className="font-inter text-xs font-medium mt-0.5"
                style={{ color: 'var(--color-navy-muted)' }}
              >
                Business Partnership · Technology Sector
              </p>
            </div>
          </div>

          {/* Headline */}
          <h2
            className="reveal-el font-playfair font-semibold leading-tight mb-6"
            style={{
              fontSize: 'clamp(1.6rem, 3vw, 2.25rem)',
              color: 'var(--color-obsidian)',
              fontStyle: 'italic',
            }}
          >
            The Hidden Clause That
            <br />
            Threatened Her Exit Strategy.
          </h2>

          <div className="emerald-rule reveal-el mb-8" />

          {/* Narrative paragraphs */}
          <div className="reveal-el space-y-5">
            <p
              className="font-inter leading-relaxed"
              style={{ fontSize: '0.9375rem', color: 'var(--color-navy-light)' }}
            >
              Sarah Chen spent eight months negotiating her partnership in a
              promising SaaS startup. She reviewed the operating agreement twice,
              consulted a generalist attorney, and felt confident signing. What
              she missed was Section 8.4 — a drag-along provision that would have
              forced her to sell her shares at a 40% discount if the majority
              partners decided to exit.
            </p>
            <p
              className="font-inter leading-relaxed"
              style={{ fontSize: '0.9375rem', color: 'var(--color-navy-light)' }}
            >
              Apex Legal's review identified the drag-along provision as
              non-standard — the clause would have triggered a forced sale at
              fair market value minus a 40% control discount, effectively cutting
              Sarah's equity value nearly in half. Cross-referencing comparable
              tech partnership agreements confirmed this was an unusually harsh
              provision.
            </p>
            <div
              className="pull-quote py-4"
              style={{ marginLeft: 0 }}
            >
              <p
                className="font-playfair italic leading-snug"
                style={{ fontSize: '1.05rem', color: 'var(--color-obsidian)' }}
              >
                "We renegotiated the drag-along to fair market value without
                the control discount and added tag-along rights for minority
                shareholders. The deal closed four weeks later."
              </p>
            </div>
            <p
              className="font-inter leading-relaxed"
              style={{ fontSize: '0.9375rem', color: 'var(--color-navy-light)' }}
            >
              The amended operating agreement protected Sarah's investment
              and gave her a clear path to a profitable exit. The valuation
              protection alone was conservatively valued at $2.4 million in
              preserved equity over the projected five-year hold period.
            </p>
          </div>

          {/* Outcome tags */}
          <div className="reveal-el flex flex-wrap gap-2 mt-8">
            {[
              'Drag-Along Protection',
              'Valuation Clause Amendment',
              'Tag-Along Rights Added',
              '$2.4M Equity Preserved',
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

      {/* RIGHT — Artifact: FDD Comparison */}
      <div
        className="w-full lg:w-1/2 px-10 lg:px-14 py-20 lg:py-24 flex flex-col justify-center"
        style={{ background: 'var(--color-pearl)' }}
      >
        <div className="max-w-lg mx-auto w-full">
          <div className="reveal-el artifact-card p-0 overflow-hidden">
            {/* Card header */}
            <div
              className="px-6 py-4 flex items-center justify-between"
              style={{ borderBottom: '1px solid var(--color-sage)' }}
            >
              <div>
                <p
                  className="font-inter text-2xs font-bold tracking-editorial uppercase"
                  style={{ color: 'var(--color-emerald)' }}
                >
                  Operating Agreement — Section 8.4
                </p>
                <p
                  className="font-inter text-2xs mt-0.5"
                  style={{ color: 'var(--color-navy-muted)' }}
                >
                  Original vs. Negotiated Terms · Identifiers Redacted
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
                AMENDED
              </div>
            </div>

            {/* Comparison table */}
            <div className="overflow-x-auto">
              <table className="w-full" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--color-fog)' }}>
                    {['Provision', 'Original Draft', 'Negotiated'].map((h) => (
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
                    {
                      provision: 'Drag-Along Valuation',
                      original: 'FMV minus 40% discount',
                      negotiated: 'Fair market value only',
                      highlight: true,
                    },
                    {
                      provision: 'Tag-Along Rights',
                      original: 'None',
                      negotiated: 'Full tag-along protection',
                      highlight: true,
                    },
                    {
                      provision: 'Transfer Notice Period',
                      original: '90 days',
                      negotiated: '30 days',
                      highlight: false,
                    },
                    {
                      provision: 'Forced Sale Trigger',
                      original: 'Majority only (51%)',
                      negotiated: 'Supermajority (75%)',
                      highlight: true,
                    },
                    {
                      provision: 'Minority Veto Rights',
                      original: 'None',
                      negotiated: 'On major asset sales',
                      highlight: true,
                    },
                    {
                      provision: 'Exit Timeline',
                      original: 'Unrestricted',
                      negotiated: '6-month lockup then free',
                      highlight: false,
                    },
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
                        {row.provision}
                      </td>
                      <td
                        className="py-3 px-4 font-inter text-xs"
                        style={{ color: row.highlight ? 'var(--color-navy-muted)' : 'var(--color-navy-light)' }}
                      >
                        <span style={{ textDecoration: row.highlight ? 'line-through' : 'none', opacity: row.highlight ? 0.6 : 1 }}>
                          {row.original}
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

            {/* Footnote */}
            <div
              className="px-6 py-4"
              style={{ borderTop: '1px solid var(--color-sage)' }}
            >
              <p className="footnote">
                * All identifying information redacted per client confidentiality
                agreement. Terms reflect executed operating agreement, not template
                boilerplate. Amendment filed with Delaware Secretary of State.
              </p>
            </div>
          </div>

          {/* Redacted FDD excerpt */}
          <div
            className="reveal-el mt-6 p-5"
            style={{
              background: 'var(--color-warm-white)',
              border: '1px solid var(--color-fog)',
              borderRadius: '2px',
            }}
          >
            <p
              className="font-dm-sans text-2xs font-bold tracking-editorial uppercase mb-3"
              style={{ color: 'var(--color-graphite-muted)' }}
            >
              Original Item 12 Language (Excerpt)
            </p>
            <p
              className="font-dm-sans leading-loose"
              style={{ fontSize: '0.8125rem', color: 'var(--color-graphite)' }}
            >
              "Franchisee shall operate the Franchised Business only at the
              Approved Location. Franchisor grants Franchisee a protected
              territory of{' '}
              <span className="redact" style={{ width: '3.5rem' }} />{' '}
              radius from the Approved Location.{' '}
              <span className="redact" style={{ width: '5rem' }} />{' '}
              reserves the right to modify protected territory boundaries upon{' '}
              <span className="redact" style={{ width: '2rem' }} />{' '}
              days written notice in connection with system-wide{' '}
              <span className="redact" style={{ width: '4rem' }} />."
            </p>
            <p
              className="footnote mt-3"
              style={{ color: 'var(--color-terracotta)', fontWeight: 600 }}
            >
              ↑ "Modify … upon notice" — no minimum territory guaranteed on
              renewal. This is the clause that needed to change.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyOne;