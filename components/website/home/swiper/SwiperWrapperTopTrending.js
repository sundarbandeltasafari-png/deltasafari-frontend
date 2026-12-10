"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import { usePathname } from 'next/navigation'; // Import this

// Import all necessary CSS
import 'swiper/css';
import 'swiper/css/pagination'; // Must include if using Pagination module
import 'swiper/css/autoplay';

import { Autoplay, Pagination } from 'swiper/modules';
import PackageCard from './PackageCardTopTrending';

function SwiperWrapperTopTrending({ data }) {
    const pathname = usePathname();

    return (
        <Swiper
            // Forces re-initialization on page change to prevent "stuck" sliders
            key={pathname}

            // Modules must be defined here
            modules={[Autoplay]}

            // Settings matching Best Holiday Packages slider
            slidesPerView={5}
            speed={1500}
            spaceBetween={24}
            loop={data?.length > 4}

            // Autoplay Configuration
            autoplay={false}
            
            // Responsive Breakpoints matching Best Holiday Packages
            breakpoints={{
                0: {
                    slidesPerView: 1.3,
                    spaceBetween: 14,
                },
                430: {
                    slidesPerView: 1.45,
                    spaceBetween: 16,
                },
                576: {
                    slidesPerView: 2.2,
                    spaceBetween: 16,
                },
                768: {
                    slidesPerView: 3,
                    spaceBetween: 18,
                },
                992: {
                    slidesPerView: 4,
                    spaceBetween: 20,
                },
                1400: {
                    slidesPerView: 4,
                    spaceBetween: 24,
                },
            }}

            // Fix for Next.js navigation issues
            observer={true}
            observeParents={true}
            className="home1-trip-slider"
            observeSlideChildren={true}
        >
            {data?.map((pkg, index) => (
                <SwiperSlide key={index}>
                    <PackageCard pkg={pkg} />
                </SwiperSlide>
            ))}
        </Swiper>
    )
}

export default SwiperWrapperTopTrending;