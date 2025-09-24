import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import styles from './WhatweDoDifferent.module.css';

const values = [
  {
    id: '01.',
    title: 'Circular Creation',
    description:
      "Every garment is designed for renewal. After 365 days, you return it, and it's reborn.",
    image: '/images/circular.png',
  },
  {
    id: '02.',
    title: 'Fashion As Ritual',
    description:
      'Rain-fed, organic cotton and flax require up to 80% less water than conventional (Textile Exchange, 2021).',
    image: '/images/circular.png',
  },
  {
    id: '03.',
    title: 'Carbon Consciousness',
    description:
      'Our commitment to zero virgin polyester means each garment saves up to 7 kg CO₂ (Carbon Trust, 2022).',
    image: '/images/circular.png',
  },
  {
    id: '04.',
    title: 'Regeneration',
    description:
      'Returned garments are composted to nourish the soil—enriching local farming ecosystems.',
    image: '/images/circular.png',
  },
];

export default function WhatweDoDifferent() {
  return (
    <div className={styles.sliderContainer}>
      <Swiper
        // modules={[Autoplay, Navigation]}
        spaceBetween={20}
        slidesPerView={3}
        loop={true}
        autoplay={{
          delay: 3500,
        }}
        breakpoints={{
          320: {
            slidesPerView: 1.4,
            spaceBetween: 15,
          },
          768: {
            slidesPerView: 2.4,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 3.4,
            spaceBetween: 24,
          },
        }}
      >
        {values.map((item, index) => (
          <SwiperSlide key={index}>
            <div className={styles.card}>
              {item.image && (
                <div className={styles.imageWrapper}>
                  {/* <img src={item.image} alt={item.title} /> */}
                  <div className={styles.textOverlay}>
                    <div className={styles.textWrapper}>
                      <p className={styles.id}>{item.id}</p>
                      <h3 className={styles.title}>{item.title}</h3>
                      <p className={styles.description}>{item.description}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}