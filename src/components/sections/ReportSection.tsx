import React, { useState } from 'react';
import { reportSamples } from '../../data/accessibility-data';
import { AccessibleModal } from '../AccessibleModal/AccessibleModal';

/**
 * Report Section Component
 * 진단 리포트 샘플을 모달로 보여주는 섹션
 */
export const ReportSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getImpactLabel = (impact: string): string => {
    const labels: Record<string, string> = {
      critical: '치명적',
      serious: '심각',
      moderate: '보통',
      minor: '경미',
    };
    return labels[impact] || impact;
  };

  return (
    <section className="report-section" aria-labelledby="report-title">
      <div className="report-section__container">
        <h2 id="report-title" className="report-section__title">
          전문가 수동 검수 리포트
        </h2>
        <p className="report-section__subtitle">
          자동화 도구로는 찾을 수 없는 문제까지 전문가가 직접 확인합니다
        </p>

        <div className="report-section__content">
          <div className="report-section__features">
            <div className="report-feature">
              <span className="report-feature__icon" aria-hidden="true">📋</span>
              <h3 className="report-feature__title">상세한 문제 분석</h3>
              <p className="report-feature__description">
                위반 항목, 발생 위치, 영향도를 명확하게 분석합니다
              </p>
            </div>
            <div className="report-feature">
              <span className="report-feature__icon" aria-hidden="true">💡</span>
              <h3 className="report-feature__title">구체적인 해결 방안</h3>
              <p className="report-feature__description">
                개발자가 바로 적용할 수 있는 코드 수준의 해결책을 제시합니다
              </p>
            </div>
            <div className="report-feature">
              <span className="report-feature__icon" aria-hidden="true">🎯</span>
              <h3 className="report-feature__title">우선순위 분류</h3>
              <p className="report-feature__description">
                영향도에 따라 치명적/심각/보통/경미 등급으로 분류합니다
              </p>
            </div>
          </div>

          <button
            className="report-section__button"
            onClick={() => setIsModalOpen(true)}
            aria-label="리포트 샘플 보기"
          >
            리포트 샘플 보기
          </button>
        </div>
      </div>

      {/* 리포트 샘플 모달 */}
      <AccessibleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="진단 리포트 샘플"
        className="report-modal"
      >
        <div className="report-table-container">
          <table className="report-table">
            <caption className="visually-hidden">
              웹 접근성 진단 리포트 샘플 - 5개 항목
            </caption>
            <thead>
              <tr>
                <th scope="col">페이지</th>
                <th scope="col">위반 항목</th>
                <th scope="col">문제점 (Issue)</th>
                <th scope="col">해결 방안 (Remediation)</th>
                <th scope="col">영향도</th>
              </tr>
            </thead>
            <tbody>
              {reportSamples.map((item) => (
                <tr key={item.id}>
                  <td data-label="페이지">{item.page}</td>
                  <td data-label="위반 항목">{item.violation}</td>
                  <td data-label="문제점">{item.issue}</td>
                  <td data-label="해결 방안">{item.remediation}</td>
                  <td data-label="영향도">
                    <span className={`report-impact report-impact--${item.impact}`}>
                      {getImpactLabel(item.impact)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="report-modal__note">
          * 실제 리포트는 더 상세한 정보와 스크린샷을 포함합니다.
        </p>
      </AccessibleModal>
    </section>
  );
};
