import React from 'react'
import SwiperWraperHolidayPackages from './swiper/SwiperWraperHolidayPackages'
import axios from 'axios';
import { getHomePackagesUrl } from '@/routes/settingsRoute';

async function HolidayPackages() {
    let international = [];
    let domestic = [];
    const sortPackagesByOrder = (list) => {
        if (!Array.isArray(list)) return [];
        const getOrder = (pkg) => {
            const val = Number(pkg?.sort_order);
            return Number.isFinite(val) && val > 0 ? val : 999999;
        };
        return [...list].sort((a, b) => (getOrder(a) - getOrder(b)) || ((Number(b.id) || 0) - (Number(a.id) || 0)));
    };
    try {
        const response = await axios.get(getHomePackagesUrl);
        if (response.data?.status) {
            domestic = sortPackagesByOrder(response.data?.domestic);
            international = sortPackagesByOrder(response.data?.international);
        }
    } catch (error) {
        international = [];
        domestic = [];
    }
    return (
        <>
            <div className="home1-destination-section mb-100">
                <div className="container">
                    <div className="row justify-content-start mb-3 wow animate fadeInDown" data-wow-delay="200ms" data-wow-duration="1500ms">
                        <div className="col-lg-10">
                            <div className="section-title text-start">
                                <h2>Best Holiday Packages</h2>
                                <p className="m-0">Choose from top domestic and international tours made for you.</p>
                            </div>
                            <ul className="nav mt-3 nav-pills justify-content-start gap-2" id="pills-tab" role="tablist">
                                {domestic && domestic.length > 0 && <li className="nav-item" role="presentation">
                                    <button className="nav-link clean-pill-tab active" id="pills-europe-tab" data-bs-toggle="pill" data-bs-target="#pills-europe" type="button" role="tab" aria-controls="pills-europe" aria-selected="true">Domestic Holidays</button>
                                </li>}
                                {international && international.length > 0 && <li className="nav-item" role="presentation">
                                    <button className="nav-link clean-pill-tab" id="pills-asia-tab" data-bs-toggle="pill" data-bs-target="#pills-asia" type="button" role="tab" aria-controls="pills-asia" aria-selected="false">International Holidays</button>
                                </li>}
                            </ul>
                        </div>
                    </div>
                    <div className="tab-content" id="pills-tabContent">
                        <div className="tab-pane fade show active" id="pills-europe" role="tabpanel" aria-labelledby="pills-europe-tab">
                            {domestic && domestic.length > 0 &&  <SwiperWraperHolidayPackages data={domestic} />}
                        </div>
                        <div className="tab-pane fade" id="pills-asia" role="tabpanel" aria-labelledby="pills-asia-tab">
                            {international && international.length > 0 && <SwiperWraperHolidayPackages data={international} />}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HolidayPackages