import React from 'react';
import { Award, ExternalLink, Building2 } from 'lucide-react';

const partners = [
  { name: '롯데호텔', certified: true },
  { name: '롯데이츠', certified: true },
  { name: '신세계백화점', certified: true },
  { name: 'SK텔레콤', certified: true },
  { name: '삼성전자', certified: true },
  { name: 'LG유플러스', certified: true },
  { name: '현대자동차', certified: true },
  { name: '기아자동차', certified: true }
];

export const PartnerSection: React.FC = () => {
  return (
    <section id="partner-section" className="partner-section" aria-labelledby="partner-heading">
      <div className="partner-section__container">
        <div className="partner-section__header">
          <h2 id="partner-heading" className="partner-section__title">
            신뢰받는 파트너
          </h2>
          <p className="partner-section__description">
            대한민국 대표 기업들이 E-TRIBE의 전문성을 신뢰합니다.
          </p>
        </div>

        {/* Achievement Stats */}
        <div className="partner-stats">
          <div className="partner-stats__header">
            <Award className="partner-stats__icon" aria-hidden="true" size={32} />
            <div className="partner-stats__title">인증 획득 실적</div>
          </div>
          <div className="partner-stats__content">
            <div className="partner-stats__number" aria-label="총 150건 이상">150+</div>
            <p className="partner-stats__text">국가 표준 인증마크 획득 지원</p>
          </div>
        </div>

        {/* Partner Grid */}
        <div className="partner-grid">
          {partners.map((partner, index) => (
            <article
              key={index}
              className="partner-card"
              aria-label={`${partner.name} - ${partner.certified ? '인증 획득 완료' : '진행중'}`}
            >
              <div className="partner-card__icon-wrap">
                <Building2 className="partner-card__icon" aria-hidden="true" size={24} />
              </div>
              <h3 className="partner-card__name">{partner.name}</h3>
              {partner.certified && (
                <div className="partner-card__badge">
                  <Award className="partner-card__badge-icon" aria-hidden="true" size={14} />
                  <span>인증 획득</span>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Certification Info */}
        <div className="cert-info">
          <div className="cert-info__container">
            <h3 className="cert-info__title">웹 접근성 품질 인증 마크</h3>

            <div className="cert-info__grid">
              <div className="cert-info__col">
                <h4 className="cert-info__subtitle">인증 절차</h4>
                <ol className="cert-step-list">
                  <li><span className="step-num">1</span> 초기 진단 및 개선 계획 수립</li>
                  <li><span className="step-num">2</span> 접근성 개선 작업 진행</li>
                  <li><span className="step-num">3</span> 자체 검수 및 품질 확인</li>
                  <li><span className="step-num">4</span> 인증 기관 심사 신청 및 지원</li>
                  <li><span className="step-num">5</span> 인증마크 획득 및 유지 관리</li>
                </ol>
              </div>

              <div className="cert-info__col">
                <h4 className="cert-info__subtitle">인증 혜택</h4>
                <ul className="cert-benefit-list">
                  <li><Award className="list-icon" aria-hidden="true" size={16} /> 장애인차별금지법 준수 입증</li>
                  <li><Award className="list-icon" aria-hidden="true" size={16} /> 기업 ESG 평가 점수 향상</li>
                  <li><Award className="list-icon" aria-hidden="true" size={16} /> 공공기관 납품 입찰 가점</li>
                  <li><Award className="list-icon" aria-hidden="true" size={16} /> 브랜드 이미지 및 신뢰도 제고</li>
                  <li><Award className="list-icon" aria-hidden="true" size={16} /> 사용자 접근성 및 편의성 개선</li>
                </ul>
              </div>
            </div>

            <div className="cert-info__action">
              <a
                href="#contact"
                className="cert-info__link"
                aria-label="인증 획득 상담하기"
              >
                인증 획득 상담하기
                <ExternalLink aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
