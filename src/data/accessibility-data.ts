/**
 * 웹 접근성 랜딩 페이지 데이터
 */

export interface ServiceModel {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  icon: string;
}

export interface ChecklistItem {
  id: string;
  principle: '인식의 용이성' | '운용의 용이성' | '이해의 용이성' | '견고성';
  guideline: string;
  description: string;
  wcagReference: string;
}

export interface CodeExample {
  before: string;
  after: string;
  description: string;
}

export interface ReportItem {
  id: number;
  page: string;
  violation: string;
  issue: string;
  remediation: string;
  impact: 'critical' | 'serious' | 'moderate' | 'minor';
}

// 4가지 서비스 모델
export const serviceModels: ServiceModel[] = [
  {
    id: 'total-care',
    title: 'Total Care',
    subtitle: '마크 획득 전 과정 대행',
    description: '웹 접근성 인증 마크 획득을 목표로 하는 전체 프로세스를 대행합니다.',
    features: [
      '전문가 수동 검수',
      '개발 가이드 제공',
      '재검수 및 인증 신청 지원',
      '인증 마크 획득 보장',
    ],
    icon: '🏆',
  },
  {
    id: 'subscription',
    title: 'Subscription',
    subtitle: '정기 접근성 체크',
    description: '분기별 또는 반기별로 웹사이트의 접근성 건전성을 체크하고 리포트를 발송합니다.',
    features: [
      '정기적인 자동 검수',
      '접근성 건전성 리포트',
      '트렌드 분석 및 개선 제안',
      '우선순위별 이슈 분류',
    ],
    icon: '📊',
  },
  {
    id: 'mini-version',
    title: 'Mini Version',
    subtitle: 'ESG 경영 핵심 페이지 개선',
    description: '핵심 페이지 5~10개를 집중적으로 개선하여 ESG 경영 목표를 달성합니다.',
    features: [
      '핵심 페이지 선별 컨설팅',
      '집중 개선 작업',
      '빠른 개선 효과',
      '비용 효율적',
    ],
    icon: '🎯',
  },
  {
    id: 'consulting',
    title: 'Consulting',
    subtitle: '진단 리포트 및 교육',
    description: '정밀 진단 리포트를 제공하고 개발자 대상 웹 접근성 교육 컨설팅을 진행합니다.',
    features: [
      '상세 진단 리포트',
      '개발자 교육 프로그램',
      '가이드라인 문서 제공',
      '지속적인 기술 지원',
    ],
    icon: '📚',
  },
];

