import styles from '../page.module.css'
export default function SustainabilityBanner() {
    return(
        <>
          <section>
                <div className="banner_section Product_Page_banner_section Philosophy_banner_section">
                <div className="Va_banner_img Philosophy_banner_img">
          <video
  src="/images/videost.mov"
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
                    <div className={`banner_section_content Product_Page_banner_section_content  ${styles.bannerText}`}>
                        <h2>Sustainable <br />
                            Practices Timeline</h2>
                        <h4>Every journey at Verdure Atelier is unique. Discover your archetype
                            —and step into the circle that best aligns with your inner world.</h4>
                    </div>
                </div>
            </section>
        </>
    )
}