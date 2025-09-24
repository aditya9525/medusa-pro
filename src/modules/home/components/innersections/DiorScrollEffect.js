"use client"

import { useEffect, useRef } from "react"
import Link from "next/link";
import styles from './Home.module.css';
import Image from "next/image";

const DiorScrollEffect = () => {
  const middleVideoRef = useRef(null)
  const mainVideoRef = useRef(null)
  const imageBoxRefs = useRef(null)
  const hasAnimated = useRef(false) // ← Prevent animation from repeating

  useEffect(() => {
    // Disable scroll initially
    document.documentElement.style.overflow = "hidden"
    document.body.style.overflow = "hidden"

    const middleVideo = middleVideoRef.current
    const mainVideo = mainVideoRef.current
    const imageBoxes = document.querySelectorAll(".image1")
    imageBoxRefs.current = imageBoxes

    let unlocked = false

    const handleScroll = (e) => {
      if (!unlocked && !hasAnimated.current && e.deltaY > 0) {
        e.preventDefault()
        unlocked = true
        hasAnimated.current = true

        // Start the animation
        imageBoxes.forEach((box) => box.classList.add("active"))
        if (mainVideo) {
          mainVideo.style.clipPath = "inset(0% 33.33%)"
        }
        if (middleVideo) {
          middleVideo.style.position = "unset"
          middleVideo.style.width = "33.33%"
        }

        // Unlock scroll after animation finishes (delay = 2.5s for safety)
        setTimeout(() => {
          document.documentElement.style.overflow = "auto"
          document.body.style.overflow = "auto"
        }, 2500)
      }
    }

    window.addEventListener("wheel", handleScroll, { passive: false })

    return () => {
      window.removeEventListener("wheel", handleScroll)
    }
  }, [])

  return (
    <>
      <div className="image-strip" id="imageStrip">
        <div className="image-box image1">
          <Link href="collection/women">
            <Image
              src="/images/fashioc1.jpeg"
              alt="Ready-To-Wear"
              fill
              style={{ objectFit: "cover" }}
              priority
            />
            <div className={`${styles.category_label} ${styles.women_label}`}>
              <p>Women</p>
            </div>
          </Link>
        </div>

        <div className="image-box middle" ref={middleVideoRef} id="middle-video">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="bg-video"
            ref={mainVideoRef}
            id="mainVideo"
          >
            <source src="/images/video1.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="video-text">
            <h1>The Quite Collection</h1>
            <a href="#">2025</a>
          </div>
        </div>

        <div className="image-box image1 image2">
          <Link href="collection/men">
            <Image
              src="/images/fashioc2.jpeg"
              alt="Sunglasses"
              fill
              style={{ objectFit: "cover" }}
              priority
            />
            <div className={`${styles.category_label} ${styles.men_label}`}>
              <p>Men</p>
            </div>
          </Link>
        </div>
      </div>

      <style jsx>{`
        .image-strip {
          display: flex;
          height: 100vh;
          width: 100%;
          position: relative;
          transition: all 0.6s ease;
          align-items: end;
          gap: 30px;
        }

        .image-box {
          width: 33.33%;
          height: 100%;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .image-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .middle {
          position: absolute;
          width: 100%;
          height: 100%;
        }

        .bg-video {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
          clip-path: inset(0% 0%);
          transition: clip-path 0.6s ease;
          z-index: 1;
        }

        .video-text {
          position: relative;
          z-index: 2;
          color: white;
          text-align: center;
        }

        .video-text h1 {
          color: #000;
          text-edge: cap;
          font-family: "Canela Trial";
          font-size: 62px;
          font-weight: 400;
        }

        .video-text a {
          color: #000;
          text-edge: cap;
          font-family: "Canela Trial";
          font-size: 62px;
          font-weight: 400;
        }

        .image1 {
          height: 0;
          transition: 1.8s ease-in-out;
        }

        .image-box.image1.image2 {
          transition: 2.2s ease-in-out;
        }

        .image1.active {
          height: 100%;
        }
      `}</style>
    </>
  )
}

export default DiorScrollEffect
