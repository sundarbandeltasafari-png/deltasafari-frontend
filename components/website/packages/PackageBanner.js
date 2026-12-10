"use client";
import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Thumbs, EffectFade } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';
import 'swiper/css/effect-fade';

function PackageBanner({ packageDetails }) {
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const rawAssets = Array.isArray(packageDetails?.assets) ? packageDetails.assets.filter((a) => a?.path) : [];

    if (rawAssets.length === 0) return null;

    const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || '';
    const resolveAssetSrc = (path) => {
        if (!path) return '/assets/images/noimage.jpg';
        if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('/')) {
            return path;
        }
        return `${serverUrl}${path.replace(/\\/g, '/')}`;
    };

    return (
        <section id="gallery" className="dsp-card dsp-section-anchor p-3">
            <div className="position-relative">
                <Swiper
                    style={{
                        '--swiper-navigation-color': '#ffffff',
                        '--swiper-pagination-color': '#0066cc',
                        borderRadius: '14px',
                        overflow: 'hidden',
                    }}
                    effect="fade"
                    loop={rawAssets.length > 4}
                    spaceBetween={10}
                    navigation={rawAssets.length > 1}
                    pagination={rawAssets.length > 1 ? { clickable: true } : false}
                    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                    thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                    modules={[Navigation, Pagination, Thumbs, EffectFade]}
                    className="main-gallery-slider"
                >
                    {rawAssets.map((asset, i) => (
                        <SwiperSlide key={i}>
                            <img
                                src={resolveAssetSrc(asset.path)}
                                alt={`${packageDetails?.title || 'Delta Safari Holiday Package'} - Photo ${i + 1}`}
                                className="package-main-gallery-img"
                                onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.src = '/assets/images/noimage.jpg';
                                }}
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>

                {rawAssets.length > 1 && (
                    <span
                        className="position-absolute top-0 end-0 m-3 px-3 py-1 rounded-pill text-white fw-semibold"
                        style={{
                            zIndex: 10,
                            background: 'rgba(11, 29, 58, 0.78)',
                            backdropFilter: 'blur(6px)',
                            fontSize: '12.5px',
                        }}
                    >
                        {activeIndex + 1} / {rawAssets.length} Photos
                    </span>
                )}
            </div>

            {rawAssets.length > 1 && (
                <div className="mt-2.5">
                    <Swiper
                        onSwiper={setThumbsSwiper}
                        loop={rawAssets.length > 4}
                        spaceBetween={10}
                        slidesPerView={Math.min(rawAssets.length, 5)}
                        freeMode={true}
                        watchSlidesProgress={true}
                        modules={[Navigation, Thumbs]}
                        className="thumbs-gallery-selector"
                    >
                        {rawAssets.map((asset, i) => (
                            <SwiperSlide
                                key={i}
                                style={{ borderRadius: '10px', overflow: 'hidden', cursor: 'pointer' }}
                            >
                                <img
                                    src={resolveAssetSrc(asset.path)}
                                    alt={`${packageDetails?.title || 'Delta Safari Holiday Package'} - Thumbnail ${i + 1}`}
                                    className="gofly-thumb-image package-thumb-gallery-img"
                                    onError={(e) => {
                                        e.currentTarget.onerror = null;
                                        e.currentTarget.src = '/assets/images/noimage.jpg';
                                    }}
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            )}

            <style jsx global>{`
                .package-main-gallery-img {
                    width: 100%;
                    height: 410px;
                    object-fit: cover;
                    display: block;
                    transition: height 0.3s ease;
                }
                .package-thumb-gallery-img {
                    width: 100%;
                    height: 80px;
                    object-fit: cover;
                    border: 2.5px solid transparent;
                    border-radius: 10px;
                    opacity: 0.72;
                    transition: opacity 0.2s ease, border-color 0.2s ease;
                }
                .thumbs-gallery-selector .swiper-slide-thumb-active .package-thumb-gallery-img {
                    border-color: #0066cc;
                    opacity: 1;
                }
                @media (max-width: 768px) {
                    .package-main-gallery-img {
                        height: 245px !important;
                    }
                    .package-thumb-gallery-img {
                        height: 60px !important;
                    }
                }
            `}</style>
        </section>
    );
}

export default PackageBanner;
