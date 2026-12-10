"use client";

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import PackageHeaderActions from '@/components/website/package/PackageHeaderActions';

import 'swiper/css';

export default function PackageHeroSwiper({
  packageDetails,
  slides = [],
  siteUrl,
  routeLabel,
  durationDays,
  durationNights,
  heroExcerpt,
}) {
  const validSlides =
    Array.isArray(slides) && slides.length > 0
      ? slides
      : ['/assets/images/noimage.jpg'];

  const hasMultiple = validSlides.length > 1;

  return (
    <section className="dsp-hero" aria-label="Package Banner Gallery">
      {/* Full-Bleed Background Swiper */}
      <div className="dsp-hero-swiper-layer">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={1}
          spaceBetween={0}
          speed={700}
          loop={hasMultiple}
          grabCursor={hasMultiple}
          simulateTouch={hasMultiple}
          allowTouchMove={hasMultiple}
          autoplay={
            hasMultiple
              ? {
                  delay: 4500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
              : false
          }
          className="dsp-hero-swiper"
        >
          {validSlides.map((src, idx) => (
            <SwiperSlide key={`${src}-${idx}`}>
              <div className="dsp-hero-slide-media">
                <img
                  src={src}
                  alt=""
                  aria-hidden="true"
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  draggable={false}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/assets/images/noimage.jpg';
                  }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Subtle Dark Gradient Scrim Overlay */}
      <div className="dsp-hero-scrim" aria-hidden="true" />

      {/* Foreground Content */}
      <div className="container dsp-hero-inner">
        {/* Top Action Bar: Download PDF, Save, Share */}
        <div className="dsp-hero-top-actions">
          <PackageHeaderActions packageDetails={packageDetails} siteUrl={siteUrl} />
        </div>

        {/* Bottom Hero Copy & Stats */}
        <div className="row align-items-end g-3">
          <div className="col-lg-9">
            <span className="dsp-hero-badge">
              {packageDetails?.package_type_name || 'Holiday Package'}
            </span>

            <h1 className="dsp-hero-title">{packageDetails?.title}</h1>

            <p className="dsp-hero-subtitle d-none d-md-block">{heroExcerpt}</p>

            <div className="dsp-hero-stats">
              <div className="dsp-hero-stat-pill">
                <i className="fa-regular fa-calendar-days"></i>
                <span>
                  {durationDays} Days / {durationNights} Nights
                </span>
              </div>
              <div className="dsp-hero-stat-pill">
                <i className="fa-solid fa-location-dot"></i>
                <span>{routeLabel}</span>
              </div>
              <div className="dsp-hero-stat-pill">
                <i className="fa-solid fa-users"></i>
                <span>{packageDetails?.package_type_name || 'Customizable Tour'}</span>
              </div>
              <div className="dsp-hero-stat-pill">
                <i className="fa-solid fa-star"></i>
                <span>4.9/5 (340+ Reviews)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
