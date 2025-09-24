"use client";

import useEmblaCarousel from 'embla-carousel-react';
import { useCallback } from 'react';
import styles from './AtelierSwiper.module.css';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function AtelierSwiper() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    slidesToScroll: 1,
    loop: true,
  });

  const slides = [
    {
      image: '/images/swiper-img.png',
      title: 'The Hard Truth About Fashion’s Waste',
      description: 'The global fashion industry produces ',
      highlight: '92 million tons of textile waste',
      source: ' every year—enough to fill one garbage truck per second (Ellen MacArthur Foundation, 2020).',
    },
    {
      image: '/images/swiper-img1.png',
      title: 'The Hard Truth About Fashion’s Waste',
      description: 'The global fashion industry produces ',
      highlight: '92 million tons of textile waste',
      source: ' every year—enough to fill one garbage truck per second (Ellen MacArthur Foundation, 2020).',
    },
     {
      image: '/images/swiper-img.png',
      title: 'The Hard Truth About Fashion’s Waste',
      description: 'The global fashion industry produces ',
      highlight: '92 million tons of textile waste',
      source: ' every year—enough to fill one garbage truck per second (Ellen MacArthur Foundation, 2020).',
    },
    {
      image: '/images/swiper-img1.png',
      title: 'The Hard Truth About Fashion’s Waste',
      description: 'The global fashion industry produces ',
      highlight: '92 million tons of textile waste',
      source: ' every year—enough to fill one garbage truck per second (Ellen MacArthur Foundation, 2020).',
    },
    // {
    //   image: '/images/swiper-img.png',
    //   title: 'The Hard Truth About Fashion’s Waste',
    //   description: 'The global fashion industry produces ',
    //   highlight: '92 million tons of textile waste',
    //   source: ' every year—enough to fill one garbage truck per second (Ellen MacArthur Foundation, 2020).',
    // },
    // Add more slides if needed
  ];

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  return (
    <div className={styles.sliderContainer}>
      <div style={{ position: 'relative' }}>
        <div className={styles.embla} ref={emblaRef}>
          <div className={styles.embla__container}>
            {slides.map((slide, index) => (
              <div className={styles.embla__slide} key={index}>
                <div className={styles.slide}>
                  <div className={styles.imageWrapper}>
                    <img src={slide.image} alt="Fashion Repair" />
                  </div>
                  <div className="Membership_works_section_content_text mwsct_philosophy_width">
                    <h2>{slide.title}</h2>
                    <p className={styles.description}>
                      {slide.description}
                      <strong>{slide.highlight}</strong>
                      {slide.source}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.navigation}>
          <button className={styles.navBtn} onClick={scrollPrev}><ArrowLeft size={22} /></button>
          <button className={styles.navBtn} onClick={scrollNext}><ArrowRight size={22} /></button>
        </div>
      </div>
    </div>
  );
}