// 24개 검사 항목 (4대 원칙)
export const checklistItems: ChecklistItem[] = [
  // 인식의 용이성 (Perceivable)
  {
    id: '1.1.1',
    principle: '인식의 용이성',
    guideline: '적절한 대체 텍스트 제공',
    description: '텍스트 아닌 콘텐츠는 그 의미나 용도를 이해할 수 있도록 대체 텍스트를 제공해야 한다.',
    wcagReference: 'WCAG 1.1.1',
  },
  {
    id: '1.2.1',
    principle: '인식의 용이성',
    guideline: '자막 제공',
    description: '멀티미디어 콘텐츠에는 자막, 대본 또는 수화를 제공해야 한다.',
    wcagReference: 'WCAG 1.2.1',
  },
  {
    id: '1.3.1',
    principle: '인식의 용이성',
    guideline: '색에 무관한 콘텐츠 인식',
    description: '콘텐츠는 색에 관계없이 인식될 수 있어야 한다.',
    wcagReference: 'WCAG 1.4.1',
  },
  {
    id: '1.3.2',
    principle: '인식의 용이성',
    guideline: '명확한 지시사항 제공',
    description: '지시사항은 모양, 크기, 위치, 방향, 색, 소리 등에 관계없이 인식될 수 있어야 한다.',
    wcagReference: 'WCAG 1.3.3',
  },
  {
    id: '1.3.3',
    principle: '인식의 용이성',
    guideline: '텍스트 콘텐츠의 명도 대비',
    description: '텍스트 콘텐츠와 배경 간의 명도 대비는 4.5:1 이상이어야 한다.',
    wcagReference: 'WCAG 1.4.3',
  },
  {
    id: '1.3.4',
    principle: '인식의 용이성',
    guideline: '자동 재생 금지',
    description: '자동으로 소리가 재생되지 않아야 한다.',
    wcagReference: 'WCAG 1.4.2',
  },
  {
    id: '1.3.5',
    principle: '인식의 용이성',
    guideline: '콘텐츠 간의 구분',
    description: '이웃한 콘텐츠는 구별될 수 있어야 한다.',
    wcagReference: 'WCAG 1.3.1',
  },

  // 운용의 용이성 (Operable)
  {
    id: '2.1.1',
    principle: '운용의 용이성',
    guideline: '키보드 사용 보장',
    description: '모든 기능은 키보드만으로도 사용할 수 있어야 한다.',
    wcagReference: 'WCAG 2.1.1',
  },
  {
    id: '2.1.2',
    principle: '운용의 용이성',
    guideline: '초점 이동',
    description: '키보드에 의한 초점은 논리적으로 이동해야 하며 시각적으로 구별할 수 있어야 한다.',
    wcagReference: 'WCAG 2.4.3',
  },
  {
    id: '2.2.1',
    principle: '운용의 용이성',
    guideline: '조절 가능한 응답시간',
    description: '시간제한이 있는 콘텐츠는 응답시간을 조절할 수 있어야 한다.',
    wcagReference: 'WCAG 2.2.1',
  },
  {
    id: '2.2.2',
    principle: '운용의 용이성',
    guideline: '정지 기능 제공',
    description: '자동으로 변경되는 콘텐츠는 움직임을 제어할 수 있어야 한다.',
    wcagReference: 'WCAG 2.2.2',
  },
  {
    id: '2.3.1',
    principle: '운용의 용이성',
    guideline: '깜빡임과 번쩍임 사용 제한',
    description: '초당 3~50회 주기로 깜빡이거나 번쩍이는 콘텐츠를 제공하지 않아야 한다.',
    wcagReference: 'WCAG 2.3.1',
  },
  {
    id: '2.4.1',
    principle: '운용의 용이성',
    guideline: '반복 영역 건너뛰기',
    description: '콘텐츠의 반복되는 영역은 건너뛸 수 있어야 한다.',
    wcagReference: 'WCAG 2.4.1',
  },
  {
    id: '2.4.2',
    principle: '운용의 용이성',
    guideline: '제목 제공',
    description: '페이지, 프레임, 콘텐츠 블록에는 적절한 제목을 제공해야 한다.',
    wcagReference: 'WCAG 2.4.2',
  },
  {
    id: '2.4.3',
    principle: '운용의 용이성',
    guideline: '적절한 링크 텍스트',
    description: '링크 텍스트는 용도나 목적을 이해할 수 있도록 제공해야 한다.',
    wcagReference: 'WCAG 2.4.4',
  },

  // 이해의 용이성 (Understandable)
  {
    id: '3.1.1',
    principle: '이해의 용이성',
    guideline: '기본 언어 표시',
    description: '주로 사용하는 언어를 명시해야 한다.',
    wcagReference: 'WCAG 3.1.1',
  },
  {
    id: '3.2.1',
    principle: '이해의 용이성',
    guideline: '사용자 요구에 따른 실행',
    description: '사용자가 의도하지 않은 기능이 실행되지 않아야 한다.',
    wcagReference: 'WCAG 3.2.1',
  },
  {
    id: '3.3.1',
    principle: '이해의 용이성',
    guideline: '콘텐츠의 선형 구조',
    description: '콘텐츠는 논리적인 순서로 제공되어야 한다.',
    wcagReference: 'WCAG 1.3.2',
  },
  {
    id: '3.3.2',
    principle: '이해의 용이성',
    guideline: '표의 구성',
    description: '표는 이해하기 쉽게 구성해야 한다.',
    wcagReference: 'WCAG 1.3.1',
  },
  {
    id: '3.4.1',
    principle: '이해의 용이성',
    guideline: '레이블 제공',
    description: '사용자 입력에는 대응하는 레이블을 제공해야 한다.',
    wcagReference: 'WCAG 3.3.2',
  },
  {
    id: '3.4.2',
    principle: '이해의 용이성',
    guideline: '오류 정정',
    description: '입력 오류를 정정할 수 있는 방법을 제공해야 한다.',
    wcagReference: 'WCAG 3.3.1',
  },

  // 견고성 (Robust)
  {
    id: '4.1.1',
    principle: '견고성',
    guideline: '마크업 오류 방지',
    description: '마크업 언어의 요소는 열고 닫음, 중첩 관계 및 속성 선언에 오류가 없어야 한다.',
    wcagReference: 'WCAG 4.1.1',
  },
  {
    id: '4.2.1',
    principle: '견고성',
    guideline: '웹 애플리케이션 접근성 준수',
    description: '웹 애플리케이션은 접근성이 있어야 한다.',
    wcagReference: 'WCAG 4.1.2',
  },
  {
    id: '4.2.2',
    principle: '견고성',
    guideline: '반응형 웹',
    description: '콘텐츠는 다양한 디바이스에서 접근할 수 있어야 한다.',
    wcagReference: 'Extension',
  },
];

