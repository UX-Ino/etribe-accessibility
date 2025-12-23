import React from 'react';
import { Swiper } from '../../components';
import { ComponentViewer } from '../ComponentViewer';

export const SwiperGuide: React.FC = () => {
  const basicSlides = [
    <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '4rem', color: 'white', textAlign: 'center' }}>
      <h2>슬라이드 1</h2>
      <p>첫 번째 슬라이드입니다</p>
    </div>,
    <div style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', padding: '4rem', color: 'white', textAlign: 'center' }}>
      <h2>슬라이드 2</h2>
      <p>두 번째 슬라이드입니다</p>
    </div>,
    <div style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', padding: '4rem', color: 'white', textAlign: 'center' }}>
      <h2>슬라이드 3</h2>
      <p>세 번째 슬라이드입니다</p>
    </div>,
  ];

  const imageSlides = [
    <div style={{ background: '#f3f4f6', padding: '3rem', textAlign: 'center' }}>
      <div style={{ width: '200px', height: '200px', margin: '0 auto', background: '#e5e7eb', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: '3rem' }}>🖼️</span>
      </div>
      <h3 style={{ marginTop: '1rem' }}>이미지 1</h3>
    </div>,
    <div style={{ background: '#f3f4f6', padding: '3rem', textAlign: 'center' }}>
      <div style={{ width: '200px', height: '200px', margin: '0 auto', background: '#e5e7eb', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: '3rem' }}>📷</span>
      </div>
      <h3 style={{ marginTop: '1rem' }}>이미지 2</h3>
    </div>,
    <div style={{ background: '#f3f4f6', padding: '3rem', textAlign: 'center' }}>
      <div style={{ width: '200px', height: '200px', margin: '0 auto', background: '#e5e7eb', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: '3rem' }}>🎨</span>
      </div>
      <h3 style={{ marginTop: '1rem' }}>이미지 3</h3>
    </div>,
  ];

  const productSlides = [
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <div style={{ width: '250px', height: '250px', margin: '0 auto', background: '#eff6ff', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
        <span style={{ fontSize: '4rem' }}>💻</span>
      </div>
      <h3>노트북</h3>
      <p style={{ color: '#6b7280' }}>고성능 프리미엄 노트북</p>
      <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#3b82f6' }}>₩1,200,000</p>
    </div>,
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <div style={{ width: '250px', height: '250px', margin: '0 auto', background: '#f0fdf4', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
        <span style={{ fontSize: '4rem' }}>⌨️</span>
      </div>
      <h3>기계식 키보드</h3>
      <p style={{ color: '#6b7280' }}>RGB 백라이트 키보드</p>
      <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981' }}>₩150,000</p>
    </div>,
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <div style={{ width: '250px', height: '250px', margin: '0 auto', background: '#fef3c7', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
        <span style={{ fontSize: '4rem' }}>🖱️</span>
      </div>
      <h3>게이밍 마우스</h3>
      <p style={{ color: '#6b7280' }}>무선 고감도 마우스</p>
      <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#f59e0b' }}>₩80,000</p>
    </div>,
  ];

  return (
    <div className="guide-page">
      <h1>Swiper 컴포넌트</h1>
      <p className="guide-intro">
        이미지나 콘텐츠를 슬라이드 형태로 표시하는 스와이퍼(캐러셀) 컴포넌트입니다. Swiper.js 라이브러리를 기반으로 구현되었습니다.
      </p>


      <section className="guide-section">
        <h2>사용 가이드</h2>
        <ul>
          <li><strong>자동 재생</strong>: options에 <code>{`{ autoplay: { delay: 3000 } }`}</code>를 전달하여 자동 재생 가능</li>
          <li><strong>루프</strong>: 기본적으로 loop가 활성화되어 있어 마지막 슬라이드에서 첫 슬라이드로 순환합니다</li>
          <li><strong>네비게이션</strong>: 좌우 화살표 버튼으로 슬라이드를 이동할 수 있습니다</li>
          <li><strong>페이지네이션</strong>: 하단의 점을 클릭하여 특정 슬라이드로 이동할 수 있습니다</li>
          <li><strong>터치/스와이프</strong>: 모바일에서 터치 제스처로 슬라이드를 넘길 수 있습니다</li>
        </ul>
      </section>

      {/* Props API */}
      <section className="guide-section">
        <h2>Props API</h2>
        <table className="props-table">
          <thead>
            <tr>
              <th>Prop</th>
              <th>Type</th>
              <th>Default</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>slides</code></td>
              <td>ReactNode[]</td>
              <td>-</td>
              <td>슬라이드 콘텐츠 배열 (필수)</td>
            </tr>
            <tr>
              <td><code>options</code></td>
              <td>object</td>
              <td>-</td>
              <td>Swiper.js 추가 옵션</td>
            </tr>
            <tr>
              <td><code>className</code></td>
              <td>string</td>
              <td>-</td>
              <td>추가 CSS 클래스</td>
            </tr>
          </tbody>
        </table>
      </section>

      <ComponentViewer
        title="기본 사용법"
        description="slides 배열을 전달하여 스와이퍼를 생성합니다. 좌우 화살표와 하단 페이지네이션이 자동으로 표시됩니다."
        component={
          <Swiper slides={basicSlides} />
        }
        code={`const slides = [
  <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '4rem', color: 'white', textAlign: 'center' }}>
    <h2>슬라이드 1</h2>
    <p>첫 번째 슬라이드입니다</p>
  </div>,
  <div style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', padding: '4rem', color: 'white', textAlign: 'center' }}>
    <h2>슬라이드 2</h2>
    <p>두 번째 슬라이드입니다</p>
  </div>,
  <div style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', padding: '4rem', color: 'white', textAlign: 'center' }}>
    <h2>슬라이드 3</h2>
    <p>세 번째 슬라이드입니다</p>
  </div>,
];

<Swiper slides={slides} />`}
      />

      <ComponentViewer
        title="이미지 갤러리"
        description="이미지를 슬라이드로 표시하는 예제입니다."
        component={
          <Swiper slides={imageSlides} />
        }
        code={`const imageSlides = [
  <div style={{ padding: '3rem', textAlign: 'center' }}>
    <img src="/image1.jpg" alt="이미지 1" />
    <h3>이미지 1</h3>
  </div>,
  <div style={{ padding: '3rem', textAlign: 'center' }}>
    <img src="/image2.jpg" alt="이미지 2" />
    <h3>이미지 2</h3>
  </div>,
  <div style={{ padding: '3rem', textAlign: 'center' }}>
    <img src="/image3.jpg" alt="이미지 3" />
    <h3>이미지 3</h3>
  </div>,
];

<Swiper slides={imageSlides} />`}
      />

      <ComponentViewer
        title="실용 예제 - 상품 슬라이더"
        description="상품을 슬라이드로 표시하는 실제 사용 사례입니다."
        component={
          <Swiper slides={productSlides} />
        }
        code={`const productSlides = [
  <div style={{ padding: '2rem', textAlign: 'center' }}>
    <div style={{ width: '250px', height: '250px', margin: '0 auto' }}>
      <img src="/laptop.jpg" alt="노트북" />
    </div>
    <h3>노트북</h3>
    <p>고성능 프리미엄 노트북</p>
    <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>₩1,200,000</p>
  </div>,
  <div style={{ padding: '2rem', textAlign: 'center' }}>
    <div style={{ width: '250px', height: '250px', margin: '0 auto' }}>
      <img src="/keyboard.jpg" alt="키보드" />
    </div>
    <h3>기계식 키보드</h3>
    <p>RGB 백라이트 키보드</p>
    <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>₩150,000</p>
  </div>,
];

<Swiper slides={productSlides} />`}
      />


      <section className="guide-section">
        <h2>고급 옵션</h2>
        <div>
          <pre>
            {`// 여러 슬라이드 동시 표시
<Swiper
  slides={slides}
  options={{
    slidesPerView: 3,
    spaceBetween: 20,
    loop: true,
  }}
/>

// 자동 재생
<Swiper
  slides={slides}
  options={{
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
  }}
/>

// 반응형 설정
<Swiper
  slides={slides}
  options={{
    breakpoints: {
      640: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
  }}
/>`}
          </pre>
        </div>
      </section>
    </div>
  );
};
