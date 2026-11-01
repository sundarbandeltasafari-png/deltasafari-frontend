'use client';

import React from 'react';

export default function DestinationAboutSection({ destinationInfo, cityInfo }) {
  const entityName = destinationInfo?.name || cityInfo?.name || 'Sundarban';
  const entityDescription = destinationInfo?.description || cityInfo?.description || '';

  const customGuide = React.useMemo(() => {
    const rawGuide = destinationInfo?.tourist_guide || cityInfo?.tourist_guide;
    if (!rawGuide) return null;
    if (typeof rawGuide === 'object') return rawGuide;
    try {
      return JSON.parse(rawGuide);
    } catch (e) {
      console.error('Error parsing tourist_guide in DestinationAboutSection:', e);
      return null;
    }
  }, [destinationInfo, cityInfo]);

  if (customGuide && customGuide.about_section_enabled === false) {
    return null;
  }

  const defaultSections = [
    {
      heading: `About ${entityName}`,
      content: [
        entityDescription
          ? `${entityDescription} Most travellers visiting ${entityName} rush through standard sightseeing spots without experiencing the authentic local character, scenic landscapes, and cultural heritage that make this destination truly special.`
          : `Most tourists hitting the region rush straight through standard itineraries, yet ${entityName} offers a depth of natural beauty, local culture, and scenic landscapes that reward travellers who slow down and explore properly. Parks, waterways, heritage landmarks, and vibrant local life come together to create an unforgettable travel experience.`,
        `The destination operates with a distinct rhythm throughout the day. Morning brings crisp air, serene nature trails, and bustling local life, while evenings invite families and travellers to relax by the waterfronts, cultural centres, and regional food corners where authentic flavours take centre stage.`,
        `Most short-stay visitors spend just a single night between transit points and miss the entire essence of the place. ${entityName} deserves at least two to three days minimum to truly appreciate its green spaces, cultural roots, and signature sightseeing highlights. Smart ${entityName} trip packages allocate proper time instead of treating the destination as a quick overnight stop.`
      ].join('\n\n')
    },
    {
      heading: `What Makes ${entityName} Heritage & Sightseeing Truly Stand Out`,
      content: [
        `Established across centuries of rich regional history and natural evolution, ${entityName} preserves landmarks, biodiversity, and cultural traditions that few other destinations can match. From guided nature excursions and heritage walks to curated local stays, every part of the journey offers a deeper connection to the land.`,
        `Whether you are travelling with family, planning a wildlife and nature photography expedition, or customizing a private group getaway, our curated ${entityName} tour packages include verified accommodations, experienced local guides, and seamless end-to-end transfers.`
      ].join('\n\n')
    }
  ];

  const configuredSections = Array.isArray(customGuide?.about_sections)
    ? customGuide.about_sections.filter(
        (sec) => (sec?.heading && sec.heading.trim()) || (sec?.content && sec.content.trim())
      )
    : [];

  const sections = configuredSections.length > 0 ? configuredSections : defaultSections;

  return (
    <div
      className="card border-0 bg-white rounded-4 p-4 p-md-5 mt-5 destination-about-card"
      style={{ boxShadow: 'none' }}
    >
      <div
        className="destination-about-scroll-box"
        style={{
          height: '280px',
          maxHeight: '280px',
          overflowY: 'auto',
          paddingRight: '22px'
        }}
      >
        {sections.map((sec, idx) => {
          const rawContent = sec.content || '';
          const hasHtml = /<[a-z][\s\S]*>/i.test(rawContent);
          const paragraphs = !hasHtml
            ? rawContent
                .split(/\n\s*\n|\r?\n/)
                .map((p) => p.trim())
                .filter(Boolean)
            : [];

          return (
            <div key={idx} className={idx > 0 ? 'mt-4 pt-1' : ''}>
              {sec.heading && (
                <h2
                  className="about-section-heading fw-bold mb-3"
                  style={{
                    fontSize: '22px',
                    fontWeight: 700,
                    color: '#000000',
                    lineHeight: '1.35',
                    fontFamily: "'Poppins', sans-serif"
                  }}
                >
                  {sec.heading}
                </h2>
              )}

              {hasHtml ? (
                <div
                  className="about-section-html"
                  style={{
                    fontSize: '15px',
                    color: '#1a1a1a',
                    lineHeight: '1.65'
                  }}
                  dangerouslySetInnerHTML={{ __html: rawContent }}
                />
              ) : (
                paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="about-section-paragraph"
                    style={{
                      fontSize: '15px',
                      fontWeight: 400,
                      color: '#1a1a1a',
                      lineHeight: '1.65',
                      marginBottom: pIdx === paragraphs.length - 1 ? '0.5rem' : '1.15rem'
                    }}
                  >
                    {para}
                  </p>
                ))
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
