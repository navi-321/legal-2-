'use client';

import React from 'react';

const GuaranteeSeal: React.FC = () => {
  return (
    <div className="guarantee-seal mx-auto">
      {/* Outer rings */}
      <div className="seal-ring" />
      <div className="seal-ring-dashes" />
      <div className="seal-ring-inner" />

      {/* Rotating text path */}
      <svg
        className="seal-text-path seal-rotate-text"
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <path
            id="circle-path-outer"
            d="M 160,160 m -128,0 a 128,128 0 1,1 256,0 a 128,128 0 1,1 -256,0"
          />
          <path
            id="circle-path-inner"
            d="M 160,160 m -108,0 a 108,108 0 1,0 216,0 a 108,108 0 1,0 -216,0"
          />
        </defs>
        <text
          fontFamily="Inter, sans-serif"
          fontSize="10"
          fontWeight="600"
          letterSpacing="3.5"
          fill="#1E293B"
          opacity="0.45"
          textAnchor="start"
        >
          <textPath href="#circle-path-outer" startOffset="0%">
            APEX BUSINESS LAW · EST. 2016 · LICENSED NY · CA · TX · FL ·
          </textPath>
        </text>
        <text
          fontFamily="Inter, sans-serif"
          fontSize="8.5"
          fontWeight="500"
          letterSpacing="2.5"
          fill="#10B981"
          opacity="0.55"
          textAnchor="start"
        >
          <textPath href="#circle-path-inner" startOffset="0%">
            CORPORATE CERTIFIED · CONTRACT REVIEW · RISK MANAGEMENT ·
          </textPath>
        </text>
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-10">
        <div
          className="mb-3"
          style={{
            width: '28px',
            height: '1px',
            background: 'var(--color-emerald)',
            margin: '0 auto 0.75rem',
          }}
        />
        <p
          className="font-playfair text-xs font-medium tracking-editorial uppercase mb-4"
          style={{ color: 'var(--color-emerald)' }}
        >
          Our Commitment
        </p>
        <h2
          className="font-playfair leading-tight"
          style={{
            fontSize: 'clamp(1.1rem, 2.2vw, 1.4rem)',
            fontWeight: 700,
            color: 'var(--color-obsidian)',
            lineHeight: 1.2,
            fontStyle: 'italic',
          }}
        >
          Every Term
          <br />
          Analyzed.
          <br />
          Every Protection
          <br />
          Secured.
        </h2>
        <div
          className="mt-4"
          style={{
            width: '28px',
            height: '1px',
            background: 'var(--color-sage)',
            margin: '1rem auto 0',
          }}
        />
        <p
          className="font-inter mt-3"
          style={{
            fontSize: '0.625rem',
            fontWeight: 600,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--color-navy-muted)',
          }}
        >
          Since 2016
        </p>
      </div>
    </div>
  );
};

export default GuaranteeSeal;