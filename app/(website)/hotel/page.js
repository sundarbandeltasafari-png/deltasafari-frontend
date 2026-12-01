import Faq from '@/components/website/home/Faq'
import React from 'react'
import Link from 'next/link'
import { fetchPageSeo } from '@/libs/seoHelper';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata() {
  return await fetchPageSeo('hotel', '/hotel', {
    title: 'Book Hotels & Luxury Stays | Delta Safari',
    description: 'Find and book top hotels, luxury jungle resorts, and comfortable guest stays at the best rates with Delta Safari.',
    keywords: 'hotel booking, sundarban hotels, resorts, luxury stays, delta safari'
  });
}

async function fetchPartnerHotels() {
  const serverBase = (process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3002/').replace(/\/+$/, '');
  try {
    const res = await fetch(`${serverBase}/service/getHotels`, { cache: 'no-store' });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.hotels) ? data.hotels : [];
  } catch (e) {
    return [];
  }
}

async function page() {
    const partnerHotels = await fetchPartnerHotels();
    const serverBase = (process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3002/').replace(/\/+$/, '');
    const resolveHotelImage = (hotel) => {
        const resolveOne = (raw) => {
            if (!raw || typeof raw !== 'string') return null;
            const norm = raw.trim().replace(/\\/g, '/');
            if (!norm) return null;
            if (norm.startsWith('http://') || norm.startsWith('https://')) return norm;
            if (norm.startsWith('/assets/')) return norm;
            return `${serverBase}/${norm.replace(/^\/+/, '')}`;
        };
        const gallery = Array.isArray(hotel?.images) ? hotel.images.filter(Boolean) : [];
        const mainRaw = typeof hotel?.main_image === 'string' ? hotel.main_image.trim().replace(/\\/g, '/') : '';
        const isPlaceholder = !mainRaw || mainRaw.replace(/^\/+/, '').startsWith('assets/img/innerpages/hotel-dt-gallery');
        if (!isPlaceholder) {
            const r = resolveOne(mainRaw);
            if (r) return r;
        }
        if (gallery.length > 0) {
            const g = resolveOne(gallery[0]);
            if (g) return g;
        }
        return resolveOne(mainRaw) || '/assets/img/innerpages/hotel-dt-gallery-img1.jpg';
    };
    const hotelChain = [
        {
            "name": "Amritara",
            "url": "https://images.emtcontent.com/hotel-img/amritara-hotel-hp.png"
        },
        {
            "name": "Byke",
            "url": "https://images.emtcontent.com/hotel-img/the-byke-hotels-hp-logo.webp"
        },
        {
            "name": "RedHouse",
            "url": "https://images.emtcontent.com/hotel-img/tree-house-group-hp-logo.webp"
        },
        {
            "name": "VITS",
            "url": "https://images.emtcontent.com/hotel-img/vits-hotels-hp-logo.webp"
        },
        {
            "name": "Windflower",
            "url": "https://images.emtcontent.com/hotel-img/windflower-hp-logo.webp"
        },
        {
            "name": "Sterling",
            "url": "https://images.emtcontent.com/hotel-img/sterling-hotels-17june24-hp-logo.png"
        },
        {
            "name": "Spree",
            "url": "https://images.emtcontent.com/hotel-img/spree-hotels-hp.png"
        },
        {
            "name": "Hosteller",
            "url": "https://images.emtcontent.com/hotel-img/the-hosteller-hp-logo.webp"
        },
        {
            "name": "Magnus",
            "url": "https://images.emtcontent.com/hotel-img/Magnus-Hotels-logo.png"
        },
        {
            "name": "Suba",
            "url": "https://images.emtcontent.com/hotel-img/Suba-Group-Hotels-27-03-25-logo.webp"
        },
        {
            "name": "Zone",
            "url": "https://images.emtcontent.com/hotel-img/zone-the-park-04-04-25-logo.webp"
        },
        {
            "name": "Lords",
            "url": "https://www.easemytrip.com/images/emt-sale/lords-hotels.png"
        },
        {
            "name": "Aliyaa",
            "url": "https://images.emtcontent.com/hotel-img/Alivaa-logo.webp"
        },
        {
            "name": "FXS",
            "url": "https://images.emtcontent.com/hotel-img/Foxoso-Hotels-logo.webp"
        }
    ]
    const hotelCities = [
        {
            "name": "Delhi",
            "image": "https://images.emtcontent.com/hotel-img/del-sm.webp",
            "categories": [
                "Hotels",
                "Budget Hotels",
                "3 Star Hotels",
                "4 Star Hotels",
                "5 Star Hotels"
            ]
        },
        {
            "name": "Goa",
            "image": "https://images.emtcontent.com/hotel-img/goa-sm.webp",
            "categories": [
                "Hotels",
                "Budget Hotels",
                "3 Star Hotels",
                "4 Star Hotels",
                "5 Star Hotels"
            ]
        },
        {
            "name": "Mumbai",
            "image": "https://images.emtcontent.com/hotel-img/mumb-sm.webp",
            "categories": [
                "Hotels",
                "Budget Hotels",
                "3 Star Hotels",
                "4 Star Hotels",
                "5 Star Hotels"
            ]
        },
        {
            "name": "Shimla",
            "image": "https://images.emtcontent.com/hotel-img/shimla-sm.webp",
            "categories": [
                "Hotels",
                "Budget Hotels",
                "3 Star Hotels",
                "4 Star Hotels",
                "5 Star Hotels"
            ]
        },
        {
            "name": "Manali",
            "image": "https://images.emtcontent.com/hotel-img/manali-sm.webp",
            "categories": [
                "Hotels",
                "Budget Hotels",
                "3 Star Hotels",
                "4 Star Hotels",
                "5 Star Hotels"
            ]
        },
        {
            "name": "Hyderabad",
            "image": "https://images.emtcontent.com/hotel-img/hyd-sm.webp",
            "categories": [
                "Hotels",
                "Budget Hotels",
                "3 Star Hotels",
                "4 Star Hotels",
                "5 Star Hotels"
            ]
        },
        {
            "name": "Chennai",
            "image": "https://images.emtcontent.com/hotel-img/chennai-sm.webp",
            "categories": [
                "Hotels",
                "Budget Hotels",
                "3 Star Hotels",
                "4 Star Hotels",
                "5 Star Hotels"
            ]
        },
        {
            "name": "Kolkata",
            "image": "https://images.emtcontent.com/hotel-img/kolkata-sm.webp",
            "categories": [
                "Hotels",
                "Budget Hotels",
                "3 Star Hotels",
                "4 Star Hotels",
                "5 Star Hotels"
            ]
        },
        {
            "name": "Jaipur",
            "image": "https://images.emtcontent.com/hotel-img/jaipur-sm.webp",
            "categories": [
                "Hotels",
                "Budget Hotels",
                "3 Star Hotels",
                "4 Star Hotels",
                "5 Star Hotels"
            ]
        },
        {
            "name": "Pune",
            "image": "https://images.emtcontent.com/hotel-img/pune-sm.webp",
            "categories": [
                "Hotels",
                "Budget Hotels",
                "3 Star Hotels",
                "4 Star Hotels",
                "5 Star Hotels"
            ]
        },
        {
            "name": "Gurugram",
            "image": "https://images.emtcontent.com/hotel-img/gurgrm-sm.webp",
            "categories": [
                "Hotels",
                "Budget Hotels",
                "3 Star Hotels",
                "4 Star Hotels",
                "5 Star Hotels"
            ]
        },
        {
            "name": "Ahmedabad",
            "image": "https://images.emtcontent.com/hotel-img/ahmd-sm.webp",
            "categories": [
                "Hotels",
                "Budget Hotels",
                "3 Star Hotels",
                "4 Star Hotels",
                "5 Star Hotels"
            ]
        }
    ]
    return (
        <>
            <div className="home2-banner-section package-section breadcrumb-section" style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(assets/img/hotel.png)" }}>
                <div className="container">
                    <div className="banner-content">
                        <h1 className='dancing-script'>Get Your Dream Hotel</h1>
                        <p>Highlights convenience and simplicity, Best for agencies with online & mobile-friendly services.</p>
                    </div>
                </div>
            </div>
            <div className="filter-wrapper filter-wrapper-package">
                <div className="container">
                    <div className="filter-input-wrap hotel m-auto p-0">
                        <form class="filter-input two show">
                            <div class="single-search-box">
                                <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                                    <g>
                                        <path
                                            d="M12.5944 8.99987C12.5944 10.988 10.9826 12.5998 8.99443 12.5998C7.00627 12.5998 5.39465 10.988 5.39465 8.99987C5.39465 7.0117 7.00627 5.40009 8.99443 5.40009C10.9826 5.40009 12.5944 7.0117 12.5944 8.99987Z" />
                                        <path
                                            d="M17.4601 8.4599H16.2564C15.9858 4.86535 13.1291 2.00812 9.53458 1.7372V0.539976C9.53458 0.241723 9.29268 0 8.9946 0C8.69635 0 8.45462 0.241723 8.45462 0.539976V1.7372C4.85986 2.00812 2.00297 4.86535 1.73235 8.4599H0.540018C0.241723 8.4599 0 8.7017 0 8.99987C0 9.29813 0.241723 9.53985 0.539976 9.53985H1.73239C2.00297 13.1344 4.85991 15.9916 8.45441 16.2625V17.4601C8.45441 17.7583 8.69614 18 8.99439 18C9.29251 18 9.53428 17.7583 9.53428 17.4601V16.2625C13.1289 15.9918 15.9858 13.1346 16.2564 9.53985H17.4601C17.7583 9.53985 18 9.29813 18 8.99987C18 8.70175 17.7583 8.4599 17.4601 8.4599ZM8.99443 15.2096C5.56504 15.2094 2.78509 12.4291 2.78509 8.9997C2.78522 5.57014 5.56554 2.7902 8.99494 2.7902C12.4245 2.7902 15.2046 5.57048 15.2046 8.99987C15.2005 12.428 12.4225 15.2058 8.99443 15.2096Z" />
                                    </g>
                                </svg>
                                <div class="custom-select-dropdown destination-dropdown">
                                    <input type="text" readonly value="Where are you going?" />
                                    <div class="input-field-value">
                                        <div class="destination">
                                            <h6>Kolkata</h6>
                                            <span>West Bengal</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="custom-select-wrap three">
                                    <div class="custom-select-search-area">
                                        <i class='bx bx-search'></i>
                                        <input type="text" placeholder="Type Your Destination" />
                                    </div>
                                    <ul class="option-list-destination">
                                        <li>
                                            <div class="tour">
                                                <span>BD</span>
                                            </div>
                                            <div class="destination">
                                                <h6>Kolkata</h6>
                                                <span>West Bengal</span>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="tour">
                                                <span>ID</span>
                                            </div>
                                            <div class="destination">
                                                <h6>Bali Paradaise</h6>
                                                <span>Indonesia</span>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="tour">
                                                <span>NP</span>
                                            </div>
                                            <div class="destination">
                                                <h6>POKHARA</h6>
                                                <span>Nepal</span>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="tour">
                                                <span>IN</span>
                                            </div>
                                            <div class="destination">
                                                <h6>Himachal</h6>
                                                <span>India</span>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="tour">
                                                <span>BR</span>
                                            </div>
                                            <div class="destination">
                                                <h6>Sao Paulo</h6>
                                                <span>Brazil</span>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="tour">
                                                <span>TH</span>
                                            </div>
                                            <div class="destination">
                                                <h6>Bangkok</h6>
                                                <span>Thailand</span>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="tour">
                                                <span>ES</span>
                                            </div>
                                            <div class="destination">
                                                <h6>Barcelona</h6>
                                                <span>Spain</span>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="tour">
                                                <span>AE</span>
                                            </div>
                                            <div class="destination">
                                                <h6>Burj Khalifa</h6>
                                                <span>Dubai</span>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="tour">
                                                <span>US</span>
                                            </div>
                                            <div class="destination">
                                                <h6>New York</h6>
                                                <span>United States</span>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div class="single-search-box date-field ps-0 w-50">
                                <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                                    <g>
                                        <path
                                            d="M16.125 1.28394H14.8913V2.43609C14.9509 2.57307 14.9755 2.72275 14.9629 2.87163C14.9502 3.0205 14.9007 3.16388 14.8188 3.28883C14.7368 3.41379 14.6251 3.51638 14.4936 3.58736C14.3622 3.65834 14.2151 3.69547 14.0657 3.6954C13.9163 3.69533 13.7692 3.65807 13.6378 3.58697C13.5064 3.51587 13.3948 3.41318 13.313 3.28815C13.2312 3.16312 13.1818 3.0197 13.1693 2.87081C13.1567 2.72193 13.1815 2.57227 13.2413 2.43534V1.28409H11.5136V2.43609C11.5733 2.57304 11.598 2.72272 11.5854 2.87159C11.5728 3.02047 11.5234 3.16388 11.4415 3.28887C11.3597 3.41386 11.248 3.5165 11.1165 3.58754C10.9851 3.65858 10.838 3.69577 10.6886 3.69577C10.5392 3.69577 10.3922 3.65858 10.2607 3.58754C10.1293 3.5165 10.0176 3.41386 9.93572 3.28887C9.85387 3.16388 9.80441 3.02047 9.79183 2.87159C9.77924 2.72272 9.80391 2.57304 9.86363 2.43609V1.28394H8.13638V2.43609C8.19609 2.57304 8.22076 2.72272 8.20818 2.87159C8.19559 3.02047 8.14613 3.16388 8.06428 3.28887C7.98242 3.41386 7.87073 3.5165 7.73929 3.58754C7.60784 3.65858 7.46079 3.69577 7.31138 3.69577C7.16197 3.69577 7.01491 3.65858 6.88346 3.58754C6.75202 3.5165 6.64033 3.41386 6.55848 3.28887C6.47662 3.16388 6.42716 3.02047 6.41457 2.87159C6.40199 2.72272 6.42666 2.57304 6.48638 2.43609V1.28394H4.75875V2.43519C4.81852 2.57212 4.84327 2.72178 4.83075 2.87066C4.81823 3.01955 4.76884 3.16297 4.68704 3.288C4.60524 3.41303 4.49359 3.51572 4.36219 3.58682C4.23078 3.65792 4.08373 3.69518 3.93432 3.69525C3.78491 3.69532 3.63784 3.65819 3.50636 3.58721C3.37489 3.51623 3.26315 3.41364 3.18124 3.28868C3.09932 3.16373 3.0498 3.02035 3.03715 2.87148C3.02449 2.7226 3.0491 2.57292 3.10875 2.43594V1.28394H1.875C1.37772 1.28394 0.900806 1.48148 0.549175 1.83311C0.197544 2.18474 0 2.66165 0 3.15894L0 16.0964C4.97191e-05 16.5937 0.19761 17.0706 0.54923 17.4222C0.90085 17.7738 1.37773 17.9714 1.875 17.9714H16.125C16.6223 17.9714 17.0992 17.7738 17.4508 17.4222C17.8024 17.0706 18 16.5937 18 16.0964V3.15894C18 2.66165 17.8025 2.18474 17.4508 1.83311C17.0992 1.48148 16.6223 1.28394 16.125 1.28394ZM17.25 15.9089C17.25 16.257 17.1117 16.5909 16.8656 16.837C16.6194 17.0832 16.2856 17.2214 15.9375 17.2214H2.0625C1.7144 17.2214 1.38056 17.0832 1.13442 16.837C0.888281 16.5909 0.75 16.257 0.75 15.9089V6.34644C0.75 5.99834 0.888281 5.6645 1.13442 5.41836C1.38056 5.17222 1.7144 5.03394 2.0625 5.03394H15.9375C16.2856 5.03394 16.6194 5.17222 16.8656 5.41836C17.1117 5.6645 17.25 5.99834 17.25 6.34644V15.9089Z" />
                                        <path
                                            d="M14.6287 0.591064C14.6287 0.280404 14.3769 0.0285645 14.0662 0.0285645C13.7556 0.0285645 13.5037 0.280404 13.5037 0.591064V2.84106C13.5037 3.15172 13.7556 3.40356 14.0662 3.40356C14.3769 3.40356 14.6287 3.15172 14.6287 2.84106V0.591064Z" />
                                        <path
                                            d="M11.2512 0.591064C11.2512 0.280404 10.9994 0.0285645 10.6887 0.0285645C10.3781 0.0285645 10.1262 0.280404 10.1262 0.591064V2.84106C10.1262 3.15172 10.3781 3.40356 10.6887 3.40356C10.9994 3.40356 11.2512 3.15172 11.2512 2.84106V0.591064Z" />
                                        <path
                                            d="M7.87378 0.591064C7.87378 0.280404 7.62194 0.0285645 7.31128 0.0285645C7.00062 0.0285645 6.74878 0.280404 6.74878 0.591064V2.84106C6.74878 3.15172 7.00062 3.40356 7.31128 3.40356C7.62194 3.40356 7.87378 3.15172 7.87378 2.84106V0.591064Z" />
                                        <path
                                            d="M4.49628 0.591064C4.49628 0.280404 4.24444 0.0285645 3.93378 0.0285645C3.62312 0.0285645 3.37128 0.280404 3.37128 0.591064V2.84106C3.37128 3.15172 3.62312 3.40356 3.93378 3.40356C4.24444 3.40356 4.49628 3.15172 4.49628 2.84106V0.591064Z" />
                                        <path
                                            d="M5.57379 12.859C5.57379 11.841 6.19393 11.266 6.94745 10.9237C6.31772 10.5738 5.93327 9.97518 5.93327 9.23362C5.93327 7.84346 7.14253 6.93768 9.03335 6.93768C10.665 6.93768 12.0754 7.71146 12.0754 9.2562C12.0754 10.0578 11.5991 10.5852 11.0117 10.8392C11.8151 11.133 12.4262 11.8054 12.4262 12.8442C12.4262 14.553 10.7024 15.3177 8.95704 15.3177C7.14785 15.3177 5.57379 14.5132 5.57379 12.859ZM10.4611 12.8062C10.4611 12.1583 10.0752 11.6429 8.99162 11.6429C7.89793 11.6429 7.50868 12.1281 7.50868 12.7625C7.50868 13.578 8.28429 13.9316 8.9993 13.9316C9.72377 13.9316 10.4611 13.636 10.4611 12.8062ZM7.83377 9.24273C7.83377 9.7755 8.13992 10.2237 9.04127 10.2237C9.88592 10.2237 10.171 9.82871 10.171 9.25623C10.171 8.62605 9.6497 8.29207 8.99612 8.29207C8.39034 8.29203 7.83377 8.57565 7.83377 9.24273Z" />
                                    </g>
                                </svg>
                                <div class="custom-select-dropdown" style={{ width: "max-content" }}>
                                    <input type="text" name="daterange" class="hotel-checkin" readonly value="June 16 - June 20" />
                                    <div class="hotel-selected-date-checkin"><h6>9 May</h6><span>Check-In</span></div>
                                </div>
                            </div>
                            <div class="single-search-box date-field ps-0" style={{ width: "max-content" }}>
                                <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                                    <g>
                                        <path
                                            d="M16.125 1.28394H14.8913V2.43609C14.9509 2.57307 14.9755 2.72275 14.9629 2.87163C14.9502 3.0205 14.9007 3.16388 14.8188 3.28883C14.7368 3.41379 14.6251 3.51638 14.4936 3.58736C14.3622 3.65834 14.2151 3.69547 14.0657 3.6954C13.9163 3.69533 13.7692 3.65807 13.6378 3.58697C13.5064 3.51587 13.3948 3.41318 13.313 3.28815C13.2312 3.16312 13.1818 3.0197 13.1693 2.87081C13.1567 2.72193 13.1815 2.57227 13.2413 2.43534V1.28409H11.5136V2.43609C11.5733 2.57304 11.598 2.72272 11.5854 2.87159C11.5728 3.02047 11.5234 3.16388 11.4415 3.28887C11.3597 3.41386 11.248 3.5165 11.1165 3.58754C10.9851 3.65858 10.838 3.69577 10.6886 3.69577C10.5392 3.69577 10.3922 3.65858 10.2607 3.58754C10.1293 3.5165 10.0176 3.41386 9.93572 3.28887C9.85387 3.16388 9.80441 3.02047 9.79183 2.87159C9.77924 2.72272 9.80391 2.57304 9.86363 2.43609V1.28394H8.13638V2.43609C8.19609 2.57304 8.22076 2.72272 8.20818 2.87159C8.19559 3.02047 8.14613 3.16388 8.06428 3.28887C7.98242 3.41386 7.87073 3.5165 7.73929 3.58754C7.60784 3.65858 7.46079 3.69577 7.31138 3.69577C7.16197 3.69577 7.01491 3.65858 6.88346 3.58754C6.75202 3.5165 6.64033 3.41386 6.55848 3.28887C6.47662 3.16388 6.42716 3.02047 6.41457 2.87159C6.40199 2.72272 6.42666 2.57304 6.48638 2.43609V1.28394H4.75875V2.43519C4.81852 2.57212 4.84327 2.72178 4.83075 2.87066C4.81823 3.01955 4.76884 3.16297 4.68704 3.288C4.60524 3.41303 4.49359 3.51572 4.36219 3.58682C4.23078 3.65792 4.08373 3.69518 3.93432 3.69525C3.78491 3.69532 3.63784 3.65819 3.50636 3.58721C3.37489 3.51623 3.26315 3.41364 3.18124 3.28868C3.09932 3.16373 3.0498 3.02035 3.03715 2.87148C3.02449 2.7226 3.0491 2.57292 3.10875 2.43594V1.28394H1.875C1.37772 1.28394 0.900806 1.48148 0.549175 1.83311C0.197544 2.18474 0 2.66165 0 3.15894L0 16.0964C4.97191e-05 16.5937 0.19761 17.0706 0.54923 17.4222C0.90085 17.7738 1.37773 17.9714 1.875 17.9714H16.125C16.6223 17.9714 17.0992 17.7738 17.4508 17.4222C17.8024 17.0706 18 16.5937 18 16.0964V3.15894C18 2.66165 17.8025 2.18474 17.4508 1.83311C17.0992 1.48148 16.6223 1.28394 16.125 1.28394ZM17.25 15.9089C17.25 16.257 17.1117 16.5909 16.8656 16.837C16.6194 17.0832 16.2856 17.2214 15.9375 17.2214H2.0625C1.7144 17.2214 1.38056 17.0832 1.13442 16.837C0.888281 16.5909 0.75 16.257 0.75 15.9089V6.34644C0.75 5.99834 0.888281 5.6645 1.13442 5.41836C1.38056 5.17222 1.7144 5.03394 2.0625 5.03394H15.9375C16.2856 5.03394 16.6194 5.17222 16.8656 5.41836C17.1117 5.6645 17.25 5.99834 17.25 6.34644V15.9089Z" />
                                        <path
                                            d="M14.6287 0.591064C14.6287 0.280404 14.3769 0.0285645 14.0662 0.0285645C13.7556 0.0285645 13.5037 0.280404 13.5037 0.591064V2.84106C13.5037 3.15172 13.7556 3.40356 14.0662 3.40356C14.3769 3.40356 14.6287 3.15172 14.6287 2.84106V0.591064Z" />
                                        <path
                                            d="M11.2512 0.591064C11.2512 0.280404 10.9994 0.0285645 10.6887 0.0285645C10.3781 0.0285645 10.1262 0.280404 10.1262 0.591064V2.84106C10.1262 3.15172 10.3781 3.40356 10.6887 3.40356C10.9994 3.40356 11.2512 3.15172 11.2512 2.84106V0.591064Z" />
                                        <path
                                            d="M7.87378 0.591064C7.87378 0.280404 7.62194 0.0285645 7.31128 0.0285645C7.00062 0.0285645 6.74878 0.280404 6.74878 0.591064V2.84106C6.74878 3.15172 7.00062 3.40356 7.31128 3.40356C7.62194 3.40356 7.87378 3.15172 7.87378 2.84106V0.591064Z" />
                                        <path
                                            d="M4.49628 0.591064C4.49628 0.280404 4.24444 0.0285645 3.93378 0.0285645C3.62312 0.0285645 3.37128 0.280404 3.37128 0.591064V2.84106C3.37128 3.15172 3.62312 3.40356 3.93378 3.40356C4.24444 3.40356 4.49628 3.15172 4.49628 2.84106V0.591064Z" />
                                        <path
                                            d="M5.57379 12.859C5.57379 11.841 6.19393 11.266 6.94745 10.9237C6.31772 10.5738 5.93327 9.97518 5.93327 9.23362C5.93327 7.84346 7.14253 6.93768 9.03335 6.93768C10.665 6.93768 12.0754 7.71146 12.0754 9.2562C12.0754 10.0578 11.5991 10.5852 11.0117 10.8392C11.8151 11.133 12.4262 11.8054 12.4262 12.8442C12.4262 14.553 10.7024 15.3177 8.95704 15.3177C7.14785 15.3177 5.57379 14.5132 5.57379 12.859ZM10.4611 12.8062C10.4611 12.1583 10.0752 11.6429 8.99162 11.6429C7.89793 11.6429 7.50868 12.1281 7.50868 12.7625C7.50868 13.578 8.28429 13.9316 8.9993 13.9316C9.72377 13.9316 10.4611 13.636 10.4611 12.8062ZM7.83377 9.24273C7.83377 9.7755 8.13992 10.2237 9.04127 10.2237C9.88592 10.2237 10.171 9.82871 10.171 9.25623C10.171 8.62605 9.6497 8.29207 8.99612 8.29207C8.39034 8.29203 7.83377 8.57565 7.83377 9.24273Z" />
                                    </g>
                                </svg>
                                <div class="custom-select-dropdown" style={{ width: "max-content" }}>
                                    <input type="text" name="daterange" class="hotel-checkin" readonly value="June 16 - June 20" />
                                    <div class="hotel-selected-date-checkout"><h6>16 June</h6><span>Check-Out</span></div>
                                </div>
                            </div>
                            <div class="single-search-box room-field" style={{borderRight: "none"}}>
                                <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M9.00003 1.52136C4.02939 1.52136 0 5.55075 0 10.5214C0 12.6873 0.765549 14.6746 2.04035 16.2275C2.23702 14.6528 3.80989 13.3209 6.01543 12.6901C6.82119 13.4409 7.86199 13.8964 8.99997 13.8964C10.1112 13.8964 11.1316 13.4638 11.9292 12.7445C14.1538 13.4304 15.6928 14.8401 15.7434 16.4787C17.1465 14.8914 18 12.8067 18 10.5214C18 5.55075 13.9706 1.52136 9.00003 1.52136ZM9.00003 12.8306C8.42549 12.8306 7.88412 12.6727 7.40341 12.3993C6.24498 11.7401 5.44736 10.3912 5.44736 8.83383C5.44736 6.63003 7.04103 4.83703 9.00003 4.83703C10.9592 4.83703 12.5527 6.63003 12.5527 8.83383C12.5527 10.4151 11.7301 11.7807 10.5429 12.4284C10.0751 12.6835 9.55325 12.8306 9.00003 12.8306Z" />
                                </svg>
                                <div class="custom-select-dropdown">
                                    <h6><span id="adult-qty">1</span> Adults, <span id="child-qty">0</span> Child</h6>
                                    <span><strong>1</strong> Room</span>
                                </div>
                                <div class="custom-select-wrap">
                                    <div class="title-area">
                                        <h6>Guest & Room</h6>
                                        <span>Start the journey with someone special.</span>
                                    </div>
                                    <ul class="room-list">
                                        <li class="single-room">
                                            <div class="room-title">
                                                <h6>Room-1</h6>
                                                <div class="room-delete-btn">
                                                    <svg width="15" height="15" viewBox="0 0 15 15" xmlns="http://www.w3.org/2000/svg">
                                                        <g>
                                                            <path
                                                                d="M10.3097 15H4.6902C4.12797 14.9919 3.58952 14.7719 3.18254 14.3839C2.77556 13.9959 2.53004 13.4686 2.49507 12.9074L1.82921 2.7805C1.8258 2.70708 1.83698 2.6337 1.86209 2.56463C1.88721 2.49555 1.92578 2.43214 1.97556 2.37806C2.02684 2.32201 2.08893 2.27691 2.15809 2.24548C2.22724 2.21404 2.30205 2.19692 2.378 2.19513H12.6219C12.6972 2.19496 12.7717 2.21027 12.8407 2.24011C12.9098 2.26995 12.972 2.31368 13.0235 2.36858C13.075 2.42348 13.1146 2.48837 13.1399 2.55924C13.1652 2.6301 13.1757 2.70541 13.1707 2.7805L12.5341 12.9074C12.4988 13.4736 12.2491 14.0051 11.8359 14.3938C11.4228 14.7825 10.877 14.9993 10.3097 15ZM2.99263 3.29269L3.55605 12.8415C3.57466 13.1294 3.70232 13.3995 3.91303 13.5966C4.12374 13.7937 4.40166 13.9031 4.6902 13.9025H10.3097C10.5978 13.9013 10.8747 13.7914 11.085 13.5946C11.2954 13.3978 11.4236 13.1288 11.4439 12.8415L12.0366 3.32928L2.99263 3.29269Z" />
                                                            <path
                                                                d="M14.0853 3.29269H0.914505C0.768959 3.29269 0.629374 3.23488 0.526457 3.13196C0.423541 3.02904 0.365723 2.88946 0.365723 2.74391C0.365723 2.59837 0.423541 2.45878 0.526457 2.35586C0.629374 2.25295 0.768959 2.19513 0.914505 2.19513H14.0853C14.2308 2.19513 14.3704 2.25295 14.4733 2.35586C14.5762 2.45878 14.6341 2.59837 14.6341 2.74391C14.6341 2.88946 14.5762 3.02904 14.4733 3.13196C14.3704 3.23488 14.2308 3.29269 14.0853 3.29269Z" />
                                                            <path
                                                                d="M9.69514 3.29269H5.30489C5.15993 3.2908 5.02144 3.23237 4.91893 3.12986C4.81643 3.02735 4.758 2.88887 4.7561 2.74391V1.42683C4.76538 1.05133 4.91868 0.693778 5.18428 0.428179C5.44988 0.16258 5.80744 0.00927579 6.18294 0H8.81709C9.19884 0.00954664 9.56173 0.167932 9.82831 0.441348C10.0949 0.714765 10.244 1.08155 10.2439 1.46342V2.74391C10.242 2.88887 10.1836 3.02735 10.0811 3.12986C9.97858 3.23237 9.8401 3.2908 9.69514 3.29269ZM5.85367 2.19513H9.14636V1.46342C9.14636 1.37609 9.11167 1.29234 9.04992 1.23059C8.98817 1.16884 8.90442 1.13415 8.81709 1.13415H6.18294C6.09561 1.13415 6.01186 1.16884 5.95011 1.23059C5.88836 1.29234 5.85367 1.37609 5.85367 1.46342V2.19513ZM9.69514 12.0732C9.55018 12.0713 9.4117 12.0129 9.30919 11.9104C9.20668 11.8079 9.14825 11.6694 9.14636 11.5244V5.67075C9.14636 5.5252 9.20418 5.38562 9.30709 5.2827C9.41001 5.17978 9.54959 5.12196 9.69514 5.12196C9.84069 5.12196 9.98027 5.17978 10.0832 5.2827C10.1861 5.38562 10.2439 5.5252 10.2439 5.67075V11.5244C10.242 11.6694 10.1836 11.8079 10.0811 11.9104C9.97858 12.0129 9.8401 12.0713 9.69514 12.0732ZM5.30489 12.0732C5.15993 12.0713 5.02144 12.0129 4.91893 11.9104C4.81643 11.8079 4.758 11.6694 4.7561 11.5244V5.67075C4.7561 5.5252 4.81392 5.38562 4.91684 5.2827C5.01975 5.17978 5.15934 5.12196 5.30489 5.12196C5.45043 5.12196 5.59002 5.17978 5.69293 5.2827C5.79585 5.38562 5.85367 5.5252 5.85367 5.67075V11.5244C5.85177 11.6694 5.79335 11.8079 5.69084 11.9104C5.58833 12.0129 5.44984 12.0713 5.30489 12.0732ZM7.50001 12.0732C7.35506 12.0713 7.21657 12.0129 7.11406 11.9104C7.01155 11.8079 6.95313 11.6694 6.95123 11.5244V5.67075C6.95123 5.5252 7.00905 5.38562 7.11197 5.2827C7.21488 5.17978 7.35447 5.12196 7.50001 5.12196C7.64556 5.12196 7.78514 5.17978 7.88806 5.2827C7.99098 5.38562 8.04879 5.5252 8.04879 5.67075V11.5244C8.0469 11.6694 7.98847 11.8079 7.88596 11.9104C7.78346 12.0129 7.64497 12.0713 7.50001 12.0732Z" />
                                                        </g>
                                                    </svg>
                                                </div>
                                            </div>
                                            <ul class="guest-count">
                                                <li class="single-item">
                                                    <div class="title">
                                                        <h6>Adult</h6>
                                                        <span>16 years+</span>
                                                    </div>
                                                    <div class="quantity-counter">
                                                        <a href="#" data-type="adult" class="guest-quantity__minus"><i class="bi bi-dash"></i></a>
                                                        <input name="adult_quantity" type="text" class="quantity__input"
                                                            value="1" />
                                                        <a href="#" data-type="adult" class="guest-quantity__plus"><i class="bi bi-plus"></i></a>
                                                    </div>
                                                </li>
                                                <li class="single-item">
                                                    <div class="title">
                                                        <h6>Children</h6>
                                                        <span>0-16 years</span>
                                                    </div>
                                                    <div class="quantity-counter">
                                                        <a href="#" data-type="child" class="guest-quantity__minus"><i class="bi bi-dash"></i></a>
                                                        <input name="child_quantity" type="text" class="quantity__input"
                                                            value="0" />
                                                        <a href="#" data-type="child" class="guest-quantity__plus"><i class="bi bi-plus"></i></a>
                                                    </div>
                                                </li>
                                            </ul>
                                        </li>
                                    </ul>
                                    <button type="button" class="primary-btn1 two add-btn">
                                        <span>
                                            <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M6 4H10V6H6V10H4V6H0V4H4V0H6V4Z" />
                                            </svg>
                                            Add Another Room
                                        </span>
                                        <span>
                                            <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M6 4H10V6H6V10H4V6H0V4H4V0H6V4Z" />
                                            </svg>
                                            Add Another Room
                                        </span>
                                    </button>
                                </div>
                            </div>
                            <button type="submit" class="primary-btn1" style={{ width: "stretch" }}>
                                <span>
                                    <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                                        <g>
                                            <path
                                                d="M17.7799 16.746L14.6861 13.7226L14.6137 13.6126C14.4774 13.4781 14.2936 13.4028 14.1022 13.4028C13.9107 13.4028 13.7269 13.4781 13.5906 13.6126C10.9613 16.0246 6.91095 16.1554 4.12376 13.9188C1.33658 11.6821 0.680209 7.7696 2.58814 4.77921C4.49607 1.78882 8.37732 0.64519 11.6585 2.10734C14.9396 3.56949 16.5993 7.18566 15.539 10.555C15.5016 10.675 15.4972 10.8029 15.5262 10.9251C15.5552 11.0474 15.6166 11.1597 15.7039 11.2501C15.7921 11.3421 15.9027 11.4097 16.0248 11.4463C16.1469 11.4829 16.2764 11.4872 16.4007 11.4589C16.5243 11.4317 16.6387 11.3725 16.7323 11.2872C16.8258 11.202 16.8954 11.0936 16.934 10.973C18.1996 6.97472 16.2878 2.6716 12.434 0.848041C8.58017 -0.975514 3.94271 0.225775 1.52009 3.67706C-0.902526 7.12835 -0.382565 11.7918 2.74388 14.6518C5.87033 17.5118 10.6646 17.7083 14.0273 15.1173L16.7667 17.7955C16.9042 17.9276 17.0875 18.0014 17.2782 18.0014C17.4689 18.0014 17.6522 17.9276 17.7897 17.7955C17.8568 17.7298 17.9101 17.6513 17.9465 17.5648C17.9829 17.4782 18.0016 17.3852 18.0016 17.2913C18.0016 17.1974 17.9829 17.1045 17.9465 17.0179C17.9101 16.9313 17.8568 16.8529 17.7897 16.7872L17.7799 16.746Z" />
                                        </g>
                                    </svg>
                                    SEARCH
                                </span>
                                <span>
                                    <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
                                        <g>
                                            <path
                                                d="M17.7799 16.746L14.6861 13.7226L14.6137 13.6126C14.4774 13.4781 14.2936 13.4028 14.1022 13.4028C13.9107 13.4028 13.7269 13.4781 13.5906 13.6126C10.9613 16.0246 6.91095 16.1554 4.12376 13.9188C1.33658 11.6821 0.680209 7.7696 2.58814 4.77921C4.49607 1.78882 8.37732 0.64519 11.6585 2.10734C14.9396 3.56949 16.5993 7.18566 15.539 10.555C15.5016 10.675 15.4972 10.8029 15.5262 10.9251C15.5552 11.0474 15.6166 11.1597 15.7039 11.2501C15.7921 11.3421 15.9027 11.4097 16.0248 11.4463C16.1469 11.4829 16.2764 11.4872 16.4007 11.4589C16.5243 11.4317 16.6387 11.3725 16.7323 11.2872C16.8258 11.202 16.8954 11.0936 16.934 10.973C18.1996 6.97472 16.2878 2.6716 12.434 0.848041C8.58017 -0.975514 3.94271 0.225775 1.52009 3.67706C-0.902526 7.12835 -0.382565 11.7918 2.74388 14.6518C5.87033 17.5118 10.6646 17.7083 14.0273 15.1173L16.7667 17.7955C16.9042 17.9276 17.0875 18.0014 17.2782 18.0014C17.4689 18.0014 17.6522 17.9276 17.7897 17.7955C17.8568 17.7298 17.9101 17.6513 17.9465 17.5648C17.9829 17.4782 18.0016 17.3852 18.0016 17.2913C18.0016 17.1974 17.9829 17.1045 17.9465 17.0179C17.9101 16.9313 17.8568 16.8529 17.7897 16.7872L17.7799 16.746Z" />
                                        </g>
                                    </svg>
                                    SEARCH
                                </span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            <div className="destination-dt-travel-season-section mb-100 mt-5" style={{ top: "100px", position: "relative" }} id="scroll-section">
                <div className="container">
                    {partnerHotels.length > 0 && (
                        <div className="mb-5">
                            <h2 className='mt-4 mb-3'>Featured Partner Hotels &amp; Eco Resorts</h2>
                            <div className="row g-4">
                                {partnerHotels.map((hotel) => (
                                    <div key={hotel.id} className="col-12 col-md-6 col-lg-4">
                                        <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                                            <Link href={`/hotel/${hotel.slug || hotel.id}`} className="d-block position-relative" style={{ height: '210px', backgroundColor: '#f1f5f9' }}>
                                                <img
                                                    src={resolveHotelImage(hotel)}
                                                    alt={hotel.name}
                                                    className="w-100 h-100 object-fit-cover"
                                                />
                                                <span className="badge bg-warning text-dark fw-bold position-absolute top-0 start-0 m-3 rounded-pill px-3 py-1">
                                                    ★ {hotel.star_rating || 4} Star
                                                </span>
                                                <span className="badge bg-dark bg-opacity-75 text-white position-absolute top-0 end-0 m-3 rounded-pill px-3 py-1">
                                                    {hotel.hotel_type || 'Resort'}
                                                </span>
                                            </Link>
                                            <div className="card-body d-flex flex-column justify-content-between">
                                                <div>
                                                    <h5 className="fw-bold text-dark mb-1">
                                                        <Link href={`/hotel/${hotel.slug || hotel.id}`} className="text-dark text-decoration-none">
                                                            {hotel.name}
                                                        </Link>
                                                    </h5>
                                                    <p className="text-muted small mb-2">
                                                        {hotel.address || hotel.city_name || hotel.zone_name || 'Sundarban'}
                                                    </p>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between pt-2 border-top">
                                                    <div>
                                                        <span className="fw-bold text-primary">
                                                            ₹{hotel.starting_price ? Number(hotel.starting_price).toLocaleString('en-IN') : '2,800'}
                                                        </span>
                                                        <small className="text-muted"> / night</small>
                                                    </div>
                                                    <Link href={`/hotel/${hotel.slug || hotel.id}`} className="btn btn-sm btn-outline-primary rounded-pill px-3 fw-semibold">
                                                        View Details
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    <h2 className='mt-4 mb-3'>Book Hotels At Popular Destinations</h2>
                    <div className="row g-1">
                        {hotelCities.map((city, index) => {
                            return <div key={index} className="col-6 col-md-6 col-lg-4 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms" style={{ visibility: "visible", animationDuration: "1500ms", animationDelay: "200ms" }}>
                                <div className="hotel-card row m-2">
                                    <div className="hotel-img-wrap p-0 col-md-5">
                                        <a href="/hotel" className="hotel-img">
                                            <img src={city.image} alt={city.name ? `${city.name} Hotels & Resorts - Delta Safari` : "Hotel Destination"} style={{ height: "130px", width: "100%" }} />
                                        </a>
                                    </div>
                                    <div className="hotel-content col-md-7 pb-0 pt-2">
                                        <div className="location-area flex-column mb-0 gap-1">
                                            <div className="location w-100 mb-2">
                                                <svg width="25" height="25" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M6.83615 0C3.77766 0 1.28891 2.48879 1.28891 5.54892C1.28891 7.93837 4.6241 11.8351 6.05811 13.3994C6.25669 13.6175 6.54154 13.7411 6.83615 13.7411C7.13076 13.7411 7.41561 13.6175 7.6142 13.3994C9.04821 11.8351 12.3834 7.93833 12.3834 5.54892C12.3834 2.48879 9.89464 0 6.83615 0ZM7.31469 13.1243C7.18936 13.2594 7.02008 13.3342 6.83615 13.3342C6.65222 13.3342 6.48295 13.2594 6.35761 13.1243C4.95614 11.5959 1.69584 7.79515 1.69584 5.54896C1.69584 2.7134 4.00067 0.406933 6.83615 0.406933C9.67164 0.406933 11.9765 2.7134 11.9765 5.54896C11.9765 7.79515 8.71617 11.5959 7.31469 13.1243Z"></path>
                                                    <path d="M6.83618 8.54554C8.4624 8.54554 9.7807 7.22723 9.7807 5.60102C9.7807 3.9748 8.4624 2.65649 6.83618 2.65649C5.20997 2.65649 3.89166 3.9748 3.89166 5.60102C3.89166 7.22723 5.20997 8.54554 6.83618 8.54554Z"></path>
                                                </svg>
                                                <a style={{ fontSize: "19px" }} href="/">{city.name}</a>
                                            </div>
                                            <ul className="hotel-feature-list mb-0">
                                                <li>
                                                    <span>Hotels</span>
                                                </li>
                                                <li>
                                                    <span>Budget Hotels</span>
                                                </li>
                                                <li>
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star w-3.5 h-3.5 fill-yellow-500 stroke-yellow-500" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" style={{ color: "#f0b100" }}></path></svg>
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star w-3.5 h-3.5 fill-yellow-500 stroke-yellow-500" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" style={{ color: "#f0b100" }}></path></svg>
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star w-3.5 h-3.5 fill-yellow-500 stroke-yellow-500" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" style={{ color: "#f0b100" }}></path></svg>
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star w-3.5 h-3.5 fill-yellow-500 stroke-yellow-500" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" style={{ color: "#f0b100" }}></path></svg>
                                                    <span>Hotel</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        })};
                    </div>
                    <div className="btn-and-price-area mt-4 d-flex justify-content-center">
                        <a href="/packages" className="primary-btn1">
                            <span>
                                View More
                                <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9.73535 1.14746C9.57033 1.97255 9.32924 3.26406 9.24902 4.66797C9.16817 6.08312 9.25559 7.5453 9.70214 8.73633C9.84754 9.12406 9.65129 9.55659 9.26367 9.70215C8.9001 9.83849 8.4969 9.67455 8.32812 9.33398L8.29785 9.26367L8.19921 8.98438C7.73487 7.5758 7.67054 5.98959 7.75097 4.58203C7.77875 4.09598 7.82525 3.62422 7.87988 3.17969L1.53027 9.53027C1.23738 9.82317 0.762615 9.82317 0.469722 9.53027C0.176829 9.23738 0.176829 8.76262 0.469722 8.46973L6.83593 2.10254C6.3319 2.16472 5.79596 2.21841 5.25 2.24902C3.8302 2.32862 2.2474 2.26906 0.958003 1.79102L0.704097 1.68945L0.635738 1.65527C0.303274 1.47099 0.157578 1.06102 0.310542 0.704102C0.463655 0.347333 0.860941 0.170391 1.22363 0.28418L1.29589 0.310547L1.48828 0.387695C2.47399 0.751207 3.79966 0.827571 5.16601 0.750977C6.60111 0.670504 7.97842 0.428235 8.86132 0.262695L9.95312 0.0585938L9.73535 1.14746Z"></path>
                                </svg>
                            </span>
                            <span>
                                View More
                                <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9.73535 1.14746C9.57033 1.97255 9.32924 3.26406 9.24902 4.66797C9.16817 6.08312 9.25559 7.5453 9.70214 8.73633C9.84754 9.12406 9.65129 9.55659 9.26367 9.70215C8.9001 9.83849 8.4969 9.67455 8.32812 9.33398L8.29785 9.26367L8.19921 8.98438C7.73487 7.5758 7.67054 5.98959 7.75097 4.58203C7.77875 4.09598 7.82525 3.62422 7.87988 3.17969L1.53027 9.53027C1.23738 9.82317 0.762615 9.82317 0.469722 9.53027C0.176829 9.23738 0.176829 8.76262 0.469722 8.46973L6.83593 2.10254C6.3319 2.16472 5.79596 2.21841 5.25 2.24902C3.8302 2.32862 2.2474 2.26906 0.958003 1.79102L0.704097 1.68945L0.635738 1.65527C0.303274 1.47099 0.157578 1.06102 0.310542 0.704102C0.463655 0.347333 0.860941 0.170391 1.22363 0.28418L1.29589 0.310547L1.48828 0.387695C2.47399 0.751207 3.79966 0.827571 5.16601 0.750977C6.60111 0.670504 7.97842 0.428235 8.86132 0.262695L9.95312 0.0585938L9.73535 1.14746Z"></path>
                                </svg>
                            </span>
                        </a>
                    </div>
                </div>
            </div>
            <div className="home2-about-section mb-100 mt-4">
                <div className="container">
                    <div className="service-area wow animate fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms" style={{ visibility: "visible", animationDuration: "1500ms", animationDelay: "200ms" }}>
                        <h3 className='mb-3'>Our Top Hotel Chains</h3>
                        <div className="row row-cols-xl-6 row-cols-lg-5 row-cols-md-3 row-cols-sm-2 row-cols-1 g-xxl-4 g-xl-3 g-lg-3 g-4">
                            {hotelChain.map((elem, index) => {
                                return <div key={index} className="col">
                                    <div className="single-service">
                                        <a href="/packages">
                                            <img src={elem.url} alt={elem.name ? `${elem.name} Hotel Chain Partner - Delta Safari` : "Hotel Partner"} style={{ width: "50px", height: "50px", objectFit: "cover" }} />
                                            {elem.name}
                                        </a>
                                    </div>
                                </div>
                            })}
                        </div>
                    </div>
                </div>
            </div>
            <div className="about-section pt-100 mb-100">
                <div className="container">
                    <div className="about-wrapper">
                        <div className="row align-items-center justify-content-between">
                            <div className="col-xl-6 col-lg-7 wow animate fadeInLeft" data-wow-delay="200ms" data-wow-duration="1500ms" style={{ visibility: "visible", animationDuration: "1500ms", animationDelay: "200ms" }}>
                                <div className="about-content">
                                    <div className="section-title">
                                        <h2>Why We’re Best Agency</h2>
                                        <h4>Welcome to Delta Safari – Your Gateway to Unforgettable Journeys!</h4>
                                        <p>Delta Safari is a trusted name in the travel industry, offering seamless travel planning, personalized itineraries, and unforgettable adventures. With years of experience and a network of global partners, we ensure a hassle-free and memorable journey for every traveler.</p>
                                        <p>We believe that travel is more than just moving from one place to another—it’s about discovering new cultures, creating unforgettable experiences, and making lifelong memories.</p>
                                    </div>
                                    <div className="founder-area">
                                        <div className="btn-and-price-area mt-4 d-flex justify-content-center">
                                            <a href="/packages" className="primary-btn1">
                                                <span>
                                                    View More
                                                    <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M9.73535 1.14746C9.57033 1.97255 9.32924 3.26406 9.24902 4.66797C9.16817 6.08312 9.25559 7.5453 9.70214 8.73633C9.84754 9.12406 9.65129 9.55659 9.26367 9.70215C8.9001 9.83849 8.4969 9.67455 8.32812 9.33398L8.29785 9.26367L8.19921 8.98438C7.73487 7.5758 7.67054 5.98959 7.75097 4.58203C7.77875 4.09598 7.82525 3.62422 7.87988 3.17969L1.53027 9.53027C1.23738 9.82317 0.762615 9.82317 0.469722 9.53027C0.176829 9.23738 0.176829 8.76262 0.469722 8.46973L6.83593 2.10254C6.3319 2.16472 5.79596 2.21841 5.25 2.24902C3.8302 2.32862 2.2474 2.26906 0.958003 1.79102L0.704097 1.68945L0.635738 1.65527C0.303274 1.47099 0.157578 1.06102 0.310542 0.704102C0.463655 0.347333 0.860941 0.170391 1.22363 0.28418L1.29589 0.310547L1.48828 0.387695C2.47399 0.751207 3.79966 0.827571 5.16601 0.750977C6.60111 0.670504 7.97842 0.428235 8.86132 0.262695L9.95312 0.0585938L9.73535 1.14746Z"></path>
                                                    </svg>
                                                </span>
                                                <span>
                                                    View More
                                                    <svg width="10" height="10" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M9.73535 1.14746C9.57033 1.97255 9.32924 3.26406 9.24902 4.66797C9.16817 6.08312 9.25559 7.5453 9.70214 8.73633C9.84754 9.12406 9.65129 9.55659 9.26367 9.70215C8.9001 9.83849 8.4969 9.67455 8.32812 9.33398L8.29785 9.26367L8.19921 8.98438C7.73487 7.5758 7.67054 5.98959 7.75097 4.58203C7.77875 4.09598 7.82525 3.62422 7.87988 3.17969L1.53027 9.53027C1.23738 9.82317 0.762615 9.82317 0.469722 9.53027C0.176829 9.23738 0.176829 8.76262 0.469722 8.46973L6.83593 2.10254C6.3319 2.16472 5.79596 2.21841 5.25 2.24902C3.8302 2.32862 2.2474 2.26906 0.958003 1.79102L0.704097 1.68945L0.635738 1.65527C0.303274 1.47099 0.157578 1.06102 0.310542 0.704102C0.463655 0.347333 0.860941 0.170391 1.22363 0.28418L1.29589 0.310547L1.48828 0.387695C2.47399 0.751207 3.79966 0.827571 5.16601 0.750977C6.60111 0.670504 7.97842 0.428235 8.86132 0.262695L9.95312 0.0585938L9.73535 1.14746Z"></path>
                                                    </svg>
                                                </span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-5 d-lg-block d-none wow animate fadeInRight" data-wow-delay="200ms" data-wow-duration="1500ms" style={{ visibility: "visible", animationDuration: "1500ms", animationDelay: "200ms" }}>
                                <div className="about-img">
                                    <img src="assets/img/home3/about-img.png" alt="Delta Safari Luxury Stays & Eco Resort Experience" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="about-why-choose-section mb-100">
                <div className="container">
                    <div className="row justify-content-start mb-50 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms" style={{ visibility: "visible", animationDuration: "1500ms", animationDelay: "200ms" }}>
                        <div className="col-lg-8">
                            <div className="section-title text-start">
                                <h2>Benefits of Booking With Us</h2>
                                <p className='m-0'>Discover the unrivalled benefits that promise memorable journeys all along.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row g-xl-4 g-lg-3 g-4">
                        <div className="col-lg-3 col-sm-6 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms" style={{ visibility: "visible", animationDuration: "1500ms", animationDelay: "200ms" }}>
                            <div className="why-choose-card">
                                <svg width="50" height="50" viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M35.4081 30.5529L32.5878 38.1096C32.1995 39.1501 31.5928 40.107 30.8484 39.3186C30.6269 39.084 30.4387 38.7694 30.4738 38.4237L31.0957 32.291C31.0973 32.2737 31.1035 32.2571 31.1138 32.2431C31.1241 32.229 31.138 32.2181 31.154 32.2114L35.2782 30.4294C35.2957 30.4216 35.3152 30.4192 35.334 30.4226C35.3529 30.4259 35.3703 30.4348 35.384 30.4482C35.4129 30.4757 35.422 30.5155 35.4081 30.5529ZM30.06 46.0639V48.1646C30.0606 48.2148 30.0808 48.2628 30.1163 48.2983C30.1518 48.3338 30.1997 48.3539 30.2499 48.3545H32.5924C32.6426 48.3539 32.6906 48.3337 32.7261 48.2982C32.7615 48.2627 32.7817 48.2148 32.7823 48.1646V46.0639C32.7823 46.0381 32.772 46.0133 32.7538 45.9951C32.7355 45.9768 32.7108 45.9665 32.6849 45.9665H30.1575C30.1317 45.9665 30.1069 45.9768 30.0887 45.995C30.0704 46.0133 30.0601 46.0381 30.06 46.0639ZM17.2166 46.0639V48.1646C17.2166 48.2678 17.3034 48.3545 17.4065 48.3545H19.749C19.7992 48.3539 19.8472 48.3337 19.8827 48.2982C19.9181 48.2627 19.9383 48.2148 19.9389 48.1646V46.0639C19.9389 46.0381 19.9286 46.0133 19.9104 45.9951C19.8921 45.9768 19.8674 45.9665 19.8415 45.9665H17.3141C17.2883 45.9665 17.2635 45.9768 17.2453 45.995C17.227 46.0133 17.2167 46.0381 17.2166 46.0639ZM48.8359 14.7499C47.5238 11.5883 40.2918 12.6608 36.7021 13.3925C36.6826 13.3963 36.6647 13.4061 36.651 13.4205C36.6372 13.4349 36.6283 13.4532 36.6254 13.4729C36.6222 13.4925 36.6251 13.5127 36.6338 13.5307C36.6425 13.5486 36.6566 13.5633 36.674 13.5729C37.0663 13.7934 37.4137 14.0856 37.6981 14.4344C37.709 14.4481 37.7235 14.4586 37.74 14.4646C37.7565 14.4707 37.7743 14.472 37.7915 14.4686C40.0989 14.0371 42.1252 13.8335 43.7602 13.8734C48.2883 13.9839 48.9629 15.729 45.8351 19.0013C44.9797 19.8962 43.8717 20.8496 42.5489 21.833C42.535 21.8431 42.524 21.8567 42.5172 21.8726C42.5104 21.8884 42.5081 21.9057 42.5103 21.9228C42.5122 21.9399 42.5186 21.9562 42.5289 21.97C42.5393 21.9837 42.5532 21.9944 42.5691 22.0009L43.7055 22.4811C43.7387 22.4951 43.7742 22.4906 43.8028 22.4686C44.9673 21.573 45.9589 20.7007 46.7507 19.8723C48.616 17.9211 49.4126 16.1394 48.8359 14.7499ZM41.4401 22.6252C40.9926 22.4911 40.5399 22.4305 40.0874 22.4435C39.0336 22.4737 38.3558 22.8574 37.4704 23.3032C37.4557 23.3109 37.4391 23.3146 37.4224 23.3139C37.4058 23.3132 37.3896 23.3081 37.3755 23.2991C37.3612 23.2905 37.3494 23.2784 37.3413 23.2638C37.3331 23.2492 37.329 23.2328 37.3292 23.2161V17.5544C37.3292 15.5964 35.7296 13.9968 33.7716 13.9968H16.2273C14.2694 13.9968 12.6698 15.5964 12.6698 17.5544V34.6487C12.67 34.6713 12.6622 34.6933 12.6478 34.7108C12.6334 34.7283 12.6133 34.7402 12.591 34.7444C11.0592 35.0427 9.64314 35.2439 8.37354 35.3433C5.03684 35.6046 2.80884 35.2015 2.33104 34.0503C1.93464 33.0953 2.78384 31.6218 4.57124 29.8719C6.20244 28.2748 8.58484 26.5146 11.5176 24.7434C11.5322 24.7349 11.5442 24.7227 11.5525 24.7081C11.5607 24.6934 11.565 24.6768 11.5647 24.66V23.4161C11.5647 23.3801 11.5468 23.3493 11.5156 23.3315C11.4844 23.3137 11.4487 23.314 11.4177 23.3323C8.14634 25.2657 5.48614 27.2081 3.68534 28.9712C1.51254 31.0986 0.545136 33.0465 1.16304 34.5354C1.87774 36.2575 4.56144 36.9113 8.46754 36.6054C11.469 36.3703 15.6484 35.3106 19.5502 34.0986C19.6291 34.0741 19.7096 34.0543 19.7866 34.0249C21.0329 33.5477 18.4393 30.2474 17.7892 29.195C17.7721 29.1672 17.7697 29.1358 17.7825 29.1058C17.7953 29.0758 17.8195 29.0557 17.8514 29.0487C17.884 29.0416 17.9188 29.0446 17.9598 29.066L21.78 31.0642C22.629 31.5082 23.503 31.7918 24.3572 31.3598L38.8189 24.0449C39.6673 23.6158 40.5572 23.5906 41.4434 23.9691L43.7322 24.9468C43.9333 25.0327 43.9321 25.3141 43.7331 25.3971C33.696 29.734 23.5618 35.072 12.7489 37.1349C12.7266 37.139 12.7065 37.1508 12.692 37.1683C12.6775 37.1858 12.6696 37.2078 12.6697 37.2305V41.4733C12.6697 43.4312 14.2693 45.0309 16.2272 45.0309H33.7714C35.7293 45.0309 37.329 43.4313 37.329 41.4733V29.6073C37.329 29.5676 37.3513 29.5336 37.3878 29.5179L44.2329 26.5603C45.448 26.0366 45.4454 24.3043 44.227 23.7839L42.8363 23.1899L42.8346 23.1892L41.4485 22.6284C41.4458 22.6272 41.443 22.6261 41.4401 22.6252ZM29.0716 12.8012V6.40939C29.0716 6.38249 29.0812 6.35939 29.1003 6.34039C29.1093 6.33118 29.1201 6.3239 29.1319 6.31902C29.1438 6.31413 29.1566 6.31174 29.1694 6.31199C29.6222 6.31349 29.9994 6.31229 30.3842 5.92749C30.5061 5.80611 30.6027 5.66187 30.6686 5.50305C30.7346 5.34423 30.7685 5.17395 30.7684 5.00199V2.95519C30.7684 2.23349 30.1803 1.64539 29.4587 1.64539H20.5404C19.8187 1.64539 19.2306 2.23349 19.2306 2.95519V5.00199C19.2306 5.72359 19.8187 6.31169 20.5404 6.31169H20.83C20.8837 6.31169 20.9274 6.35549 20.9274 6.40909V12.8011C20.9274 12.8548 20.9712 12.8985 21.0248 12.8985H22.0969C22.1228 12.8984 22.1475 12.8882 22.1658 12.8699C22.184 12.8516 22.1943 12.8269 22.1943 12.8011V6.40909C22.1943 6.35539 22.2381 6.31169 22.2917 6.31169H27.707C27.7607 6.31169 27.8044 6.35549 27.8044 6.40909V12.8011C27.8044 12.8548 27.8482 12.8985 27.9018 12.8985H28.9739C28.9867 12.8985 28.9994 12.896 29.0113 12.8911C29.0231 12.8863 29.0339 12.8791 29.0429 12.8701C29.052 12.861 29.0592 12.8503 29.0641 12.8385C29.0691 12.8267 29.0716 12.814 29.0716 12.8012ZM22.2741 24.8024C22.2728 24.8014 22.2714 24.8005 22.2699 24.7996C21.3689 24.227 21.7537 23.5603 22.8151 23.8575L22.8187 23.8584L31.6885 25.9845C31.7291 25.9942 31.7579 26.0268 31.7626 26.0683C31.7673 26.1098 31.7466 26.148 31.7091 26.1665L27.3399 28.3379C27.3242 28.346 27.3066 28.3495 27.2889 28.3481C27.2713 28.3468 27.2544 28.3405 27.2401 28.3301L22.2741 24.8024Z"></path>
                                </svg>
                                <h5>Customised Itineraries</h5>
                                <p>Enjoy our bespoke tour packages that can be tailored according to your preferences for personalised experience.</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 wow animate fadeInDown" data-wow-delay="400ms" data-wow-duration="1500ms" style={{ visibility: "visible", animationDuration: "1500ms", animationDelay: "400ms" }}>
                            <div className="why-choose-card two">
                                <svg width="50" height="50" viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M15 0C21.4662 0 26.7081 5.24194 26.7081 11.7081C26.7081 18.1743 21.4662 23.4163 15 23.4163C8.53375 23.4163 3.29187 18.1743 3.29187 11.7081C3.29187 5.24194 8.53375 0 15 0ZM23.7899 20.886C22.1639 22.4438 20.1246 23.5736 17.8531 24.0947L19.8539 28.7401L22.0141 25.2591L26.0274 26.081L23.7899 20.886ZM12.758 24.2191C10.4637 23.8108 8.38243 22.7867 6.69112 21.324L3.97262 27.1631L8.00831 26.4579L10.0666 30L12.758 24.2191ZM15.1981 7.58544C15.1294 7.40431 14.8707 7.40431 14.8019 7.58544L13.7848 10.2644C13.7706 10.3033 13.7451 10.337 13.7117 10.3613C13.6782 10.3856 13.6383 10.3994 13.597 10.4009L10.7348 10.5404C10.5401 10.5498 10.4604 10.7951 10.6124 10.9172L12.8459 12.7124C12.8785 12.7379 12.9027 12.7726 12.9154 12.8119C12.9282 12.8512 12.929 12.8934 12.9177 12.9332L12.1659 15.6984C12.1147 15.8865 12.3233 16.0381 12.4864 15.9313L14.8839 14.3618C14.9182 14.3387 14.9586 14.3264 15 14.3264C15.0413 14.3264 15.0817 14.3387 15.116 14.3618L17.5136 15.9313C17.6767 16.0381 17.8853 15.8865 17.8341 15.6984L17.0823 12.9333C17.071 12.8935 17.0717 12.8513 17.0845 12.8119C17.0973 12.7726 17.1215 12.738 17.154 12.7125L19.3876 10.9172C19.5395 10.7951 19.4598 10.5499 19.2652 10.5404L16.403 10.4009C16.3617 10.3994 16.3218 10.3856 16.2883 10.3613C16.2549 10.337 16.2294 10.3033 16.2152 10.2645L15.1981 7.58544ZM16.1065 3.43C15.4404 2.93137 14.5596 2.93137 13.8935 3.43C12.1593 4.72812 12.5526 4.58494 10.3897 4.70525C9.55893 4.75144 8.88418 5.31763 8.69443 6.12775C8.20037 8.23687 8.40962 7.87438 6.83012 9.35688C6.22343 9.92631 6.0705 10.7937 6.44587 11.5363C7.42312 13.4695 7.35043 13.0574 7.09337 15.2083C6.99462 16.0344 7.43506 16.7972 8.19987 17.1248C10.1912 17.9776 9.87056 17.7085 11.0562 19.5215C11.5116 20.2179 12.3392 20.5191 13.1357 20.2784C15.2093 19.6517 14.7908 19.6517 16.8644 20.2784C17.6609 20.5191 18.4886 20.2178 18.9439 19.5215C20.1296 17.7086 19.809 17.9776 21.8002 17.1248C22.5651 16.7972 23.0055 16.0344 22.9067 15.2083C22.6497 13.0573 22.577 13.4695 23.5542 11.5363C23.9296 10.7937 23.7766 9.92631 23.17 9.35688C21.5904 7.87444 21.7997 8.23687 21.3057 6.12775C21.1159 5.31763 20.4412 4.7515 19.6104 4.70525C17.4474 4.58494 17.8407 4.72806 16.1065 3.43Z"></path>
                                </svg>
                                <h5>Premium Comfort</h5>
                                <p>Experience the utmost comfort during your travels with premium amenities and exclusive services.</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 wow animate fadeInDown" data-wow-delay="600ms" data-wow-duration="1500ms" style={{ visibility: "visible", animationDuration: "1500ms", animationDelay: "600ms" }}>
                            <div className="why-choose-card three">
                                <svg width="50" height="50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                    <path d="M128 96C92.7 96 64 124.7 64 160L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 256C576 220.7 547.3 192 512 192L136 192C122.7 192 112 181.3 112 168C112 154.7 122.7 144 136 144L520 144C533.3 144 544 133.3 544 120C544 106.7 533.3 96 520 96L128 96zM480 320C497.7 320 512 334.3 512 352C512 369.7 497.7 384 480 384C462.3 384 448 369.7 448 352C448 334.3 462.3 320 480 320z" />
                                </svg>
                                <h5>Wallet-Friendly Prices</h5>
                                <p>Every traveller from worldwide can embark on unforgettable journeys with our unbeatable holiday package prices.</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 wow animate fadeInDown" data-wow-delay="600ms" data-wow-duration="1500ms" style={{ visibility: "visible", animationDuration: "1500ms", animationDelay: "600ms" }}>
                            <div className="why-choose-card three">
                                <svg width="50" height="50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                    <path d="M128 96C92.7 96 64 124.7 64 160L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 256C576 220.7 547.3 192 512 192L136 192C122.7 192 112 181.3 112 168C112 154.7 122.7 144 136 144L520 144C533.3 144 544 133.3 544 120C544 106.7 533.3 96 520 96L128 96zM480 320C497.7 320 512 334.3 512 352C512 369.7 497.7 384 480 384C462.3 384 448 369.7 448 352C448 334.3 462.3 320 480 320z" />
                                </svg>
                                <h5>Wallet-Friendly Prices</h5>
                                <p>Every traveller from worldwide can embark on unforgettable journeys with our unbeatable holiday package prices.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Faq />
        </>
    )
}

export default page