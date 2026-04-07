'use client';
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import CaseStudyOne from './components/CaseStudyOne';
import ContractGuideCTA from './components/FDDChecklistCTA';
import CaseStudyTwo from './components/CaseStudyTwo';
import CaseStudyThree from './components/CaseStudyThree';
import ContractUploadForm from './components/FDDUploadForm';

export default function HomePage() {
  return (
    <main
      style={{ background: 'var(--color-slate)', color: 'var(--color-navy)' }}
    >
      <Header />

      {/* Hero — full viewport split screen */}
      <HeroSection />

      {/* Interstitial rule with editorial label */}
      <div
        className="flex items-center gap-6 px-10 lg:px-16 py-6"
        style={{
          background: 'var(--color-slate)',
          borderTop: '1px solid rgba(100, 116, 139, 0.08)',
        }}
      >
        <span
          className="font-inter text-2xs font-bold tracking-editorial uppercase"
          style={{ color: 'var(--color-navy-muted)', whiteSpace: 'nowrap' }}
        >
          Client Success Stories
        </span>
        <div
          className="flex-1 h-px"
          style={{ background: 'rgba(100, 116, 139, 0.15)' }}
        />
        <span
          className="font-playfair text-xs italic"
          style={{ color: 'var(--color-navy-muted)', whiteSpace: 'nowrap' }}
        >
          Three partnerships. Three victories. Discover our approach.
        </span>
      </div>

      {/* Case Study 1 */}
      <CaseStudyOne />

      {/* Contract Guide CTA — between case study 1 and 2 */}
      <ContractGuideCTA />

      {/* Case Study 2 */}
      <CaseStudyTwo />

      {/* Case Study 3 */}
      <CaseStudyThree />

      {/* Contract Upload — primary conversion after all case studies */}
      <ContractUploadForm />

      <Footer />
    </main>
  );
}