import React from 'react';
// Import Swiper and modules
import Swiper from 'swiper/bundle';
// Import Swiper styles
// @ts-ignore
import 'swiper/css/bundle';

export type SwiperProps = {
  slides: React.ReactNode[];
  options?: Record<string, any>;
  className?: string;
};

export default function SwiperComponent({ slides, options, className = '' }: SwiperProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const instRef = React.useRef<Swiper | null>(null);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Initialize Swiper
    instRef.current = new Swiper(el, {
      slidesPerView: 1,
      loop: true,
      pagination: { el: el.querySelector('.swiper-pagination') as HTMLElement, clickable: true },
      navigation: {
        nextEl: el.querySelector('.swiper-button-next') as HTMLElement,
        prevEl: el.querySelector('.swiper-button-prev') as HTMLElement,
      },
      ...options,
    });
    return () => {
      try {
        instRef.current?.destroy?.(true, true);
      } catch (_) { }
      instRef.current = null;
    };
  }, [options]);

  return (
    <div className={["component-swiper", className].filter(Boolean).join(' ')}>
      <div ref={containerRef} className="swiper-container">
        <div className="swiper-wrapper">
          {slides.map((s, i) => (
            <div className="swiper-slide" key={i}>
              {s}
            </div>
          ))}
        </div>
        <div className="swiper-pagination" />
        <div className="swiper-button-prev" />
        <div className="swiper-button-next" />
      </div>
    </div>
  );
}
