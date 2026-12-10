"use client";

import React, { useState, useEffect, useRef, useMemo } from 'react';

const BASE_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'itinerary', label: 'Day-Wise Itinerary' },
  { id: 'inclusions', label: 'Inclusions & Exclusions' },
  { id: 'hotels', label: 'Hotels & Stay' },
  { id: 'policies', label: 'Policies' },
  { id: 'faqs', label: 'FAQs' },
];

export default function PackageStickyNav({ hasGallery = false }) {
  const tabs = useMemo(
    () => (hasGallery ? [{ id: 'gallery', label: 'Photos' }, ...BASE_TABS] : BASE_TABS),
    [hasGallery]
  );

  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const [isStuck, setIsStuck] = useState(false);
  const sentinelRef = useRef(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === 'undefined') return;

    const stuckObserver = new IntersectionObserver(
      ([entry]) => {
        setIsStuck(!entry.isIntersecting && entry.boundingClientRect.top <= 72);
      },
      { root: null, rootMargin: '-70px 0px 0px 0px', threshold: 0 }
    );
    stuckObserver.observe(sentinel);
    return () => stuckObserver.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 170;
      let current = tabs[0].id;
      for (const tab of tabs) {
        const el = document.getElementById(tab.id);
        if (el && el.offsetTop <= scrollPos) {
          current = tab.id;
        }
      }
      setActiveTab(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [tabs]);

  const scrollToSection = (sectionId) => {
    setActiveTab(sectionId);
    if (typeof window !== 'undefined') {
      const element = document.getElementById(sectionId);
      if (element) {
        const yOffset = -140;
        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" style={{ height: '1px', width: '100%' }} />
      <nav
        aria-label="Package sections"
        className={`dsp-sticky-nav-wrap ${isStuck ? 'is-stuck' : ''}`}
      >
        <div className="dsp-sticky-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => scrollToSection(tab.id)}
              className={`dsp-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}
