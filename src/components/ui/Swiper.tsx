"use client";

import { theme } from "@/theme/tokens";
import { ReactNode, useCallback, useEffect, useState } from "react";

const { colors } = theme;

const SLIDE_DURATION_MS = 600;
const IMAGE_ZOOM_DURATION_S = 8;

export interface SwiperSlide {
  /** 배경 이미지 URL (예: Unsplash) */
  imageUrl: string;
  /** 선택: 슬라이드 위 오버레이 컬러 */
  overlay?: string;
  /** 선택: 슬라이드 안에 넣을 콘텐츠 */
  children?: ReactNode;
}

interface SwiperProps {
  slides: SwiperSlide[];
  height?: string;
  /** 자동 재생 간격(ms), 0이면 비활성 */
  autoplayInterval?: number;
  /** 화살표 표시 */
  showArrows?: boolean;
  /** 인디케이터(닷) 표시 */
  showDots?: boolean;
}

export function Swiper({
  slides,
  height = "100vh",
  autoplayInterval = 5000,
  showArrows = true,
  showDots = true,
}: SwiperProps) {
  const [index, setIndex] = useState(0);
  const total = slides.length;

  const goTo = useCallback(
    (delta: number) => {
      setIndex((prev) => {
        let next = prev + delta;
        if (next < 0) next = total - 1;
        if (next >= total) next = 0;
        return next;
      });
    },
    [total]
  );

  const goToSlide = useCallback((i: number) => setIndex(Math.max(0, Math.min(i, total - 1))), [total]);

  useEffect(() => {
    if (autoplayInterval <= 0 || total <= 1) return;
    const id = setInterval(() => goTo(1), autoplayInterval);
    return () => clearInterval(id);
  }, [autoplayInterval, total, goTo]);

  if (total === 0) return null;

  const trackTranslateX = -(index * (100 / total));

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        height,
        overflow: "hidden",
      }}
    >
      {/* 슬라이드 트랙: 좌우 이동 트랜지션 */}
      <div
        style={{
          display: "flex",
          width: `${total * 100}%`,
          height: "100%",
          transform: `translateX(${trackTranslateX}%)`,
          transition: `transform ${SLIDE_DURATION_MS}ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`,
        }}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            style={{
              flex: `0 0 ${100 / total}%`,
              width: `${100 / total}%`,
              height: "100%",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* 배경 이미지: 현재 슬라이드일 때만 확대 애니메이션 */}
            <div
              style={{
                position: "absolute",
                inset: "-5%",
                backgroundImage: `url(${slide.imageUrl})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                animation:
                  index === i
                    ? `swiper-image-zoom ${IMAGE_ZOOM_DURATION_S}s ease-out forwards`
                    : "none",
              }}
            />
            {/* 오버레이 */}
            {slide.overlay != null && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundColor: slide.overlay,
                }}
              />
            )}
            {/* 콘텐츠 */}
            {slide.children != null && (
              <div
                style={{
                  position: "relative",
                  zIndex: 1,
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {slide.children}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 이전 버튼 */}
      {showArrows && total > 1 && (
        <button
          type="button"
          aria-label="이전 슬라이드"
          onClick={() => goTo(-1)}
          style={{
            position: "absolute",
            left: theme.spacing[24],
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 2,
            width: 48,
            height: 48,
            borderRadius: "50%",
            border: "none",
            backgroundColor: "rgba(0,0,0,0.4)",
            color: colors.neutral.white,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.25rem",
          }}
        >
          ‹
        </button>
      )}

      {/* 다음 버튼 */}
      {showArrows && total > 1 && (
        <button
          type="button"
          aria-label="다음 슬라이드"
          onClick={() => goTo(1)}
          style={{
            position: "absolute",
            right: theme.spacing[24],
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 2,
            width: 48,
            height: 48,
            borderRadius: "50%",
            border: "none",
            backgroundColor: "rgba(0,0,0,0.4)",
            color: colors.neutral.white,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.25rem",
          }}
        >
          ›
        </button>
      )}

      {/* 인디케이터 닷 */}
      {showDots && total > 1 && (
        <div
          style={{
            position: "absolute",
            bottom: theme.spacing[24],
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 2,
            display: "flex",
            gap: theme.spacing[8],
          }}
        >
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`슬라이드 ${i + 1}`}
              onClick={() => goToSlide(i)}
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                border: "none",
                backgroundColor: i === index ? colors.neutral.white : "rgba(255,255,255,0.5)",
                cursor: "pointer",
                padding: 0,
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
}
