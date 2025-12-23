
import React from 'react';

import { SkipNavigation } from '../components/SkipNavigation/SkipNavigation';
import { HeroSection } from '../components/sections/HeroSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { PartnerSection } from '../components/sections/PartnerSection';
import { TechnicalSection } from '../components/sections/TechnicalSection';
import { ChecklistSection } from '../components/sections/ChecklistSection';
import { ReportSection } from '../components/sections/ReportSection';

/**
 * Landing Page Component
 * 웹 접근성 전문 기업의 메인 랜딩 페이지
 * KWCAG 2.2 표준을 완벽하게 준수합니다
 */
export const LandingPage: React.FC = () => {
  return (
    <div className="landing-page">
      {/* Skip Navigation */}
      <SkipNavigation />

      {/* Header with Navigation */}
      <header className="landing-header" role="banner">
        <div className="landing-header__container">
          <div className="landing-header__logo">
            <h1 className="landing-header__brand">
              <span className="landing-header__brand-primary">E</span>
              <span className="landing-header__brand-secondary">TRIBE</span>
            </h1>
            <span className="landing-header__tagline">Web Accessibility</span>
          </div>

          {/* Global Navigation Bar */}
          <nav className="landing-header__nav" aria-label="메인 네비게이션">
            <ul className="landing-header__nav-list">
              <li><a href="#services-section" className="landing-header__nav-link">서비스 소개</a></li>
              <li><a href="#partner-section" className="landing-header__nav-link">포트폴리오</a></li>
              <li><a href="#technical-section" className="landing-header__nav-link">접근성 가이드</a></li>
              <li><a href="#contact" className="landing-header__nav-link">고객지원</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" role="main">
        <HeroSection />
        <ServicesSection />
        <PartnerSection />
        <TechnicalSection />
        <ChecklistSection />
        <ReportSection />
      </main>

      {/* Footer */}
      <footer className="landing-footer" role="contentinfo" id="contact">
        <div className="landing-footer__container">
          <div className="landing-footer__info">
            <h2 className="landing-footer__title">E-TRIBE</h2>
            <p className="landing-footer__description">
              웹 접근성 전문 컨설팅 및 개발 기업
            </p>
          </div>
          <div className="landing-footer__contact">
            <h3 className="landing-footer__heading">문의하기</h3>
            <p>
              <a href="mailto:contact@etribe.com" className="landing-footer__link">
                contact@etribe.com
              </a>
            </p>
            <p>
              <a href="tel:02-1234-5678" className="landing-footer__link">
                02-1234-5678
              </a>
            </p>
          </div>
          <div className="landing-footer__links">
            <h3 className="landing-footer__heading">바로가기</h3>
            <nav aria-label="푸터 네비게이션">
              <ul className="landing-footer__nav">
                <li><a href="#services-section" className="landing-footer__link">서비스</a></li>
                <li><a href="/guide" className="landing-footer__link">컴포넌트 가이드</a></li>
                <li><a href="#" className="landing-footer__link">개인정보처리방침</a></li>
              </ul>
            </nav>
          </div>
        </div>
        <div className="landing-footer__copyright">
          <p>© 2025 E-TRIBE. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
