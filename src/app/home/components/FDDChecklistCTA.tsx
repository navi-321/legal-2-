'use client';

import React, { useState } from 'react';

const ContractGuideCTA: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submit handler — connect to backend/email service
    setSubmitted(true);
  };

  return (
    <section
      id="checklist"
      style={{
        background: 'var(--color-obsidian)',
        borderTop: '1px solid rgba(100, 116, 139, 0.15)',
      }}
    >
      <div className="flex flex-col lg:flex-row">
        {/* LEFT — context */}
        <div
          className="w-full lg:w-1/2 px-10 lg:px-16 py-16 lg:py-20 flex flex-col justify-center"
          style={{ borderRight: '1px solid rgba(100, 116, 139, 0.12)' }}
        >
          <div className="max-w-md">
            <p
              className="case-label mb-4"
              style={{ color: 'var(--color-emerald)' }}
            >
              Free Resource
            </p>
            <h3
              className="font-playfair font-semibold italic leading-tight mb-5"
              style={{
                fontSize: 'clamp(1.5rem, 2.8vw, 2rem)',
                color: 'var(--color-paper)',
              }}
            >
              The Business Contract
              <br />
              Review Guide
            </h3>
            <div className="emerald-rule mb-6" />
            <p
              className="font-inter leading-relaxed mb-8"
              style={{ fontSize: '0.9375rem', color: 'rgba(253,252,249,0.65)' }}
            >
              What our attorneys check in every business contract before a client signs.
              Key provisions ranked by risk severity, with the most commonly
              used clauses that limit business rights.
            </p>

            {/* Checklist preview */}
            <div className="space-y-0">
              {[
                { item: 'Territory restrictions and modification rights' },
                { item: 'Termination triggers and cure periods' },
                { item: 'Financial performance representation scope' },
                { item: 'Required purchases and supplier restrictions' },
                { item: 'Fee escalation and audit rights' },
              ].map((row, i) => (
                <div key={i} className="checklist-item" style={{ borderColor: 'rgba(100, 116, 139, 0.12)' }}>
                  <div className="check-icon" style={{ background: 'rgba(16, 185, 129, 0.18)' }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <p
                    className="font-inter text-sm"
                    style={{ color: 'rgba(253,252,249,0.75)' }}
                  >
                    {row.item}
                  </p>
                </div>
              ))}
              <p
                className="font-inter text-xs mt-3"
                style={{ color: 'rgba(100, 116, 139, 0.45)', paddingLeft: '1.65rem' }}
              >
                + 42 more items in the full checklist
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT — form */}
        <div className="w-full lg:w-1/2 px-10 lg:px-16 py-16 lg:py-20 flex flex-col justify-center">
          <div className="max-w-sm mx-auto w-full">
            {submitted ? (
              <div className="text-center py-12">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{ background: 'rgba(16, 185, 129, 0.15)' }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h4
                  className="font-playfair font-semibold italic text-xl mb-2"
                  style={{ color: 'var(--color-paper)' }}
                >
                  Check your inbox.
                </h4>
                <p
                  className="font-inter text-sm"
                  style={{ color: 'rgba(253,252,249,0.55)' }}
                >
                  The checklist is on its way. Most attorneys charge $400/hr
                  for this review. It's yours free.
                </p>
              </div>
            ) : (
              <>
                <h4
                  className="font-playfair font-semibold italic mb-2"
                  style={{ fontSize: '1.25rem', color: 'var(--color-paper)' }}
                >
                  Download the Checklist
                </h4>
                <p
                  className="font-inter text-sm mb-8"
                  style={{ color: 'rgba(253,252,249,0.5)' }}
                >
                  No spam. One email with the PDF. That's it.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      className="font-inter block text-2xs font-semibold tracking-editorial uppercase mb-2"
                      style={{ color: 'rgba(100, 116, 139, 0.7)' }}
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alexandra"
                      className="form-input"
                      style={{
                        background: 'rgba(248, 250, 252, 0.06)',
                        borderColor: 'rgba(100, 116, 139, 0.2)',
                        color: 'var(--color-paper)',
                      }}
                    />
                  </div>
                  <div>
                    <label
                      className="font-inter block text-2xs font-semibold tracking-editorial uppercase mb-2"
                      style={{ color: 'rgba(100, 116, 139, 0.7)' }}
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@yourcompany.com"
                      className="form-input"
                      style={{
                        background: 'rgba(248, 250, 252, 0.06)',
                        borderColor: 'rgba(100, 116, 139, 0.2)',
                        color: 'var(--color-paper)',
                      }}
                    />
                  </div>
                  <button type="submit" className="btn-emerald w-full justify-center mt-2">
                    Send Me the Guide
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                  <p
                    className="footnote text-center mt-3"
                    style={{ color: 'rgba(100, 116, 139, 0.35)' }}
                  >
                    By submitting, you agree to our Privacy Policy. No
                    attorney-client relationship is formed by downloading
                    this checklist.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContractGuideCTA;