'use client';

import React from 'react';
import Link from 'next/link';

export default function TouristGuideSection({ destinationInfo, cityInfo }) {
  const rawEntityName = destinationInfo?.name || cityInfo?.name || '';
  const isSpecificDestination = Boolean(rawEntityName && rawEntityName.trim());
  const entityName = isSpecificDestination ? rawEntityName.trim() : 'India';

  // Parse tourist_guide JSON if available from backend / admin
  const customGuide = React.useMemo(() => {
    const rawGuide = destinationInfo?.tourist_guide || cityInfo?.tourist_guide;
    if (!rawGuide) return null;
    if (typeof rawGuide === 'object') return rawGuide;
    try {
      return JSON.parse(rawGuide);
    } catch (e) {
      console.error('Error parsing tourist_guide:', e);
      return null;
    }
  }, [destinationInfo, cityInfo]);

  // If guide is explicitly disabled in admin
  if (customGuide && customGuide.enabled === false) {
    return null;
  }

  const seoHeading = isSpecificDestination
    ? `${entityName} Tour Packages – Curated Holidays with Delta Safari`
    : 'India Tour Packages – Curated Holidays & Customized Trips with Delta Safari';

  const overviewDesc =
    customGuide?.overview_desc ||
    (isSpecificDestination
      ? `Plan an unforgettable ${entityName} holiday with Delta Safari, your trusted travel partner for thoughtfully crafted domestic and customized tour packages. Whether you are looking for a budget-friendly weekend getaway, a romantic honeymoon escape, a fun-filled family vacation, a group tour, or a luxury retreat, our ${entityName} tour packages bring together verified hotels, comfortable transfers, curated sightseeing, and transparent pricing with zero hidden charges.`
      : `Discover India's most sought-after destinations with Delta Safari, a trusted travel partner specializing in customized holiday packages, budget-friendly tours, luxury vacations, family holidays, honeymoon escapes, group departures, and wildlife safaris. Every itinerary is designed by experienced travel planners to combine handpicked stays, smooth local transfers, authentic sightseeing, and transparent pricing from booking to your safe return.`);

  const secondaryOverviewDesc = isSpecificDestination
    ? `Our travel specialists tailor every ${entityName} itinerary around your preferred travel dates, trip duration, comfort level, and budget—ensuring a seamless, stress-free experience from pickup to drop-off.`
    : `From the snow-capped peaks of Kashmir, Himachal Pradesh, Darjeeling, Sikkim, and North East India to Rajasthan's royal heritage, Kerala's tranquil backwaters, Goa and Andaman beaches, and Sundarban wildlife safaris, Delta Safari makes exploring India effortless and memorable.`;

  const planningTitle =
    customGuide?.how_to_reach_title ||
    (isSpecificDestination
      ? `How to Plan & Reach ${entityName} Comfortably`
      : 'Why Book Your Holiday Packages with Delta Safari?');

  const planningIntro =
    customGuide?.base_point_intro ||
    (isSpecificDestination
      ? `Getting to ${entityName} and exploring its top attractions is simple when your transport, accommodation, and sightseeing are coordinated in advance. Delta Safari arranges reliable airport and railway station pickups, comfortable private or group vehicles, and well-paced day-by-day itineraries so you spend less time managing logistics and more time enjoying your holiday.`
      : `Choosing the right travel company turns a good trip into an unforgettable journey. Here is what sets every Delta Safari holiday package apart:`);

  const customWaysToReach =
    Array.isArray(customGuide?.ways_to_reach) && customGuide.ways_to_reach.length > 0
      ? customGuide.ways_to_reach
      : null;

  const defaultHighlights = isSpecificDestination
    ? [
        {
          title: 'Flexible Arrival & Pickup Transfers',
          description: `Arrive conveniently via the nearest airport, major railway hub, or highway route—our team coordinates smooth doorstep pickups and intercity transfers tailored to your ${entityName} tour schedule.`,
        },
        {
          title: 'Handpicked Hotels & Verified Stays',
          description: `Choose from clean budget stays, family-friendly resorts, boutique retreats, and premium properties vetted for comfort, hygiene, and prime sightseeing locations in ${entityName}.`,
        },
        {
          title: 'Transparent All-Inclusive Pricing',
          description: `Clear package inclusions covering accommodation, sightseeing, local transport, and selected meals—with honest rates and no surprise last-minute charges.`,
        },
        {
          title: '100% Customizable Itineraries',
          description: `Extend your stay, upgrade room categories, add local experiences, or plan private family and honeymoon tours built completely around your pace and preferences.`,
        },
      ]
    : [
        {
          title: 'All-India & Regional Expertise',
          description:
            'Curated packages spanning hill stations, beaches, backwaters, heritage cities, pilgrimage circuits, and wildlife sanctuaries across India.',
        },
        {
          title: 'Best Value & Transparent Pricing',
          description:
            'Competitive seasonal offers, early-bird discounts, and group savings with upfront pricing and zero hidden costs.',
        },
        {
          title: 'Verified Stays & Reliable Transport',
          description:
            'Trusted hotel partners, clean AC vehicles, and punctual airport or station pickups for safe, comfortable travel.',
        },
        {
          title: '24/7 Dedicated Travel Assistance',
          description:
            'Responsive human support before, during, and after your trip for itinerary changes, local guidance, and peace of mind.',
        },
      ];

  const guideTitle =
    customGuide?.guide_title ||
    (isSpecificDestination
      ? `${entityName} Travel Guide & Essential Planning Tips`
      : 'Essential Tips for Choosing the Right Holiday Package');

  const guideSubtitle =
    customGuide?.guide_subtitle ||
    (isSpecificDestination
      ? `Key details to help you plan a smooth, rewarding ${entityName} trip.`
      : 'Practical advice from our travel specialists to help you get the most out of every journey.');

  const guidePoints =
    Array.isArray(customGuide?.guide_points) && customGuide.guide_points.length > 0
      ? customGuide.guide_points
      : isSpecificDestination
      ? [
          {
            title: 'Best Time to Visit',
            description: `Plan your ${entityName} trip around pleasant weather windows and local festival seasons, or speak with our experts for off-season deals and crowd-free travel dates.`,
          },
          {
            title: 'Ideal Trip Duration',
            description: `Choose short 2–3 day weekend packages for key highlights or 4–7+ day itineraries for relaxed sightseeing, hidden gems, and immersive local experiences in and around ${entityName}.`,
          },
          {
            title: 'Inclusions to Check Before Booking',
            description: `Review hotel category, meal plans, sightseeing transfers, entry permits, and optional activities so your ${entityName} holiday package matches your expectations.`,
          },
          {
            title: 'Smart Packing & Local Readiness',
            description: `Carry valid government photo IDs, weather-appropriate clothing, comfortable walking footwear, and sufficient digital or cash payment options for remote sightseeing stops.`,
          },
          {
            title: 'Book Early for Peak Holidays',
            description: `Reserving your ${entityName} tour in advance secures better hotel availability, preferred vehicle options, and lower seasonal rates—especially during long weekends and school vacations.`,
          },
        ]
      : [
          {
            title: 'Match Your Travel Style',
            description:
              'Use the filters above to narrow packages by tour type, budget range, and trip duration—whether you want a relaxed family holiday, an adventure getaway, or a romantic honeymoon.',
          },
          {
            title: 'Compare Package Inclusions',
            description:
              'Check included hotels, meals, guided tours, and airport or station transfers side-by-side to ensure you get the highest comfort and value for your budget.',
          },
          {
            title: 'Customize for Groups & Special Occasions',
            description:
              'Traveling with family, friends, or corporate colleagues? Request a tailor-made itinerary with custom departure dates, room configurations, and curated experiences.',
          },
          {
            title: 'Book Ahead for Peak Seasons',
            description:
              'Securing your holiday package early unlocks better resort availability, smoother flight or rail coordination, and exclusive seasonal discounts across India.',
          },
        ];

  const servicesList =
    customGuide?.services && customGuide.services.length > 0
      ? customGuide.services
      : [
          {
            title: 'ACCOMODATION',
            desc: 'We try to provide the best accommodation that is possible to provide.',
            icon: 'fa-solid fa-hotel',
          },
          {
            title: 'PRIVACY',
            desc: 'We value the privacy of our visitors. We try to keep our visitors safe and sound.',
            icon: 'fa-solid fa-user-shield',
          },
          {
            title: 'GOOD FOOD',
            desc: 'We provide the best kind of regional food to satisfy your delicacy.',
            icon: 'fa-solid fa-utensils',
          },
          {
            title: 'TRANSPORT',
            desc: 'We provide the best transport for our visitors so that they can enjoy their trip.',
            icon: 'fa-solid fa-van-shuttle',
          },
          {
            title: 'SAFETY',
            desc: 'We provide extreme safety of our visitors while they are on the safari.',
            icon: 'fa-solid fa-shield-halved',
          },
          {
            title: 'SIGHT SEEING',
            desc: 'We assure our visitors the best view of all the nearest tourist spots.',
            icon: 'fa-solid fa-binoculars',
          },
          {
            title: 'DOCTOR ON CALL',
            desc: "24 X 7 Doctors' service is available through phone call.",
            icon: 'fa-solid fa-kit-medical',
          },
          {
            title: 'ELECTRICITY',
            desc: 'We provide 24 X 7 electricity to all of our customers.',
            icon: 'fa-solid fa-bolt',
          },
        ];

  const helpfulLinks = [
    { title: 'Explore All Holiday Packages', href: '/package' },
    { title: 'Request a Customized Itinerary', href: '/customized-package' },
    { title: 'About Delta Safari', href: '/about' },
    { title: 'Contact Our Travel Experts', href: '/contact' },
  ];

  return (
    <div className="sundarban-guide-container my-3 font-sans" id="tour-guide-section">
      {/* =========================================================================
          SECTION 1: SEO DESTINATION & HOLIDAY GUIDE (Clean Editorial Layout)
          ========================================================================= */}
      <section
        className="about_bg p-3 p-md-4 rounded-4 bg-white mb-3 destination-about-card"
        style={{
          border: 'none',
          background: '#ffffff',
          boxShadow: 'none',
        }}
      >
        <div
          className="destination-about-scroll-box"
          style={{
            height: '300px',
            maxHeight: '300px',
            overflowY: 'auto',
            paddingRight: '22px',
          }}
        >
          <div className="row g-4 align-items-start m-0">
            {/* SEO Overview & Highlights */}
            <div className="col-12 px-0">
              <div className="about_left_wrap">
                <h2 className="fw-extrabold text-dark h4 mb-2" style={{ color: '#0f172a' }}>
                  {seoHeading}
                </h2>

                <p className="text-muted text-xs mb-3" style={{ lineHeight: '1.8' }}>
                  {overviewDesc}
                </p>

                {!customGuide?.overview_desc && (
                  <p className="text-muted text-xs mb-3" style={{ lineHeight: '1.8' }}>
                    {secondaryOverviewDesc}
                  </p>
                )}

                <h3 className="h5 fw-bold mb-2 mt-4" style={{ color: '#0066cc' }}>
                  {planningTitle}
                </h3>

                <p className="text-muted text-xs mb-3" style={{ lineHeight: '1.75' }}>
                  {planningIntro}
                </p>

                <div className="d-flex flex-column gap-3 mt-3">
                  {(customWaysToReach || defaultHighlights).map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-3"
                      style={{
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                      }}
                    >
                      <h4 className="h6 fw-bold text-dark mb-1" style={{ fontSize: '15px' }}>
                        {item.title}
                      </h4>
                      <p className="text-muted text-2xs mb-0" style={{ lineHeight: '1.65' }}>
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Travel Guide & Planning Tips */}
            <div className="col-12 px-0">
              <div
                className="about_content p-0 rounded-4 h-100"
                style={{
                  boxShadow: 'none',
                  border: 'none',
                  background: 'transparent',
                }}
              >
                <div className="border-bottom pb-3 mb-3" style={{ borderColor: '#e2e8f0' }}>
                  <h2 className="h4 fw-extrabold text-dark mb-1">{guideTitle}</h2>
                  <p className="text-muted fw-medium mb-0" style={{ fontSize: '15px' }}>
                    {guideSubtitle}
                  </p>
                </div>

                <ul className="d-flex flex-column gap-3 mb-4 ps-3">
                  {guidePoints.map((pt, idx) => (
                    <li key={idx} className="text-muted text-2xs" style={{ lineHeight: '1.7' }}>
                      <strong className="text-dark">{pt.title.replace(/\s*[:-]+\s*$/, '')}:</strong>{' '}
                      {pt.description}
                    </li>
                  ))}
                </ul>

                {/* Helpful Internal Links */}
                <div
                  className="p-3 rounded-3 border"
                  style={{ background: '#f8fafc', borderColor: '#e2e8f0' }}
                >
                  <h3 className="h6 fw-bold mb-2" style={{ fontSize: '15px', color: '#0f172a' }}>
                    Plan Your Next Trip with Delta Safari
                  </h3>
                  <div className="d-flex flex-wrap gap-3 text-2xs">
                    {helpfulLinks.map((link, idx) => (
                      <Link
                        key={idx}
                        href={link.href}
                        className="text-decoration-underline fw-medium"
                        style={{ color: '#0066cc' }}
                      >
                        {link.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: BEST SERVICES & FACILITIES GRID (Light Logo Blue Theme)
          ========================================================================= */}
      <section
        className="amazing-tours text-center py-3 px-2 px-md-3 rounded-4 mb-3"
        style={{
          border: 'none',
          background: 'transparent',
          boxShadow: 'none',
        }}
      >
        <div className="mb-3">
          <span
            className="badge fw-bold px-3 py-1 rounded-pill text-2xs mb-1.5 d-inline-block"
            style={{ background: '#e0f2fe', color: '#0066cc', border: '1px solid #bae6fd' }}
          >
            <i className="fa-solid fa-shield-heart me-1"></i> Top Hospitality
          </span>
          <h2 className="fw-extrabold text-dark h3 mb-1">Best Services</h2>
          <p className="text-muted text-xs mb-0">
            We guarantee supreme comfort, verified safety, and memorable travel experiences across every journey.
          </p>
        </div>

        <div className="row g-3 g-md-4">
          {servicesList.map((svc, idx) => (
            <div key={idx} className="col-6 col-md-3">
              <div className="service-matrix-card p-3.5 rounded-4 border h-100 text-center transition-all hover-lift">
                {/* Circular Icon Holder */}
                <div
                  className="service-matrix-icon mx-auto rounded-circle d-flex align-items-center justify-content-center mb-2.5"
                  style={{
                    width: '48px',
                    height: '48px',
                    background: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)',
                    color: '#0066cc',
                    fontSize: '1.25rem',
                    border: '1px solid #bae6fd',
                  }}
                >
                  <i className={svc.icon || 'fa-solid fa-check'}></i>
                </div>
                <h5
                  className="text-uppercase fw-bold text-dark text-xs mb-1"
                  style={{ letterSpacing: '0.5px' }}
                >
                  {svc.title}
                </h5>
                <p className="text-muted text-3xs mb-0" style={{ lineHeight: '1.55' }}>
                  {svc.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: 24X7 TRAVEL ASSISTANCE STRIP (Logo Blue Gradient)
          ========================================================================= */}
      <div className="assistance-banner p-3 p-md-4 rounded-4 text-white position-relative overflow-hidden">
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 text-start">
          <div className="d-flex align-items-center gap-3">
            <div
              className="flex-shrink-0 rounded-circle d-flex align-items-center justify-content-center text-white"
              style={{
                width: '50px',
                height: '50px',
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)',
                fontSize: '1.35rem',
              }}
            >
              <i className="fa-solid fa-headset"></i>
            </div>
            <div>
              <span className="badge bg-white text-primary fw-bold px-2 py-0.5 rounded-pill text-3xs mb-1">
                <i className="fa-solid fa-bolt me-1 text-warning"></i> Quick Assistance
              </span>
              <h4 className="fw-bold text-white mb-0.5 h5">
                {isSpecificDestination
                  ? `Need help choosing your ${entityName} package?`
                  : 'Need help choosing your holiday package?'}
              </h4>
              <p className="small text-white text-opacity-75 mb-0">
                Our expert travel team is ready 24/7 to customize your itinerary, group bookings, or resort choices.
              </p>
            </div>
          </div>
          <div className="d-flex align-items-center gap-2 flex-shrink-0">
            <Link
              href="/contact"
              className="btn btn-light text-primary px-4 py-2.5 rounded-pill fw-bold text-nowrap hover-lift text-xs"
            >
              <i className="fa-solid fa-phone me-1.5"></i> Talk to Expert
            </Link>
            <Link
              href="/contact"
              className="btn btn-outline-light px-3.5 py-2.5 rounded-pill fw-bold text-nowrap hover-lift text-xs bg-white text-dark"
            >
              <i className="fa-brands fa-whatsapp text-success me-1"></i> WhatsApp
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
