'use client';

import React, { useEffect, useRef } from 'react';

const timelineEvents = [
  {
    phase: 'Pre-Drafting',
    label: 'IP Audit',
    date: 'Week 1–3',
    description:
      'Intellectual property portfolio reviewed for completeness, ownership clarity, and licensing readiness. Three trademark gaps identified; two patent applications prioritized for filing.',
    status: 'complete',
  },
  {
    phase: 'Drafting',
    label: 'Licensing Agreement',
    date: 'Week 4–8',
    description:
      'Master licensing agreement drafted with territory-specific schedules. Quality control provisions, royalty structures, and five jurisdiction-specific addenda completed.',
    status: 'complete',
  },
  {
    phase: 'Regulatory',
    label: 'Export Compliance Review',
    date: 'Week 9–12',
    description:
      'Multi-jurisdiction filing strategy executed across EU, UK, Canada, and Australia. Regulatory comments received from EU commission within 21 days.',
    status: 'complete',
  },
  {
    phase: 'Negotiation',
    label: 'Strategic Partner Agreement',
    date: 'Week 14',
    description:
      'Major distribution partner issued counter-proposal with 11 requested changes. All items resolved within 14 days. Key issue: exclusivity territory required revenue-threshold disclosure.',
    status: 'complete',
    highlight: true,
  },
  {
    phase: 'Execution',
    label: 'Agreement Effective',
    date: 'Week 16',
    description:
      'Licensing agreements effective in all target jurisdictions. First product shipment executed 9 days after final clearance. Restructured IP terms became competitive market advantage.',
    status: 'complete',
  },
  {
    phase: 'Ongoing',
    label: 'Annual Compliance',
    date: 'Year 2',
    description:
      'Agreements updated with new patent grants, expanded territory rights, and royalty adjustments. Renewals filed 90 days before expiration in all licensed jurisdictions.',
    status: 'active',
  },
];

