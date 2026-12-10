"use client";

import React, { useState } from 'react';

export default function PackageItinerarySection({ days = [], durationDays, durationNights }) {
  const [openDays, setOpenDays] = useState(() => {
    const initial = {};
    days.forEach((_, idx) => {
      initial[idx] = idx === 0;
    });
    return initial;
  });
  const [selectedDayFilter, setSelectedDayFilter] = useState('all');

  const allExpanded = days.length > 0 && days.every((_, idx) => !!openDays[idx]);

  const toggleDay = (idx) => {
    setOpenDays((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleToggleAll = () => {
    const nextState = !allExpanded;
    const updated = {};
    days.forEach((_, idx) => {
      updated[idx] = nextState;
    });
    setOpenDays(updated);
    if (nextState) {
      setSelectedDayFilter('all');
    }
  };

  const handleSelectDayPill = (idx) => {
    if (idx === 'all') {
      setSelectedDayFilter('all');
      const updated = {};
      days.forEach((_, i) => {
        updated[i] = true;
      });
      setOpenDays(updated);
      return;
    }
    setSelectedDayFilter(idx);
    setOpenDays((prev) => ({ ...prev, [idx]: true }));
  };

  const visibleIndices =
    selectedDayFilter === 'all'
      ? days.map((_, idx) => idx)
      : [selectedDayFilter].filter((idx) => idx >= 0 && idx < days.length);

  return (
    <section id="itinerary" className="dsp-card dsp-section-anchor">
      <div className="dsp-section-head">
        <div>
          <h2 className="dsp-section-title">Day-Wise Itinerary</h2>
          <p className="dsp-section-sub">
            {durationDays} Days / {durationNights} Nights thoughtfully paced travel schedule
          </p>
        </div>

        {days.length > 1 && (
          <button
            type="button"
            onClick={handleToggleAll}
            className="btn btn-sm rounded-pill px-3 py-1.5 fw-semibold"
            style={{
              border: '1px solid #cbd5e1',
              background: '#f8fafc',
              color: '#0b1d3a',
              fontSize: '13px',
            }}
          >
            {allExpanded ? 'Collapse All Days' : 'Expand Full Itinerary'}
          </button>
        )}
      </div>

      {days.length > 1 && (
        <div className="dsp-day-pills" role="tablist" aria-label="Filter itinerary by day">
          <button
            type="button"
            role="tab"
            aria-selected={selectedDayFilter === 'all'}
            onClick={() => handleSelectDayPill('all')}
            className={`dsp-day-pill ${selectedDayFilter === 'all' ? 'active' : ''}`}
          >
            All Days ({days.length})
          </button>
          {days.map((day, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={selectedDayFilter === idx}
              onClick={() => handleSelectDayPill(idx)}
              className={`dsp-day-pill ${selectedDayFilter === idx ? 'active' : ''}`}
            >
              Day {day.dayNumber || idx + 1}
            </button>
          ))}
        </div>
      )}

      {days.length > 0 ? (
        <div className="dsp-itn-list">
          {visibleIndices.map((idx) => {
            const item = days[idx];
            const isOpen = !!openDays[idx];
            const dayNum = String(item.dayNumber || idx + 1).padStart(2, '0');
            const cleanTitle = (item.title || `Day ${idx + 1} Schedule`).replace(
              /^Day\s*\d+\s*[:–-]\s*/i,
              ''
            );

            return (
              <div key={idx} className={`dsp-itn-card ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="dsp-itn-trigger"
                  onClick={() => toggleDay(idx)}
                  aria-expanded={isOpen}
                >
                  <div className="d-flex align-items-center gap-2.5 flex-wrap">
                    <span className="dsp-day-badge">Day {dayNum}</span>
                    <h3 className="dsp-itn-title">{cleanTitle}</h3>
                  </div>
                  <span className="dsp-itn-chevron" aria-hidden="true">
                    <i className="fa-solid fa-chevron-down"></i>
                  </span>
                </button>

                {isOpen && (
                  <div className="dsp-itn-body">
                    {Array.isArray(item.roadmap) && item.roadmap.length > 0 && (
                      <div className="d-flex flex-wrap gap-2 mb-3">
                        {item.roadmap.map((point, rIdx) => (
                          <span key={rIdx} className="dsp-roadmap-chip">
                            <i className="bi bi-geo-alt-fill"></i>
                            {point}
                          </span>
                        ))}
                      </div>
                    )}

                    <div
                      className="text-secondary package-description-content editor-content"
                      style={{ fontSize: '14.5px', lineHeight: '1.75' }}
                      dangerouslySetInnerHTML={{ __html: item.detailsHtml }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-secondary mb-0" style={{ fontSize: '14.5px' }}>
          Detailed day-by-day sightseeing, stays, and transfer schedule will be shared upon confirmation or customization.
        </p>
      )}
    </section>
  );
}
