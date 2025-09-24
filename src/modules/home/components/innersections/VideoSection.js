'use client'
import Link from 'next/link'
import React from 'react'

const VideoSection = () => {
  return (
    <>
<div className='video_section_container'>
<div className='video_section'>
    <video
  src="/images/video2.mp4"
  autoPlay
  muted
  loop
  playsInline
  preload="auto"
>
  <source src="/images/video2.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>
    <div className='video_text'>
        <h2>New Collection</h2>
        <p>elegant and timeless</p>
        <div className='video_text_button'>
            <Link className='video_text_button_men common-video-text-button' href="/collection/men"> Men</Link>
            <Link className='video_text_button_women common-video-text-button' href="/collection/women"> Women</Link>
        </div>
    </div>
</div>
</div>

<style jsx>{`
.video_section video{
    width: 100%;
    height: calc(100vh - 66px);
    object-fit: cover;
}
    .video_section{
        position: relative;
    }
    .video_text{
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: #fff;
        text-align: center;
    }

.video_text h2{
   font-family: Neue Haas Grotesk Display Pro;
font-weight: 500;
font-size: 16px;
line-height: 100%;
letter-spacing: 8%;
text-align: center;

margin:0;
}

.video_text p{
  font-family: Canela Trial;
font-weight: 300;
font-size: 62px;
line-height: 100%;
letter-spacing: 0%;
text-align: center;
text-transform: capitalize;
    margin: 0;
    padding-top: 22px;
    padding-bottom: 42px;



}
    .video_text_button{
        display: flex
;
    align-items: center;
    gap: 20px;
    justify-content: center;
    }

    @media (max-width: 767px) {
        .video_section video{
            height: calc(100vh - 76px);
        }
            .video_text p{
font-size: 36px;
}
}

`}</style>

    </>
  )
}

export default VideoSection