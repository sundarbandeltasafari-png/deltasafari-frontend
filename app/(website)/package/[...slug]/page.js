import React from 'react';
import Link from 'next/link';
import PackageHeroSwiper from '@/components/website/package/PackageHeroSwiper';
import ReferenceHotelsSection from '@/components/website/package/ReferenceHotelsSection';
import PackageStickyNav from '@/components/website/package/PackageStickyNav';
import PackageItinerarySection from '@/components/website/package/PackageItinerarySection';
import PackagePoliciesSection from '@/components/website/package/PackagePoliciesSection';
import PackageFaqSection from '@/components/website/package/PackageFaqSection';
import PackageBookingSidebar from '@/components/website/package/PackageBookingSidebar';
import './package-details.css';
import {
  fetchPackageDetails,
  getOgImageUrl,
  resolveFullImageUrl,
  getFormattedDescription,
  getItineraryDays,
  parseSafeJSON,
} from '@/libs/packageHelper';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function decodeItineraryHtml(itinerary) {
  if (itinerary?.details) {
    if (
      typeof itinerary.details === 'object' &&
      itinerary.details?.type === 'Buffer' &&
      Array.isArray(itinerary.details?.data)
    ) {
      return Buffer.from(itinerary.details.data).toString('utf8');
    }
    if (Buffer.isBuffer(itinerary.details)) {
      return itinerary.details.toString('utf8');
    }
    return String(itinerary.details);
  }
  return itinerary?.description || itinerary?.itinararyDescription || '';
}

function stripHtmlForSummary(htmlStr, maxLen = 190) {
  if (!htmlStr || typeof htmlStr !== 'string') return '';
  const plain = htmlStr.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (plain.length <= maxLen) return plain;
  return `${plain.slice(0, maxLen).trim()}...`;
}

