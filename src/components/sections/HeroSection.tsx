import React from 'react';
import { Button } from '../index';
import { Download, ArrowRight } from 'lucide-react';


/**
 * Hero Section Component
 * 랜딩 페이지의 메인 영역
 */
export const HeroSection: React.FC = () => {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-section__container">
        <div className="hero-section__content">
          <h1 id="hero-title" className="hero-section__title">
            장벽 없는 디지털 세상,<br />
            <span className="hero-section__highlight">이트라이브</span>가 함께 만듭니다.
          </h1>

          <p className="hero-section__description">
            인증마크 획득부터 정기 관리까지, 기업 상황에 맞춘 최적의 접근성 솔루션을 제공합니다.
          </p>

          <div className="hero-section__actions">
            <Button
              variant="primary"
              size="lg"
              className="hero-section__button hero-section__button--primary"
              onClick={() => window.open('#contact', '_self')}
              aria-label="무료 간단 진단 신청하기"
            >
              무료 간단 진단 신청하기
              <ArrowRight className="button-icon" size={20} aria-hidden="true" />
            </Button>
            <Button
              variant="default"
              size="lg"
              className="hero-section__button hero-section__button--outline"
              onClick={() => window.open('#download', '_self')}
              aria-label="서비스 안내서 다운로드"
            >
              <Download className="button-icon" size={20} aria-hidden="true" />
              서비스 안내서 다운로드
            </Button>
          </div>

          <div className="hero-section__stats" role="group" aria-label="주요 실적">
            <div className="hero-section__stat-card">
              <div className="hero-section__stat-value" aria-hidden="true">150+</div>
              <div className="hero-section__stat-label">인증마크 획득 지원</div>
            </div>
            <div className="hero-section__stat-card">
              <div className="hero-section__stat-value" aria-hidden="true">KWCAG 2.2</div>
              <div className="hero-section__stat-label">최신 표준 준수</div>
            </div>
            <div className="hero-section__stat-card">
              <div className="hero-section__stat-value" aria-hidden="true">100%</div>
              <div className="hero-section__stat-label">고객 만족도</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
