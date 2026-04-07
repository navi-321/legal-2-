'use client';

import React, { useState, useRef, useCallback } from 'react';

const transactionTypes = [
  'Business partnership agreement',
  'Service contract review',
  'Commercial lease agreement',
  'Mergers & acquisitions due diligence',
  'Employment agreement drafting',
  'Intellectual property licensing',
  'Other — describe in message',
];

const ContractUploadForm: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [transactionType, setTransactionType] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) setFile(dropped);
  }, []);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => setDragOver(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFile(e.target.files[0]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submit — connect backend here
    setSubmitted(true);
  };

  return (
    <section
      id="upload"
      style={{
        background: 'var(--color-slate)',
        borderTop: '1px solid var(--color-sage)',
      }}
    >
      <div className="flex flex-col lg:flex-row">
        {/* LEFT — Context */}
        <div
          className="w-full lg:w-1/2 px-10 lg:px-16 py-20 lg:py-24 flex flex-col justify-center"
          style={{ borderRight: '1px solid var(--color-sage)' }}
        >
          <div className="max-w-md">
            <p className="case-label mb-4">Confidential Review</p>
            <h3
              className="font-playfair font-semibold italic leading-tight mb-5"
              style={{
                fontSize: 'clamp(1.5rem, 2.8vw, 2rem)',
                color: 'var(--color-obsidian)',
              }}
            >
              Upload Your Contract.
              <br />
              We'll Find What
              <br />
              You're Missing.
            </h3>
            <div className="emerald-rule mb-6" />
            <p
              className="font-inter leading-relaxed mb-8"
              style={{ fontSize: '0.9375rem', color: 'var(--color-navy-light)' }}
            >
              Every contract review begins with a confidential intake. We analyze the
              agreement against key risk factors — liability clauses, termination provisions, and 
              intellectual property rights — and deliver a written summary of findings within five business days.
            </p>

            {/* Trust signals */}
            <div className="space-y-5">
              {[
                {
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  ),
                  title: 'Attorney-Client Privilege on Upload',
                  body: 'Your documents are protected from submission. We maintain strict confidentiality and never share client materials.',
                },
                {
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  ),
                  title: '5 Business Day Written Analysis',
                  body: 'Not just a consultation. A comprehensive written memo identifying every clause that requires attention.',
                },
                {
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  ),
                  title: 'Licensed in NY, CA, TX, FL — and 38 Additional States',
                  body: 'We are admitted in every major business jurisdiction and practice exclusively in business contract law.',
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div
                    className="w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      background: 'rgba(16, 185, 129, 0.1)',
                      color: 'var(--color-emerald)',
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p
                      className="font-inter text-sm font-semibold mb-1"
                      style={{ color: 'var(--color-navy)' }}
                    >
                      {item.title}
                    </p>
                    <p
                      className="font-inter text-sm leading-relaxed"
                      style={{ color: 'var(--color-navy-light)' }}
                    >
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — Upload form */}
        <div
          className="w-full lg:w-1/2 px-10 lg:px-16 py-20 lg:py-24 flex flex-col justify-center"
          style={{ background: 'var(--color-pearl)' }}
        >
          <div className="max-w-md mx-auto w-full">
            {submitted ? (
              <div className="text-center py-12">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{ background: 'rgba(16, 185, 129, 0.1)' }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h4
                  className="font-playfair font-semibold italic text-xl mb-3"
                  style={{ color: 'var(--color-obsidian)' }}
                >
                  Received.
                </h4>
                <p
                  className="font-inter text-sm leading-relaxed"
                  style={{ color: 'var(--color-navy-light)' }}
                >
                  You'll receive a confirmation within the hour and a written findings memo within five business days. We'll call you
                  before we write if we find something that needs immediate
                  attention.
                </p>
              </div>
            ) : (
              <>
                <h4
                  className="font-playfair font-semibold italic mb-1"
                  style={{ fontSize: '1.25rem', color: 'var(--color-obsidian)' }}
                >
                  Confidential Contract Review
                </h4>
                <p
                  className="font-inter text-sm mb-8"
                  style={{ color: 'var(--color-navy-muted)' }}
                >
                  Upload your business contract and we'll return a written analysis summary
                  within five business days.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Drag and drop */}
                  <div>
                    <label
                      className="font-dm-sans block text-2xs font-semibold tracking-editorial uppercase mb-2"
                      style={{ color: 'var(--color-graphite-muted)' }}
                    >
                      Business Contract Document
                    </label>
                    <div
                      className={`dropzone ${dragOver ? 'drag-over' : ''} p-8 text-center`}
                      onDrop={handleDrop}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={handleFileChange}
                      />
                      {file ? (
                        <div className="flex items-center justify-center gap-3">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                          </svg>
                          <span
                            className="font-inter text-sm font-medium"
                            style={{ color: 'var(--color-navy)' }}
                          >
                            {file.name}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); setFile(null); }}
                            style={{ color: 'var(--color-navy-muted)' }}
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="18" y1="6" x2="6" y2="18" />
                              <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                          </button>
                        </div>
                      ) : (
                        <div>
                          <svg
                            className="mx-auto mb-3"
                            width="28"
                            height="28"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            style={{ color: 'var(--color-navy-muted)' }}
                          >
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="17 8 12 3 7 8" />
                            <line x1="12" y1="3" x2="12" y2="15" />
                          </svg>
                          <p
                            className="font-inter text-sm font-medium mb-1"
                            style={{ color: 'var(--color-navy)' }}
                          >
                            Drop your contract here
                          </p>
                          <p
                            className="font-inter text-xs"
                            style={{ color: 'var(--color-navy-muted)' }}
                          >
                            PDF, DOC, or DOCX · Up to 50MB
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Transaction type */}
                  <div>
                    <label
                      className="font-dm-sans block text-2xs font-semibold tracking-editorial uppercase mb-2"
                      style={{ color: 'var(--color-graphite-muted)' }}
                    >
                      Transaction Type
                    </label>
                    <select
                      required
                      value={transactionType}
                      onChange={(e) => setTransactionType(e.target.value)}
                      className="form-input"
                    >
                      <option value="" disabled>
                        Select your situation
                      </option>
                      {transactionTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Name + Email */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label
                        className="font-dm-sans block text-2xs font-semibold tracking-editorial uppercase mb-2"
                        style={{ color: 'var(--color-graphite-muted)' }}
                      >
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="First Last"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label
                        className="font-dm-sans block text-2xs font-semibold tracking-editorial uppercase mb-2"
                        style={{ color: 'var(--color-graphite-muted)' }}
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@email.com"
                        className="form-input"
                      />
                    </div>
                  </div>

                  {/* Optional message */}
                  <div>
                    <label
                      className="font-dm-sans block text-2xs font-semibold tracking-editorial uppercase mb-2"
                      style={{ color: 'var(--color-graphite-muted)' }}
                    >
                      Context{' '}
                      <span
                        className="font-normal normal-case"
                        style={{ color: 'var(--color-graphite-muted)', letterSpacing: 0 }}
                      >
                        (optional)
                      </span>
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Timeline, specific concerns, or anything you want us to prioritize..."
                      className="form-input resize-none"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center">
                    Submit for Confidential Review
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>

                  <p
                    className="footnote text-center"
                    style={{ color: 'var(--color-graphite-muted)' }}
                  >
                    Submission of this form does not create an attorney-client
                    relationship. Counsel will contact you to confirm engagement
                    terms before commencing review. All documents are held in
                    strict confidence.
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

export default ContractUploadForm;