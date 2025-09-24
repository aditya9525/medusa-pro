import React from 'react';
import styles from './SustainableDesign.module.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

export default function SustainableDesign() {
    return (
        <div className={styles.crcontainer}>
            {/* Top Section */}
            <div className={`${styles.topSection} ${styles.container}`}>
                <div className={styles.imageWrapper}>
                    <img src="/images/circular-banner.png" alt="Fashion Industry" />
                </div>
                <div className={styles.textWrapper}>
                    <h1 className={styles.heading}>The Fashion Industry's<br />Reality</h1>
                    <p><strong>20% of global wastewater</strong> comes from textile dyeing and treatment (World Bank, 2019).</p>
                    <p><strong>Only 2%</strong> of fashion is made from certified sustainable materials (Textile Exchange, 2022).</p>
                    <p><strong>Fashion is the #2 most polluting industry</strong> after oil (UNEP, 2021).</p>
                </div>
            </div>

            {/* Carousel Section */}
            <div className={`${styles.approachSection} ${styles.cr_container}`}>
                <h2 className={styles.subHeading}>Verdure Atelier's Approach</h2>
                <Swiper
                    // modules={[Autoplay]}
                    spaceBetween={20}
                    slidesPerView={1}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                            spaceBetween: 10
                        },
                        600: {
                            slidesPerView: 2,
                            spaceBetween: 15
                        },
                        1024: {
                            slidesPerView: 3.4,
                            spaceBetween: 20
                        }
                    }}


                    // autoplay={{
                    //     delay: 0,
                    //     disableOnInteraction: false,
                    //     pauseOnMouseEnter: false
                    // }}
                    speed={500}
                    loop={true}
                    className={styles.carousel}
                >
                    {[
                        { number: '01.', title: 'Regenerative Fibres Only' },
                        { number: '02.', title: 'Zero Waste Pattern Making' },
                        { number: '03.', title: 'Closed-Loop Dyeing' },
                        { number: '04.', title: 'Energy & Water Conscious' },
                        { number: '05.', title: 'Sustainable Packaging' },
                        { number: '06.', title: 'Circular Creation' },
                    ].map((item, i) => (
                        <SwiperSlide key={i} className={styles.card}>
                            <span className={styles.cardNumber}>{item.number}</span>
                            <p className={styles.cardTitle}>{item.title}</p>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* Bottom Text */}
            <div className={styles.bottomText}>
                <div className={`${styles.bottomTextWrapper} ${styles.itemLeft}`}>
                    <span className={styles.bottomTextSmall}>
                        Every Verdure garment begins as a blueprint for healing — not
                        just of the wearer, but of the world.
                    </span>
                </div>
                <div className={`${styles.bottomTextWrapper} ${styles.itemRight}`}>
                    <span className={styles.bottomTextSmall}>
                        When You Choose Verdure, You Choose Science-Backed Elegance
                        — A Creation Story That Leaves The Earth Richer, Not Poorer.
                    </span></div>
            </div>
        </div>
    );
}