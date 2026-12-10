"use client";

import React, { useState } from 'react';

export default function PackageFaqSection({ destinationName = 'this destination', packageTitle = 'this tour package' }) {
  const faqs = [
    {
      question: `Can I customize ${packageTitle}?`,
      answer:
        'Yes! You can tailor your travel dates, hotel category, meal preferences, pickup location, and sightseeing pace. Click "Send Free Inquiry" or visit our Customized Package planner and our travel specialists will share a personalized quote.',
    },
    {
      question: 'How do I confirm my booking and what payment options are accepted?',
      answer:
        'You can book instantly online via our secure 256-bit SSL Razorpay gateway (UPI, Credit/Debit Cards, NetBanking) and receive an immediate GST tax invoice, or submit a free enquiry to finalize details with our coordinator first.',
    },
    {
      question: `Are group or family discounts available for ${destinationName} tours?`,
      answer:
        'Yes, we offer attractive group savings, family holiday rates, and custom corporate outing pricing for larger groups. Mention your group size in your enquiry to unlock special pricing.',
    },
    {
      question: 'What documents should travelers carry during the trip?',
      answer:
        'All adult travelers should carry a valid government-issued photo ID (Aadhaar Card, Passport, Voter ID, or Driving License) for smooth hotel check-ins and regional sightseeing or permit verifications.',
    },
  ];

  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faqs" className="dsp-card dsp-section-anchor">
      <div className="dsp-section-head">
        <div>
          <h2 className="dsp-section-title">Frequently Asked Questions</h2>
          <p className="dsp-section-sub">
            Quick answers about bookings, customization, and travel essentials
          </p>
        </div>
      </div>

      <div className="dsp-itn-list">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={idx} className={`dsp-itn-card ${isOpen ? 'is-open' : ''}`}>
              <button
                type="button"
                className="dsp-itn-trigger"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
              >
                <h3 className="dsp-itn-title">{faq.question}</h3>
                <span className="dsp-itn-chevron" aria-hidden="true">
                  <i className="fa-solid fa-chevron-down"></i>
                </span>
              </button>
              {isOpen && (
                <div className="dsp-itn-body">
                  <p className="mb-0" style={{ fontSize: '14.5px', color: '#475569', lineHeight: '1.7' }}>
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
