"use client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { getSearchUrl } from "@/routes/packageRoutes";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

function getFormattedDateOffset(daysOffset = 0) {
    const date = new Date();
    date.setDate(date.getDate() + daysOffset);
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
}

function HomeBanner() {
    const router = useRouter();
    const swiperRef = useRef(null);
    const dropdownRef = useRef(null);
    const dateInputRef = useRef(null);

    const [activeSlide, setActiveSlide] = useState(0);

    // Search Box State
    const [searchText, setSearchText] = useState("");
    const [travelDate, setTravelDate] = useState("");
    const [minDate, setMinDate] = useState("");
    const [duration, setDuration] = useState("");

    // Live Autocomplete State
    const [searchResults, setSearchResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    // Initialize default preferred date on client to avoid hydration mismatch
    useEffect(() => {
        setMinDate(getFormattedDateOffset(0));
        setTravelDate(getFormattedDateOffset(3));
    }, []);

    // Debounced live search API call
    useEffect(() => {
        if (!searchText || searchText.trim().length < 2) {
            setSearchResults(null);
            setIsOpen(false);
            return;
        }

        const timer = setTimeout(() => {
            setLoading(true);
            axios
                .post(getSearchUrl, { search: searchText.trim() })
                .then((res) => {
                    if (res.data?.status) {
                        setSearchResults(res.data);
                        setIsOpen(true);
                    } else {
                        setSearchResults(null);
                    }
                })
                .catch(() => {
                    axios
                        .get(`${getSearchUrl}?search=${encodeURIComponent(searchText.trim())}`)
                        .then((res) => {
                            if (res.data?.status) {
                                setSearchResults(res.data);
                                setIsOpen(true);
                            }
                        })
                        .catch(() => setSearchResults(null));
                })
                .finally(() => setLoading(false));
        }, 300);

        return () => clearTimeout(timer);
    }, [searchText]);

    // Close autocomplete dropdown on outside click
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const sliderData = [
        {
            id: 1,
            image: "/assets/images/homebanner/banner1.png",
            title: "Plan your perfect vacation!",
            description:
                "Explore Sundarban wildlife safaris, boat cruises & customized holiday packages.",
        },
        {
            id: 2,
            image: "/assets/images/homebanner/banner2.png",
            title: "Plan Your Trip, Your Way.",
            description:
                "Customized tour packages, luxury resort stays & personalized travel experiences.",
        },
        {
            id: 3,
            image: "/assets/images/homebanner/banner3.png",
            title: "Unforgettable Wildlife Adventures.",
            description:
                "Experience Royal Bengal Tiger safaris, mangrove cruises & guided watchtower tours.",
        },
        {
            id: 4,
            image: "/assets/images/homebanner/banner4.png",
            title: "Your Gateway To Dream Destinations.",
            description:
                "Book top-rated domestic & international holiday packages with Delta Safari.",
        },
    ];

    const currentSlide = sliderData[activeSlide] || sliderData[0];

    function buildQueryString() {
        const params = new URLSearchParams();
        if (travelDate) params.set("travel_date", travelDate);
        if (duration) params.set("duration", duration);
        const qs = params.toString();
        return qs ? `?${qs}` : "";
    }

    function handleSearch(e) {
        if (e) e.preventDefault();
        setIsOpen(false);
        const qs = buildQueryString();
        if (searchText && searchText.trim()) {
            router.push(`/packages/name-${encodeURIComponent(searchText.trim())}${qs}`);
        } else {
            router.push(`/packages/all${qs}`);
        }
    }

    function handleSelectResult(item) {
        setIsOpen(false);
        const qs = buildQueryString();
        if (item.type === "city" || item.type === "zone") {
            router.push(`/packages/${item.slug}-tours-packages${qs}`);
        } else if (item.type === "package") {
            const pkgSlug = item.slug || "package";
            router.push(`/package/${pkgSlug}`);
        } else {
            router.push(
                `/packages/name-${encodeURIComponent(item.name || item.title || searchText)}${qs}`
            );
        }
    }

    function getItemImageUrl(item) {
        const rawPath =
            item.path || item.city_image || item.image || item.zone_image || item.cover_image;
        if (rawPath) {
            if (rawPath.startsWith("http")) return rawPath;
            return `${process.env.NEXT_PUBLIC_SERVER_URL}${rawPath.replace(/\\/g, "/")}`;
        }
        return "/assets/images/noimage.jpg";
    }

    const hasResults = searchResults?.results && searchResults.results.length > 0;
    const grouped = searchResults?.groupedResults;
    const citiesAndDestinations = [
        ...(grouped?.cities || []),
        ...(grouped?.zones || []),
    ];
    const packagesList = grouped?.packages || [];

    const handleDateClick = () => {
        try {
            if (dateInputRef.current && typeof dateInputRef.current.showPicker === "function") {
                dateInputRef.current.showPicker();
            }
        } catch {
            // Ignore browsers without showPicker support
        }
    };

    const publicPrefix = process.env.NEXT_PUBLIC_PUBLIC_URL || "";

    return (
        <section className="ds-hero-banner" aria-label="Featured Destinations Hero">
            {/* Interactive Full-Bleed Background Swiper (User can swipe / drag / click arrows & dots) */}
            <div className="ds-hero-swiper-layer">
                <Swiper
                    modules={[Autoplay, Pagination, Navigation]}
                    spaceBetween={0}
                    slidesPerView={1}
                    speed={700}
                    loop={true}
                    grabCursor={true}
                    simulateTouch={true}
                    allowTouchMove={true}
                    autoplay={{
                        delay: 5500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                    }}
                    onSlideChange={(swiper) => {
                        setActiveSlide(swiper.realIndex);
                    }}
                    className="ds-hero-swiper"
                >
                    {sliderData.map((slide, idx) => (
                        <SwiperSlide key={slide.id}>
                            <div className="ds-hero-slide-bg">
                                <img
                                    src={`${publicPrefix}${slide.image}`}
                                    alt={slide.title}
                                    fetchPriority={idx === 0 ? "high" : "auto"}
                                    decoding="async"
                                    draggable={false}
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* Foreground Split Layout: Left Animated Heading + Right Search Box */}
            <div className="ds-hero-foreground w-100">
                <div className="container">
                    <div className="row align-items-center justify-content-between g-3 g-lg-4">
                        {/* Left Side: Animated Slide Content */}
                        <div className="col-lg-7 col-xl-7">
                            <div className="ds-hero-heading text-center text-lg-start">
                                <div key={currentSlide.id} className="ds-hero-slide-text active">
                                    <h1 className="ds-hero-title mb-2 ds-hero-anim-title">
                                        {currentSlide.title}
                                    </h1>

                                    <div className="ds-hero-desc ds-hero-anim-desc">
                                        <p className="mx-auto ms-lg-0 mb-0">
                                            {currentSlide.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Slide Indicators & Quick Controls */}
                                <div className="ds-hero-controls d-flex align-items-center justify-content-center justify-content-lg-start gap-2 mt-3">
                                    <button
                                        type="button"
                                        className="ds-hero-arrow-btn"
                                        onClick={() => swiperRef.current?.slidePrev()}
                                        aria-label="Previous Slide"
                                    >
                                        <i className="fa-solid fa-chevron-left"></i>
                                    </button>

                                    <div className="ds-hero-dots" role="tablist" aria-label="Hero slides">
                                        {sliderData.map((slide, index) => (
                                            <button
                                                key={slide.id}
                                                type="button"
                                                role="tab"
                                                aria-selected={activeSlide === index}
                                                aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                                                className={`ds-hero-dot ${activeSlide === index ? "active" : ""}`}
                                                onClick={() => swiperRef.current?.slideToLoop(index)}
                                            />
                                        ))}
                                    </div>

                                    <button
                                        type="button"
                                        className="ds-hero-arrow-btn"
                                        onClick={() => swiperRef.current?.slideNext()}
                                        aria-label="Next Slide"
                                    >
                                        <i className="fa-solid fa-chevron-right"></i>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Clean & Simple Hero Search Box */}
                        <div className="col-lg-5 col-xl-5">
                            <div className="ds-hero-search-wrap" ref={dropdownRef}>
                                <form
                                    onSubmit={handleSearch}
                                    className="ds-hero-search-box text-start ms-lg-auto mx-auto"
                                    autoComplete="off"
                                >
                                    <div className="ds-hero-search-title mb-3">
                                        <i className="fa-solid fa-compass me-2"></i>
                                        Find Your Holiday
                                    </div>

                                    {/* Destination Search Input + Live Autocomplete */}
                                    <div className="mb-3 position-relative">
                                        <label htmlFor="hero_destination" className="ds-hero-label">
                                            Destination
                                        </label>
                                        <div className="ds-hero-icon-field">
                                            <span className="ds-hero-field-icon">
                                                <i className="fa-solid fa-location-dot"></i>
                                            </span>
                                            <input
                                                id="hero_destination"
                                                type="text"
                                                value={searchText}
                                                onChange={(e) => setSearchText(e.target.value)}
                                                onFocus={() => {
                                                    if (searchResults && hasResults) setIsOpen(true);
                                                }}
                                                placeholder="Sundarban, Goa, Kerala..."
                                                className="form-control ds-hero-input ds-hero-input-has-icon"
                                            />
                                            {searchText && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setSearchText("");
                                                        setIsOpen(false);
                                                    }}
                                                    className="ds-hero-clear-btn"
                                                    aria-label="Clear destination"
                                                >
                                                    <i className="fa-solid fa-xmark"></i>
                                                </button>
                                            )}
                                        </div>

                                        {/* Live Search Autocomplete Dropdown */}
                                        {isOpen && (
                                            <div className="ds-hero-autocomplete-dropdown">
                                                {loading ? (
                                                    <div className="p-3 text-center text-muted ds-ac-status">
                                                        <div
                                                            className="spinner-border spinner-border-sm text-primary me-2"
                                                            role="status"
                                                        ></div>
                                                        Searching destinations &amp; packages...
                                                    </div>
                                                ) : hasResults ? (
                                                    <div className="p-2">
                                                        {citiesAndDestinations.length > 0 && (
                                                            <div className="mb-2">
                                                                <div className="ds-ac-group-title px-2 py-1">
                                                                    Destinations &amp; Cities
                                                                </div>
                                                                {citiesAndDestinations.map((item) => (
                                                                    <div
                                                                        key={`${item.type}-${item.id}`}
                                                                        onClick={() => handleSelectResult(item)}
                                                                        className="ds-ac-item d-flex align-items-center justify-content-between px-2 py-2 rounded-3"
                                                                    >
                                                                        <div className="d-flex align-items-center gap-2 overflow-hidden">
                                                                            <img
                                                                                src={getItemImageUrl(item)}
                                                                                alt={item.name || item.title}
                                                                                className="ds-ac-thumb rounded-2 flex-shrink-0"
                                                                                onError={(e) => {
                                                                                    e.target.src = "/assets/images/noimage.jpg";
                                                                                }}
                                                                            />
                                                                            <div className="text-truncate">
                                                                                <div className="ds-ac-item-title text-truncate">
                                                                                    {item.name || item.title}
                                                                                </div>
                                                                                <div className="ds-ac-item-sub text-capitalize">
                                                                                    {item.type === "zone"
                                                                                        ? "Destination Zone"
                                                                                        : "City"}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <span className="ds-ac-tag text-capitalize flex-shrink-0 ms-2">
                                                                            {item.type}
                                                                        </span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}

                                                        {packagesList.length > 0 && (
                                                            <div className="mb-1">
                                                                <div className="ds-ac-group-title px-2 py-1">
                                                                    Holiday Packages
                                                                </div>
                                                                {packagesList.map((pkg) => (
                                                                    <div
                                                                        key={`pkg-${pkg.id}`}
                                                                        onClick={() => handleSelectResult(pkg)}
                                                                        className="ds-ac-item d-flex align-items-center justify-content-between px-2 py-2 rounded-3"
                                                                    >
                                                                        <div className="d-flex align-items-center gap-2 overflow-hidden">
                                                                            <img
                                                                                src={getItemImageUrl(pkg)}
                                                                                alt={pkg.title || pkg.name}
                                                                                className="ds-ac-thumb rounded-2 flex-shrink-0"
                                                                                onError={(e) => {
                                                                                    e.target.src = "/assets/images/noimage.jpg";
                                                                                }}
                                                                            />
                                                                            <div className="text-truncate">
                                                                                <div className="ds-ac-item-title text-truncate">
                                                                                    {pkg.title || pkg.name}
                                                                                </div>
                                                                                <div className="ds-ac-item-sub text-capitalize">
                                                                                    {pkg.package_type_name || "Holiday Package"}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <span className="ds-ac-tag ds-ac-tag-pkg flex-shrink-0 ms-2">
                                                                            Package
                                                                        </span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}

                                                        {(!grouped ||
                                                            (citiesAndDestinations.length === 0 &&
                                                                packagesList.length === 0)) &&
                                                            searchResults.results.map((item) => (
                                                                <div
                                                                    key={`${item.type}-${item.id}`}
                                                                    onClick={() => handleSelectResult(item)}
                                                                    className="ds-ac-item d-flex align-items-center justify-content-between px-2 py-2 rounded-3"
                                                                >
                                                                    <div className="d-flex align-items-center gap-2 overflow-hidden">
                                                                        <img
                                                                            src={getItemImageUrl(item)}
                                                                            alt={item.name || item.title}
                                                                            className="ds-ac-thumb rounded-2 flex-shrink-0"
                                                                            onError={(e) => {
                                                                                e.target.src = "/assets/images/noimage.jpg";
                                                                            }}
                                                                        />
                                                                        <div className="text-truncate">
                                                                            <div className="ds-ac-item-title text-truncate">
                                                                                {item.name || item.title}
                                                                            </div>
                                                                            <div className="ds-ac-item-sub text-capitalize">
                                                                                {item.type}
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                    <span className="ds-ac-tag text-capitalize flex-shrink-0 ms-2">
                                                                        {item.type}
                                                                    </span>
                                                                </div>
                                                            ))}

                                                        <div
                                                            onClick={handleSearch}
                                                            className="ds-ac-see-all text-center mt-1 pt-2"
                                                        >
                                                            See all results for &ldquo;{searchText}&rdquo; &rarr;
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className="p-3 text-center text-muted ds-ac-status">
                                                        No destinations or packages found for &ldquo;{searchText}&rdquo;
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    {/* Travel Date + Duration */}
                                    <div className="row g-2 mb-3">
                                        <div className="col-6">
                                            <label htmlFor="hero_travel_date" className="ds-hero-label">
                                                Travel Date
                                            </label>
                                            <input
                                                ref={dateInputRef}
                                                type="date"
                                                id="hero_travel_date"
                                                name="travel_date"
                                                aria-label="Travel Date"
                                                className="form-control ds-hero-input ds-hero-date-input"
                                                value={travelDate}
                                                min={minDate}
                                                onClick={handleDateClick}
                                                onChange={(e) => setTravelDate(e.target.value)}
                                            />
                                        </div>

                                        <div className="col-6">
                                            <label htmlFor="hero_duration" className="ds-hero-label">
                                                Duration
                                            </label>
                                            <select
                                                id="hero_duration"
                                                name="duration"
                                                aria-label="Duration"
                                                className="form-select ds-hero-select"
                                                value={duration}
                                                onChange={(e) => setDuration(e.target.value)}
                                            >
                                                <option value="">All Days</option>
                                                <option value="1-3">1–3 Days</option>
                                                <option value="4-7">4–7 Days</option>
                                                <option value="8+">8+ Days</option>
                                            </select>
                                        </div>
                                    </div>

                                    <button type="submit" className="ds-hero-submit-btn w-100">
                                        <i className="fa-solid fa-magnifying-glass me-2"></i>
                                        Search Packages
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HomeBanner;