export default async function PackageDetailsPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  const packageDetails = await fetchPackageDetails(slug);

  const siteUrl = (process.env.NEXT_PUBLIC_PUBLIC_URL || 'https://deltasafari.in')
    .replace(/https?:\/\/(www\.)?sundarbandeltasafari\.com/gi, 'https://deltasafari.in')
    .replace(/\/+$/, '');

  let serverUrl = (process.env.NEXT_PUBLIC_SERVER_URL || '')
    .replace(/https?:\/\/serverds\.deltasafari\.in/gi, 'https://serverds.sundarbandeltasafari.com')
    .replace(/\/+$/, '');

  if (!serverUrl) {
    serverUrl = 'https://serverds.sundarbandeltasafari.com';
  }

  // Handle case where package does not exist
  if (!packageDetails) {
    return (
      <div className="container py-5 my-5 text-center">
        <div className="card border-0 shadow-sm rounded-4 p-5 mx-auto" style={{ maxWidth: '600px' }}>
          <div className="mb-3">
            <i className="bi bi-compass display-1" style={{ color: '#0066cc' }}></i>
          </div>
          <h2 className="h4 fw-bold text-dark mb-2">Tour Package Not Found</h2>
          <p className="text-secondary text-sm mb-4">
            The package you are looking for may have been moved, updated, or is temporarily unavailable.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link
              href="/package"
              className="btn text-white rounded-pill px-4 py-2 text-xs fw-bold"
              style={{ backgroundColor: '#ef6614' }}
            >
              Explore All Packages
            </Link>
            <Link href="/" className="btn btn-outline-secondary rounded-pill px-4 py-2 text-xs fw-bold">
              Return to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const ogImageUrl = getOgImageUrl(packageDetails, serverUrl, siteUrl);
  const formattedDescription = getFormattedDescription(packageDetails.description);
  const rawItineraryDays = getItineraryDays(packageDetails);
  const preparedItineraryDays = rawItineraryDays.map((itinerary, index) => ({
    dayNumber: itinerary.dayNumber || index + 1,
    title: itinerary.title || `Day ${itinerary.dayNumber || index + 1}`,
    roadmap: Array.isArray(itinerary?.roadmap)
      ? itinerary.roadmap
      : itinerary?.roadmap
      ? parseSafeJSON(itinerary.roadmap)
      : [],
    detailsHtml: decodeItineraryHtml(itinerary),
  }));

  const inclusions = parseSafeJSON(packageDetails.inclusions);
  const exclusions = parseSafeJSON(packageDetails.exclusions);
  const durationDays = Number(packageDetails.duration_days) || 3;
  const durationNights = Number(packageDetails.duration_nights) || Math.max(1, durationDays - 1);
  const destinationName =
    packageDetails.to_destination_name || packageDetails.from_destination_name || 'India';
  const routeLabel =
    packageDetails.from_destination_name && packageDetails.to_destination_name
      ? `${packageDetails.from_destination_name} to ${packageDetails.to_destination_name}`
      : destinationName;
  const heroExcerpt =
    packageDetails.meta_description ||
    stripHtmlForSummary(formattedDescription) ||
    `Explore ${destinationName} with curated stays, guided sightseeing, and transparent pricing from Delta Safari.`;

  // Build deduplicated banner slide image URLs from package gallery + featured image
  const heroSlides = [];
  if (Array.isArray(packageDetails.assets)) {
    packageDetails.assets.forEach((asset) => {
      if (asset?.path) {
        const resolved = resolveFullImageUrl(asset.path, serverUrl, siteUrl);
        if (resolved && !heroSlides.includes(resolved)) {
          heroSlides.push(resolved);
        }
      }
    });
  }
  if (heroSlides.length === 0 && ogImageUrl) {
    heroSlides.push(ogImageUrl);
  }

  const jsonLdTrip = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: packageDetails.title,
    description: packageDetails.meta_description || stripHtmlForSummary(formattedDescription, 250),
    touristType: [packageDetails.package_type_name || 'Holiday Package', 'Domestic Tour', 'Customized Travel'],
    offers: {
      '@type': 'Offer',
      price: packageDetails.actual_price || packageDetails.price || 0,
      priceCurrency: packageDetails.currency || 'INR',
      availability: 'https://schema.org/InStock',
      url: `${siteUrl}/package/${packageDetails.slug}`,
    },
    provider: {
      '@type': 'Organization',
      name: 'Delta Safari',
      url: siteUrl,
      logo: `${siteUrl}/assets/img/logo_DS.png`,
    },
    itinerary: preparedItineraryDays.map((day, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: day.title || `Day ${day.dayNumber || idx + 1}`,
      description: stripHtmlForSummary(day.detailsHtml, 300),
    })),
  };

  const jsonLdBreadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Holidays', item: `${siteUrl}/package` },
      {
        '@type': 'ListItem',
        position: 3,
        name: packageDetails.title,
        item: `${siteUrl}/package/${packageDetails.slug}`,
      },
    ],
  };

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdTrip) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumbs) }}
      />

      <div className="dsp-page-wrapper pb-5">
        {/* =========================================================================
            1. IMMERSIVE FULL-BLEED PACKAGE BANNER SWIPER
            ========================================================================= */}
        <PackageHeroSwiper
          packageDetails={packageDetails}
          slides={heroSlides}
          siteUrl={siteUrl}
          routeLabel={routeLabel}
          durationDays={durationDays}
          durationNights={durationNights}
          heroExcerpt={heroExcerpt}
        />

        {/* =========================================================================
            2. MAIN CONTENT & STICKY BOOKING SIDEBAR
            ========================================================================= */}
        <div className="container pt-4">
          <div className="row g-4 dsp-main-row">
            {/* LEFT CONTENT COLUMN */}
            <div className="col-lg-8">
              {/* Scroll-Spy Sticky Section Navigation */}
              <PackageStickyNav hasGallery={false} />

              {/* OVERVIEW SECTION */}
              <section id="overview" className="dsp-card dsp-section-anchor">
                <div className="dsp-section-head">
                  <div>
                    <h2 className="dsp-section-title">About This Package</h2>
                    <p className="dsp-section-sub">
                      Highlights, experiences, and what makes this {destinationName} trip special
                    </p>
                  </div>
                </div>

                {/* At-a-Glance Highlights Strip */}
                <div className="dsp-glance-grid">
                  <div className="dsp-glance-tile">
                    <i className="fa-solid fa-hotel"></i>
                    <span>Verified Stays</span>
                  </div>
                  <div className="dsp-glance-tile">
                    <i className="fa-solid fa-camera"></i>
                    <span>Sightseeing</span>
                  </div>
                  <div className="dsp-glance-tile">
                    <i className="fa-solid fa-car-side"></i>
                    <span>Transfers</span>
                  </div>
                  <div className="dsp-glance-tile">
                    <i className="fa-solid fa-utensils"></i>
                    <span>Curated Meals</span>
                  </div>
                </div>

                <div
                  className="text-secondary package-description-content"
                  style={{ fontSize: '15px', lineHeight: '1.8' }}
                  dangerouslySetInnerHTML={{ __html: formattedDescription }}
                />

                {packageDetails.tags && (
                  <div className="border-top pt-3 mt-4">
                    <div
                      className="text-uppercase text-muted fw-bold mb-2"
                      style={{ fontSize: '12px', letterSpacing: '0.5px' }}
                    >
                      Package Highlights &amp; Themes
                    </div>
                    <div className="d-flex flex-wrap gap-2">
                      {packageDetails.tags.split(',').map((tag, i) => (
                        <span
                          key={i}
                          className="badge rounded-pill px-3 py-2 fw-medium"
                          style={{
                            background: '#f1f5f9',
                            color: '#334155',
                            border: '1px solid #e2e8f0',
                            fontSize: '13px',
                          }}
                        >
                          #{tag.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </section>

              {/* INTERACTIVE DAY-WISE ITINERARY SECTION */}
              <PackageItinerarySection
                days={preparedItineraryDays}
                durationDays={durationDays}
                durationNights={durationNights}
              />

              {/* SPLIT INCLUSIONS & EXCLUSIONS SECTION */}
              <section id="inclusions" className="dsp-card dsp-section-anchor">
                <div className="dsp-section-head">
                  <div>
                    <h2 className="dsp-section-title">Inclusions &amp; Exclusions</h2>
                    <p className="dsp-section-sub">
                      Complete transparency on everything covered in your holiday package
                    </p>
                  </div>
                </div>

                <div className="row g-3 g-md-4">
                  {/* What's Included */}
                  <div className="col-md-6">
                    <div className="dsp-inc-box">
                      <div className="dsp-inc-header">
                        <i className="bi bi-check-circle-fill"></i>
                        <span>What&apos;s Included</span>
                      </div>
                      <ul className="dsp-check-list">
                        {inclusions && inclusions.length > 0 ? (
                          inclusions.map((inc, i) => (
                            <li key={i}>
                              <i className="bi bi-check-lg text-success fw-bold"></i>
                              <span>{inc}</span>
                            </li>
                          ))
                        ) : (
                          <>
                            <li>
                              <i className="bi bi-check-lg text-success fw-bold"></i>
                              <span>Comfortable hotel or resort accommodation on sharing basis</span>
                            </li>
                            <li>
                              <i className="bi bi-check-lg text-success fw-bold"></i>
                              <span>Daily meals as mentioned in the selected itinerary</span>
                            </li>
                            <li>
                              <i className="bi bi-check-lg text-success fw-bold"></i>
                              <span>All scheduled sightseeing tours &amp; local transfers</span>
                            </li>
                            <li>
                              <i className="bi bi-check-lg text-success fw-bold"></i>
                              <span>Required regional entry permits &amp; guided experiences</span>
                            </li>
                            <li>
                              <i className="bi bi-check-lg text-success fw-bold"></i>
                              <span>24/7 Delta Safari trip coordinator support</span>
                            </li>
                          </>
                        )}
                      </ul>
                    </div>
                  </div>

                  {/* What's Not Included */}
                  <div className="col-md-6">
                    <div className="dsp-exc-box">
                      <div className="dsp-exc-header">
                        <i className="bi bi-x-circle-fill"></i>
                        <span>What&apos;s Not Included</span>
                      </div>
                      <ul className="dsp-check-list">
                        {exclusions && exclusions.length > 0 ? (
                          exclusions.map((exc, i) => (
                            <li key={i}>
                              <i className="bi bi-x-lg text-danger fw-bold"></i>
                              <span>{exc}</span>
                            </li>
                          ))
                        ) : (
                          <>
                            <li>
                              <i className="bi bi-x-lg text-danger fw-bold"></i>
                              <span>Flights, train tickets, or transport not mentioned in itinerary</span>
                            </li>
                            <li>
                              <i className="bi bi-x-lg text-danger fw-bold"></i>
                              <span>Personal expenses such as laundry, tips, and camera fees</span>
                            </li>
                            <li>
                              <i className="bi bi-x-lg text-danger fw-bold"></i>
                              <span>Optional adventure activities or monument tickets not listed</span>
                            </li>
                            <li>
                              <i className="bi bi-x-lg text-danger fw-bold"></i>
                              <span>Anything not explicitly mentioned under inclusions</span>
                            </li>
                          </>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* RECOMMENDED HOTELS & STAYS */}
              <ReferenceHotelsSection
                referenceHotels={packageDetails.reference_hotels}
                destinationName={destinationName}
              />

              {/* TERMS & POLICIES WITH EXPAND ALL */}
              <PackagePoliciesSection policies={packageDetails.policies} />

              {/* PACKAGE FAQS */}
              <PackageFaqSection
                destinationName={destinationName}
                packageTitle={packageDetails.title}
              />
            </div>

            {/* RIGHT STICKY BOOKING SIDEBAR */}
            <div className="col-lg-4 dsp-sidebar-col">
              <PackageBookingSidebar
                packageDetails={packageDetails}
                ogImageUrl={ogImageUrl}
                siteUrl={siteUrl}
              />
            </div>
          </div>

          {/* =========================================================================
              3. BOTTOM FULL-WIDTH CTA BANNER
              ========================================================================= */}
          <section className="dsp-bottom-cta">
            <div className="row align-items-center g-4">
              <div className="col-lg-8">
                <span
                  className="badge rounded-pill px-3 py-1.5 fw-bold mb-2 d-inline-block"
                  style={{ background: 'rgba(255, 255, 255, 0.16)', color: '#fbbf24', fontSize: '12.5px' }}
                >
                  Tailored Holiday Experience
                </span>
                <h2 className="h3 fw-bold text-white mb-2">
                  Ready for an Unforgettable {destinationName} Holiday?
                </h2>
                <p className="text-white text-opacity-75 mb-0" style={{ fontSize: '15px', maxWidth: '640px' }}>
                  Want to adjust the duration, upgrade your resort, or plan a private family or group departure? Our Delta Safari specialists will craft the ideal itinerary for your budget.
                </p>
              </div>
              <div className="col-lg-4 d-flex flex-wrap justify-content-lg-end gap-2.5">
                <Link
                  href="/customized-package"
                  className="btn rounded-pill px-4 py-2.5 fw-bold text-white border-0 shadow-sm"
                  style={{ background: '#ef6614', fontSize: '14px' }}
                >
                  Customize This Package
                </Link>
                <Link
                  href="/contact"
                  className="btn btn-light rounded-pill px-4 py-2.5 fw-bold"
                  style={{ color: '#0b1d3a', fontSize: '14px' }}
                >
                  Talk to Expert
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
