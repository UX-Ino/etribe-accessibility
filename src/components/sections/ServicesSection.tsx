import React from 'react';
import { Award, Check, FileText, Users, ChevronRight } from 'lucide-react';

/**
 * Services Section Component
 * 4가지 서비스 모델을 카드 형태로 표시
 */
const services = [
  {
    id: 'v1',
    version: 'V1',
    title: '토탈 케어',
    subtitle: 'Total',
    tagline: '완벽한 마크 획득',
    icon: Award,
    features: [
      '인증 심사 전 과정 대행',
      '마크업/스크립트 전면 수정',
      '사전 검수 및 개선사항 점검',
      '인증 획득 후 A/S 지원'
    ],
    ctaText: '상세 보기',
    colorTheme: 'red',
    ariaLabel: '토탈 케어 서비스 - 완벽한 인증마크 획득 지원'
  },
  {
    id: 'v2',
    version: 'V2',
    title: '정기 구독',
    subtitle: 'Sub',
    tagline: '체계적인 유지 관리',
    icon: Check,
    features: [
      '분기/반기별 정기 점검',
      '체크리스트 리포트 발송',
      '접근성 표준 업데이트 대응',
      '우선 기술 지원'
    ],
    ctaText: '구독 플랜 보기',
    colorTheme: 'black',
    ariaLabel: '정기 구독 서비스 - 지속적인 접근성 관리'
  },
  {
    id: 'v3',
    version: 'V3',
    title: '미니 버전',
    subtitle: 'Mini',
    tagline: '핵심 기능 집중 개선',
    icon: FileText,
    features: [
      'ESG 경영 및 편의성 강화',
      '가성비 위주 핵심 작업',
      '주요 페이지 중심 개선',
      '빠른 개선 효과'
    ],
    ctaText: '작업 범위 보기',
    colorTheme: 'gray',
    ariaLabel: '미니 버전 서비스 - 핵심 기능 중심 접근성 개선'
  },
  {
    id: 'v4',
    version: 'V4',
    title: '컨설팅',
    subtitle: 'Consulting',
    tagline: '전문가 전략 가이드',
    icon: Users,
    features: [
      '정밀 진단 리포트 제공',
      '개발자 교육 및 코드 리뷰',
      '접근성 가이드라인 수립',
      '장기 로드맵 제시'
    ],
    ctaText: '샘플 리포트 보기',
    colorTheme: 'dark-red',
    ariaLabel: '컨설팅 서비스 - 전문가 접근성 전략 수립'
  }
];

export const ServicesSection: React.FC = () => {
  return (
    <section id="services-section" className="services-section" aria-labelledby="services-title">
      <div className="services-section__container">
        <div className="services-section__header">
          <h2 id="services-title" className="services-section__title">
            핵심 서비스: 4가지 맞춤형 라인업
          </h2>
          <p className="services-section__description">
            기업의 상황과 목표에 맞춘 최적의 웹 접근성 솔루션을 선택하세요.
          </p>
        </div>

        <div className="services-section__grid" role="list">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.id}
                className={`service-card service-card--${service.colorTheme}`}
                aria-labelledby={`${service.id}-heading`}
                role="listitem"
              >
                {/* Icon and Version */}
                <div className="service-card__header">
                  <div className="service-card__icon-wrapper">
                    <Icon className="service-card__icon" aria-hidden="true" />
                  </div>
                  <span className="service-card__version" aria-label={`버전 ${service.version}`}>
                    {service.version}
                  </span>
                </div>

                {/* Title */}
                <h3 id={`${service.id}-heading`} className="service-card__title">
                  {service.title}
                </h3>
                <p className="service-card__subtitle">{service.subtitle}</p>

                {/* Tagline */}
                <p className="service-card__tagline">{service.tagline}</p>

                {/* Features */}
                <ul className="service-card__features" role="list" aria-label={`${service.title} 주요 기능`}>
                  {service.features.map((feature, index) => (
                    <li key={index} className="service-card__feature">
                      <Check className="service-card__feature-icon" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <a
                  href={`#${service.id}`}
                  className="service-card__button"
                  aria-label={service.ariaLabel}
                  onClick={(e) => { e.preventDefault(); /* Add routing logic if needed */ }}
                >
                  {service.ctaText}
                  <ChevronRight className="service-card__button-icon" size={16} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
