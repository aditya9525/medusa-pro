"use client"

import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import styles from "./WhatYouReceive.module.css";

const ReceiveCarousal = () => {
    const responsive = {
        desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
        tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
        mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
    };

    const items = [
        {
            id: 1,
            title: "Collective, Yet Personal",
            description:
                "Each member chooses their own archetype — Innocent, Sage, or Creator — while moving as a shared circle.",
        },
        {
            id: 2,
            title: "Shared Wardrobe Rituals",
            description:
                "Group wardrobe credits and intimate collective renewal ceremonies designed to deepen bonds and intention.",
        },
        {
            id: 3,
            title: "Guided, Together",
            description:
                "Dedicated group styling sessions, shared impact reports, and priority invitations to Atelier experiences.",
        },
        {
            id: 4,
            title: "Collective, Yet Personal",
            description:
                "Each member chooses their own archetype — Innocent, Sage, or Creator — while moving as a shared circle.",
        },
        {
            id: 5,
            title: "Shared Wardrobe Rituals",
            description:
                "Group wardrobe credits and intimate collective renewal ceremonies designed to deepen bonds and intention.",
        },
        {
            id: 6,
            title: "Guided, Together",
            description:
                "Dedicated group styling sessions, shared impact reports, and priority invitations to Atelier experiences.",
        },
    ];

    const [currentSlide, setCurrentSlide] = React.useState(0);
    const [itemsToShow, setItemsToShow] = React.useState(3);
    let carouselRef = React.useRef();

    React.useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            if (width < 464) setItemsToShow(1);
            else if (width < 1024) setItemsToShow(2);
            else setItemsToShow(3);
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>What You Receive</h1>
                <div className={styles.arrowControls}>
                    <button
                        className={`${styles.arrowButton} ${currentSlide === 0 ? styles.disabledButton : ""
                            }`}
                        onClick={() => carouselRef.current.previous()}
                        disabled={currentSlide === 0}
                    >
                        <svg
                            width="26"
                            height="26"
                            viewBox="0 0 26 26"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M4.11219 13.875L14.2486 24.0114L13 25.25L0.75 13L13 0.75L14.2486 1.98856L4.11219 12.125H25.25V13.875H4.11219Z"
                                fill="#111111"
                            />
                        </svg>
                    </button>

                    <button
                        className={`${styles.arrowButton} ${currentSlide >= items.length - itemsToShow
                                ? styles.disabledButton
                                : ""
                            }`}
                        onClick={() => carouselRef.current.next()}
                        disabled={currentSlide >= items.length - itemsToShow}
                    >
                        <svg
                            width="26"
                            height="26"
                            viewBox="0 0 26 26"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M21.8878 13.875L11.7514 24.0114L13 25.25L25.25 13L13 0.75L11.7514 1.98856L21.8878 12.125H0.75V13.875H21.8878Z"
                                fill="#111111"
                            />
                        </svg>
                    </button>
                </div>
            </div>

            <Carousel
                ref={carouselRef}
                responsive={responsive}
                infinite={false}
                arrows={false}
                swipeable={true}
                draggable={true}
                showDots={false}
                ssr={true}
                keyBoardControl={true}
                customTransition="all .5s"
                transitionDuration={500}
                containerClass={styles.carouselContainer}
                itemClass={styles.carouselItem}
                deviceType="desktop"
                afterChange={(previousSlide, { currentSlide }) =>
                    setCurrentSlide(currentSlide)
                }
            >
                {items.map((item) => (
                    <div key={item.id} className={styles.cardWrapper}>
                        <div className={styles.card}>
                            <div className={styles.cardContent}>
                                <div className={styles.starIcon}>
                                    <svg width="41" height="41" viewBox="0 0 41 41" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M19.476 40.184C19.1293 37.9307 18.124 35.504 16.46 32.904C14.8307 30.304 12.508 27.86 9.492 25.572C6.44133 23.2493 3.49467 21.8107 0.652 21.256V19.072C3.52933 18.4133 6.32 17.1307 9.024 15.224C11.728 13.3173 14.016 11.0467 15.888 8.412C17.76 5.74267 18.956 3.02133 19.476 0.247999H21.66C21.972 2.016 22.596 3.80133 23.532 5.604C24.5027 7.40666 25.7333 9.14 27.224 10.804C28.7147 12.4333 30.3613 13.9067 32.164 15.224C34.9027 17.1653 37.7107 18.448 40.588 19.072V21.256C38.6467 21.6373 36.6533 22.4173 34.608 23.596C32.5973 24.7747 30.7253 26.1613 28.992 27.756C27.2587 29.3507 25.8373 31.032 24.728 32.8C23.0293 35.504 22.0067 37.9653 21.66 40.184H19.476ZM20.204 38.936H20.932C21.1053 37.1333 21.3827 35.3307 21.764 33.528C22.18 31.6907 22.648 29.992 23.168 28.432C23.7227 26.872 24.2947 25.5893 24.884 24.584C26.0627 23.9253 27.4667 23.3187 29.096 22.764C30.76 22.2093 32.476 21.7413 34.244 21.36C36.0467 20.9787 37.7107 20.736 39.236 20.632V19.904C37.7107 19.7653 36.0293 19.5053 34.192 19.124C32.3893 18.708 30.656 18.2227 28.992 17.668C27.328 17.0787 25.9587 16.472 24.884 15.848C24.2947 14.808 23.7227 13.5253 23.168 12C22.648 10.44 22.18 8.776 21.764 7.008C21.3827 5.20533 21.1053 3.40267 20.932 1.6H20.204C20.0653 3.22933 19.8053 4.928 19.424 6.696C19.0773 8.42933 18.6267 10.0933 18.072 11.688C17.5173 13.2827 16.9107 14.6693 16.252 15.848C15.1427 16.472 13.7733 17.0787 12.144 17.668C10.5147 18.2227 8.79867 18.708 6.996 19.124C5.19333 19.5053 3.49467 19.7653 1.9 19.904V20.632C3.49467 20.736 5.176 20.9787 6.944 21.36C8.712 21.7413 10.4107 22.2093 12.04 22.764C13.6693 23.3187 15.0733 23.9253 16.252 24.584C16.9107 25.6933 17.5 27.0627 18.02 28.692C18.5747 30.2867 19.0427 31.9853 19.424 33.788C19.8053 35.556 20.0653 37.272 20.204 38.936Z" fill="#1C1C1C" />
                                    </svg>
                                </div>
                                <h3 className={styles.cardTitle}>{item.title}</h3>
                                <p className={styles.cardDescription}>{item.description}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </Carousel>
        </div>
    );
};

export default ReceiveCarousal;