// Before/After 코드 샘플
export const codeExamples: CodeExample[] = [
  {
    before: `<!-- 접근성 문제가 있는 코드 -->
<div class="button" onclick="submit()">
  제출
</div>

<img src="logo.png">`,
    after: `<!-- 접근성이 개선된 코드 -->
<button 
  type="submit" 
  onclick="submit()"
  aria-label="폼 제출"
>
  제출
</button>

<img 
  src="logo.png" 
  alt="회사 로고"
>`,
    description: '시맨틱 태그 사용 및 대체 텍스트 제공',
  },
  {
    before: `<!-- 접근성 문제가 있는 코드 -->
<div class="modal">
  <h2>알림</h2>
  <p>내용...</p>
  <span onclick="close()">X</span>
</div>`,
    after: `<!-- 접근성이 개선된 코드 -->
<div 
  class="modal" 
  role="dialog" 
  aria-modal="true"
  aria-labelledby="modal-title"
>
  <h2 id="modal-title">알림</h2>
  <p>내용...</p>
  <button 
    onclick="close()" 
    aria-label="모달 닫기"
  >
    <span aria-hidden="true">X</span>
  </button>
</div>`,
    description: 'ARIA 속성을 활용한 모달 접근성 개선',
  },
];

// 진단 리포트 샘플
export const reportSamples: ReportItem[] = [
  {
    id: 1,
    page: '메인 페이지',
    violation: '1.1.1 대체 텍스트',
    issue: '로고 이미지에 alt 속성이 누락되어 있습니다.',
    remediation: '<img> 요소에 alt="회사명 로고" 속성을 추가해야 합니다.',
    impact: 'critical',
  },
  {
    id: 2,
    page: '상품 목록',
    violation: '2.1.1 키보드 사용',
    issue: '상품 필터가 마우스로만 조작 가능합니다.',
    remediation: '필터 버튼에 tabindex="0"을 추가하고 키보드 이벤트 핸들러를 구현해야 합니다.',
    impact: 'serious',
  },
  {
    id: 3,
    page: '로그인',
    violation: '3.4.1 레이블 제공',
    issue: '입력 필드에 연결된 <label>이 없습니다.',
    remediation: '<input>에 id를 부여하고 <label for="id">를 연결해야 합니다.',
    impact: 'serious',
  },
  {
    id: 4,
    page: '공지사항',
    violation: '1.3.3 명도 대비',
    issue: '본문 텍스트의 명도 대비가 3.2:1로 기준 미달입니다.',
    remediation: '텍스트 색상을 #555에서 #333으로 변경하여 4.5:1 이상 확보해야 합니다.',
    impact: 'moderate',
  },
  {
    id: 5,
    page: '푸터',
    violation: '2.4.3 링크 텍스트',
    issue: '링크 텍스트가 "더보기"로 모호합니다.',
    remediation: '"회사 소개 더보기"와 같이 구체적인 텍스트로 변경해야 합니다.',
    impact: 'minor',
  },
];
