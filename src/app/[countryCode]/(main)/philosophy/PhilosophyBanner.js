import React from 'react';

const PhilosophyBanner = () => {
  return (
    <section>
      <div className="banner_section Product_Page_banner_section Philosophy_banner_section">
        <div className="Va_banner_img Philosophy_banner_img">
          <video
  src="/images/videoph.mp4"
  autoPlay
  muted
  loop
  playsInline
  preload="auto"
>
  <source src="/images/video2.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>
        </div>
        <div className="banner_section_content Product_Page_banner_section_content">
          <h2>a philosophy cut in cloth</h2>
          <h4>We Chose Differently</h4>
        </div>
      </div>
    </section>
  );
};

export default PhilosophyBanner;
