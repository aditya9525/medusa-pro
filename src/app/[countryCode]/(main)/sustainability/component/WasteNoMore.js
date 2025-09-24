import styles from "./WasteNoMore.module.css"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

export default function WasteNoMore() {
    return (
        <>
            <div className={styles.container}>
                <div className={styles.topSection}>
                    <div className={styles.imageWrapper}>
                        <img src="/images/renew1.png" alt="Fashion Industry" />
                    </div>
                    <div className={styles.textWrapper}>
                        <h1 className={styles.heading}>Regeneration<br />Is Our Goal</h1>
                        <p><strong>92 million tons of fashion waste</strong> generated every year, globally (Ellen MacArthur Foundation, 2021).</p>
                        <p><strong>87% of fiber input</strong>  used for clothing is ultimately incinerated or sent to landfill (EPA, 2022).</p>
                    </div>
                </div>
                {/* Carousel Section */}
                <div className={styles.approachSection}>
                    <h2 className={styles.subHeading}>Our Zero Waste Blueprint</h2>
                    <Swiper
                        // modules={[Autoplay]}
                        spaceBetween={20}
                        slidesPerView={1}
                        breakpoints={{
                            0: {
                                slidesPerView: 1.4,
                                spaceBetween: 10
                            },
                            600: {
                                slidesPerView: 2.4,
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

            </div>

        </>
    )
}