const CaseStudyThree: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const revealEls = sectionRef.current?.querySelectorAll('.reveal-el-3');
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
      { threshold: 0.08 }
    );

    if (sectionRef.current) {
      const els = sectionRef.current.querySelectorAll('.reveal-el-3');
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
      className="flex flex-col lg:flex-row"
      style={{ borderTop: '1px solid var(--color-sage)' }}
    >
      {/* LEFT — Narrative */}
      <div
        className="w-full lg:w-1/2 px-10 lg:px-16 py-20 lg:py-24 flex flex-col justify-center"
        style={{ background: 'var(--color-slate)' }}
      >
        <div className="max-w-lg">
          <div className="reveal-el-3 flex items-center gap-4 mb-8">
            <span className="section-number">03</span>
            <div>
              <p className="case-label">Case Study</p>
              <p
                className="font-inter text-xs font-medium mt-0.5"
                style={{ color: 'var(--color-navy-muted)' }}
              >
                IP Licensing Launch · Multi-Jurisdiction · Tech Transfer
              </p>
            </div>
          </div>

          <h2
            className="reveal-el-3 font-playfair font-semibold leading-tight mb-6"
            style={{
              fontSize: 'clamp(1.6rem, 3vw, 2.25rem)',
              color: 'var(--color-obsidian)',
              fontStyle: 'italic',
            }}
          >
            IP Licensing Doesn't Have to Be
            <br />
            Your Riskiest Venture.
          </h2>

          <div className="emerald-rule reveal-el-3 mb-8" />

          <div className="reveal-el-3 space-y-5">
            <p
              className="font-inter leading-relaxed"
              style={{ fontSize: '0.9375rem', color: 'var(--color-navy-light)' }}
            >
              Priya Mehta had developed a proprietary software platform across
              six pilot deployments before deciding to commercialize through licensing.
              Her existing attorney had drafted initial agreements. When Apex Legal reviewed
              them, the intellectual property provisions contained
              four clauses that would not survive international scrutiny
              and two that created significant liability exposure under
              patent infringement rules.
            </p>
            <p
              className="font-inter leading-relaxed"
              style={{ fontSize: '0.9375rem', color: 'var(--color-navy-light)' }}
            >
              The licensing terms cited "broad patent protection" without
              disclosing the specific patent numbers, territorial limitations, or the 
              field of use restrictions — all critical elements for enforceable
              technology licensing. More critically, the indemnification clause
              placed unlimited liability on the licensee without a liability cap
              or insurance requirement.
            </p>
            <div className="pull-quote py-4">
              <p
                className="font-playfair italic leading-snug"
                style={{ fontSize: '1.05rem', color: 'var(--color-obsidian)' }}
              >
                "We rebuilt the IP licensing framework from the underlying patent 
                portfolio. The restructured agreement was more precise — and
                became the most persuasive document in negotiations because
                it was bulletproof. Priya closed licensing deals in 11 countries in
                the first eight months."
              </p>
            </div>
            <p
              className="font-inter leading-relaxed"
              style={{ fontSize: '0.9375rem', color: 'var(--color-navy-light)' }}
            >
              The licensing program launched across 14 jurisdictions simultaneously.
              The EU commission issued initial comments with 11 items; all
              were resolved within 21 days. The master agreement has been renewed twice
              without a single regulatory objection.
            </p>
          </div>

          <div className="reveal-el-3 flex flex-wrap gap-2 mt-8">
            {[
              'IP Framework Restructuring',
              '14-Jurisdiction Launch',
              'EU Commission Clearance',
              '11 Countries in 8 Months',
              'International Compliance',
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

      {/* RIGHT — Regulatory Timeline */}
      <div
        className="w-full lg:w-1/2 px-10 lg:px-14 py-20 lg:py-24 flex flex-col justify-center"
        style={{ background: 'var(--color-pearl)' }}
      >
        <div className="max-w-lg mx-auto w-full">
          {/* Artifact header */}
          <div className="reveal-el-3 artifact-card p-0 overflow-hidden">
            <div
              className="px-6 py-4"
              style={{ borderBottom: '1px solid var(--color-sage)' }}
            >
              <p
                className="font-inter text-2xs font-bold tracking-editorial uppercase"
                style={{ color: 'var(--color-emerald)' }}
              >
                Licensing Timeline
              </p>
              <p
                className="font-inter text-2xs mt-0.5"
                style={{ color: 'var(--color-navy-muted)' }}
              >
                14-Jurisdiction IP Launch · Software Licensing · 2024
              </p>
            </div>

            <div className="px-6 py-6">
              <div className="relative">
                {/* Vertical line */}
                <div className="timeline-line" />

                <div className="space-y-7 pl-8">
                  {timelineEvents.map((event, i) => (
                    <div key={i} className="relative">
                      {/* Dot */}
                      <div
                        className="absolute -left-8 mt-1"
                        style={{ top: '2px' }}
                      >
                        <div
                          className={`timeline-dot ${
                            event.status !== 'complete' ? 'timeline-dot-inactive' : ''
                          }`}
                          style={
                            event.highlight
                              ? { background: 'var(--color-obsidian)', borderColor: 'var(--color-pearl)' }
                              : {}
                          }
                        />
                      </div>

                      <div
                        className={`p-4 rounded-sm ${event.highlight ? 'comparison-row-highlight' : ''}`}
                        style={{
                          background: event.highlight
                            ? undefined
                            : i % 2 === 0
                            ? 'transparent' :'rgba(100, 116, 139, 0.08)',
                          borderRadius: '2px',
                        }}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <p
                              className="font-inter text-2xs font-bold tracking-editorial uppercase"
                              style={{ color: event.highlight ? 'var(--color-emerald)' : 'var(--color-navy-muted)' }}
                            >
                              {event.phase}
                            </p>
                          </div>
                          <p
                            className="font-inter text-2xs font-medium"
                            style={{ color: 'var(--color-navy-muted)' }}
                          >
                            {event.date}
                          </p>
                        </div>
                        <p
                          className="font-inter text-xs font-semibold mb-1.5"
                          style={{ color: 'var(--color-navy)' }}
                        >
                          {event.label}
                        </p>
                        <p
                          className="font-inter text-xs leading-relaxed"
                          style={{ color: 'var(--color-navy-light)' }}
                        >
                          {event.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="px-6 py-4 grid grid-cols-3 gap-4"
              style={{ borderTop: '1px solid var(--color-sage)', background: 'rgba(16, 185, 129, 0.03)' }}
            >
              {[
                { value: '16 Wks', label: 'Launch to First Deal' },
                { value: '14 Markets', label: 'Simultaneous Launch' },
                { value: '0', label: 'Regulatory Issues' },
              ].map((stat) => (
                <div key={stat.value} className="text-center">
                  <p
                    className="font-playfair font-semibold"
                    style={{ fontSize: '1.05rem', color: 'var(--color-emerald)' }}
                  >
                    {stat.value}
                  </p>
                  <p
                    className="font-inter text-2xs mt-0.5 uppercase"
                    style={{ color: 'var(--color-navy-muted)', letterSpacing: '0.08em' }}
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="px-6 py-3" style={{ borderTop: '1px solid var(--color-sage)' }}>
              <p className="footnote">
                * Timeline reflects actual engagement from initial agreement review
                to first licensing deal. International regulatory approval timelines
                vary by jurisdiction. Client identity withheld per engagement agreement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyThree;