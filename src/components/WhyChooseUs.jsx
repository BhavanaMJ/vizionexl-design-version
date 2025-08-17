import './whyChooseUs.css'
import { useState, useEffect } from 'react';
import Lottie from "lottie-react";
import icon1 from './../assets/icon1.png'
import icon2 from './../assets/ConversionRateN.json'
import icon3 from './../assets/Setup.json'
import team from './../assets/Team.json'
import graph from './../assets/Prices Continue To Rise.json'
import Development from './../assets/Minecraft.json'

export default function WhyChooseUs() {

    function StatCard({ number, label }) {
        const [count, setCount] = useState(0);

        useEffect(() => {
            let start = 0;
            const end = number;
            const duration = 2000;
            const stepTime = 20;
            const step = Math.ceil(end / (duration / stepTime));

            function startAnimation() {
                start = 0;
                setCount(0);

                const interval = setInterval(() => {
                    start += step;
                    if (start >= end) {
                        setCount(end);
                        clearInterval(interval);
                        setTimeout(startAnimation, 2000);
                    } else {
                        setCount(start);
                    }
                }, stepTime);
            }

            startAnimation();

            return () => { };
        }, [number]);

        return (
            <div className="stat-card">
                <h2>{count}+</h2>
                <p>{label}</p>
            </div>
        );
    }

    return (
        <div className='main'>

            <div className="stats-grid">

                {/* Row 1 */}
                <div className="row row1">
                    <div className="col">
                        <StatCard number={10} label="Projects" />
                    </div>
                    <div className="col">
                        <div className="stat-card">
                            <div className='stat-dets'>
                                <Lottie
                                    animationData={Development}
                                    loop={true}
                                    style={{ width: "128px", height: "128px" }}
                                />
                                <p>Agile & Scalable Development</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="stat-card">
                            <div className='stat-dets'>
                                <Lottie
                                    animationData={icon2}
                                    loop={true}
                                    style={{ width: "128px", height: "128px" }}
                                />
                                <p>Transparent & Competitive Pricing</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Row 2 */}
                <div className="row row2">
                    <div className="col">
                        <div className="stat-card">
                            <div className='stat-dets-heading'>
                                <p style={{color: "#e6c13f"}}>Why Choose Us</p>
                            </div>
                        </div>
                    </div>
                    <div className="col"><div className="stat-card">
                        <div className='stat-dets'>
                            <Lottie
                                animationData={icon3}
                                loop={true}
                                style={{ width: "128px", height: "128px" }}
                            />
                            <p>Post-Launch Support & Maintenance</p>
                        </div></div></div>
                    <div className="col"><div className="stat-card">
                        <div className='stat-dets'>
                            <Lottie
                                animationData={team}
                                loop={true}
                                style={{ width: "128px", height: "128px" }}
                            />
                            <p>Certified and Experienced Team</p>
                        </div>
                    </div>
                    </div>
                </div>

                {/* Row 3 */}
                <div className="row row3">
                    <div className="col"><div className="stat-card">
                        <div className='stat-dets'>
                            <Lottie
                                animationData={graph}
                                loop={true}
                                style={{ width: "128px", height: "128px" }}
                            />
                            <p>SEO & Conversion-Optimized Products</p>
                        </div>
                    </div></div>
                    <div className="col"><div className="stat-card">
                        <div className='stat-dets'>
                            <Lottie
                                animationData={team}
                                loop={true}
                                style={{ width: "128px", height: "128px" }}
                            />
                            <p>Full Lifecycle Support</p>
                        </div>
                    </div></div>
                </div>

            </div>
        </div>
    );
}
