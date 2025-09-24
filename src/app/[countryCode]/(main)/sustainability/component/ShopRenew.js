import styles from "./ShopRenew.module.css"
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function ShopRenew() {

    const [emblaRef, emblaApi] = useEmblaCarousel({
        align: 'start',
        containScroll: 'trimSnaps',
        slidesToScroll: 1,
        loop: true,
    });

    const slides = [
        {
            image: '/images/swiper-img.png',
            title: 'Our Renewal Ritual',
            heading: '365-Day Return',
            description: 'After a year, return your Verdure garment, and receive 90% credit toward your next piece.',
        },
         {
            image: '/images/swiper-img1.png',
            title: 'Our Renewal Ritual',
            heading: '365-Day Return',
            description: 'After a year, return your Verdure garment, and receive 90% credit toward your next piece.',
        },
         {
            image: '/images/swiper-img.png',
            title: 'Our Renewal Ritual',
            heading: '365-Day Return',
            description: 'After a year, return your Verdure garment, and receive 90% credit toward your next piece.',
        },
         {
            image: '/images/swiper-img1.png',
            title: 'Our Renewal Ritual',
            heading: '365-Day Return',
            description: 'After a year, return your Verdure garment, and receive 90% credit toward your next piece.',
        },
        
        // Add more slides if needed
    ];

    const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

    return (
        <>
            <div className={styles.container}>
                <div className={styles.topSection}>
                    <div className={styles.textContainer}>
                        <h1 className={styles.heading}>The Waste Problem</h1>
                        <p>Less than<strong> 1% of clothes</strong> globally are recycled into new clothing (Ellen MacArthur Foundation, 2017).</p>
                        <p>The rest? Burned or landfilled—releasing toxins and methane.</p>
                    </div>
                    <div className={styles.imageContainer}>
                        <img src="/images/renew.png" alt="Fashion Industry" />
                    </div>
                </div>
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
                                            <div className={styles.textWrapper}>
                                                <h2>{slide.title}</h2>
                                                <h3>{slide.heading}</h3>
                                                <p className={styles.description}>{slide.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className={styles.navigation}>
                            <button className={styles.navBtn} onClick={scrollPrev}><ArrowLeft size={24} /></button>
                            <button className={styles.navBtn} onClick={scrollNext}><ArrowRight size={24} /></button>
                        </div>
                    </div>
                </div>
                <div className={styles.bottomSection}>
                    <span>Renewal is not an afterthought. It is the ritual at the heart of Verdure Atelier—where every choice echoes into eternity.</span>
                </div>
            </div>
        </>
    )
}