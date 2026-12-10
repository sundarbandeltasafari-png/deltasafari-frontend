"use client";

import React, { useState } from 'react';
import { parseSafeJSON } from '@/libs/packageHelper';

const DEFAULT_POLICIES = [
  {
    title: 'Cancellation & Refund Policy',
    bullets: [
      'Full refund (minus minimal payment gateway fees) for cancellations made 7+ days before departure.',
      '50% refund for cancellations made between 3 and 7 days prior to the travel date.',
      'No refund for cancellations made within 72 hours of departure or no-shows.',
    ],
  },
  {
    title: 'Booking & Payment Terms',
    bullets: [
      'Confirm your reservation instantly online or reserve via enquiry with our travel coordinator.',
      'All applicable GST, permits, and package taxes are transparently communicated upfront.',
    ],
  },
  {
    title: 'Important Travel Guidelines',
    bullets: [
      'Valid government-issued photo ID (Aadhaar, Passport, Voter ID, or Driving License) is mandatory for hotel check-in and regional permits.',
      'Itinerary timings may adjust slightly due to local weather, traffic, or authority regulations to ensure traveler safety.',
    ],
  },
];

export default function PackagePoliciesSection({ policies = [] }) {
  const displayPolicies = Array.isArray(policies) && policies.length > 0 ? policies : DEFAULT_POLICIES;

  const [openMap, setOpenMap] = useState({ 0: true });
  const allExpanded = displayPolicies.every((_, idx) => !!openMap[idx]);

  const togglePolicy = (idx) => {
    setOpenMap((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleToggleAll = () => {
    const next = !allExpanded;
    const updated = {};
    displayPolicies.forEach((_, idx) => {
      updated[idx] = next;
    });
    setOpenMap(updated);
  };

  return (
    <section id="policies" className="dsp-card dsp-section-anchor">
      <div className="dsp-section-head">
        <div>
          <h2 className="dsp-section-title">Terms, Cancellation &amp; Policies</h2>
          <p className="dsp-section-sub">
            Clear booking terms, refund rules, and essential traveler guidelines
          </p>
        </div>

        {displayPolicies.length > 1 && (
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
            {allExpanded ? 'Collapse All' : 'Expand All'}
          </button>
        )}
      </div>

      <div className="dsp-itn-list">
        {displayPolicies.map((policy, index) => {
          const isOpen = !!openMap[index];
          const bullets = parseSafeJSON(policy.bullets);

          return (
            <div key={index} className={`dsp-itn-card ${isOpen ? 'is-open' : ''}`}>
              <button
                type="button"
                className="dsp-itn-trigger"
                onClick={() => togglePolicy(index)}
                aria-expanded={isOpen}
              >
                <h3 className="dsp-itn-title">{policy.title}</h3>
                <span className="dsp-itn-chevron" aria-hidden="true">
                  <i className="fa-solid fa-chevron-down"></i>
                </span>
              </button>

              {isOpen && (
                <div className="dsp-itn-body">
                  {bullets.length > 0 ? (
                    <ul className="ps-3 mb-0 d-flex flex-column gap-2" style={{ fontSize: '14.5px', color: '#475569', lineHeight: '1.65' }}>
                      {bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  ) : policy.description ? (
                    <p className="mb-0" style={{ fontSize: '14.5px', color: '#475569', lineHeight: '1.65' }}>
                      {policy.description}
                    </p>
                  ) : null}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
