import Link from 'next/link'
import React from 'react'

function PackageCard({ pkg }) {
    const destinationUrl = `/packages/${pkg?.slug}-tours-packages`;
    const imageUrl = pkg?.image
        ? `${process.env.NEXT_PUBLIC_SERVER_URL}${pkg.image.replace(/\\/g, '/')}`
        : `${process.env.NEXT_PUBLIC_PUBLIC_URL}assets/images/noimage.jpg`;

    return (
        <div className="home-scroll-card destination-trending-item">
            <Link
                href={destinationUrl}
                className="card-link-wrapper text-decoration-none"
            >
                <div className="image-container">
                    <img
                        src={imageUrl}
                        alt={pkg?.name || 'Destination'}
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = `${process.env.NEXT_PUBLIC_PUBLIC_URL}assets/images/noimage.jpg`;
                        }}
                    />
                    <div className="card-gradient-scrim"></div>
                </div>
                <div className="card-overlay-content">
                    <h5 className="text-white m-0 text-truncate fw-bold" style={{ fontSize: '18px', fontWeight: 700, textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)' }}>
                        {pkg?.name}
                    </h5>
                    <span className="text-white-50 text-truncate" style={{ fontSize: '15px' }}>
                        {pkg?.showing_text || pkg?.show_text || 'Explore Packages ➔'}
                    </span>
                </div>
            </Link>
        </div>
    )
}

export default PackageCard