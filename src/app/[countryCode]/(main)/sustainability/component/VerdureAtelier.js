import AtelierSwiper from './AtelierSwiper'
import styles from './VerdureAtelier.module.css'
import WhatweDoDifferent from './WhatweDoDifferent'
export default function VerdureAtelier() {
    return (
        <>
            <div className={styles.container}>
                <section>
                    <div className={`${styles.membership_works_section} mws_individual_Reverse`}>
                        <div className="row">
                            <div className="col-lg-5">
                                <div className={`Membership_works_section_content_text_container MWSCT_vision_container ${styles.addedMargin}`}>
                                    <div className="Membership_works_section_content_text mwsct_philosophy_width">
                                        <h2>Where Creation Honors Earth—With Science and Soul</h2>
                                        {/* <h6>Individual Membership</h6> */}
                                        <p>
                                            At Verdure Atelier, every thread, every ritual, every renewal is an act of ecological reverence and measurable impact.
                                        </p>
                                        <p style={{ fontStyle: 'italic' }}>Luxury is not what we take, but what we return.</p>
                                        <div className="MWSC_text_form">
                                            {/* <div className="form_group">
                                        <button type="button">Step inside the circle</button>
                                        </div> */}

                                        </div>
                                    </div>

                                </div>
                            </div>
                            <div className="col-lg-7">
                                <div className="Membership_works_section_content_img">
                                    <img src="/images/earth-soul.png" className="banner-desk" alt="Mission 1" />
                                    <img src="/images/earth-soul.png" className="banner-mob" alt="Mission 1" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <AtelierSwiper />
                <WhatweDoDifferent />
                <div className={styles.topSection}>
                    <div className={styles.imageWrapper}>
                        <img src="/images/atelier-banner.png" alt="Fashion Industry" />
                    </div>
                    <div className={styles.textWrapper}>
                        <h1 className={styles.heading}>HOW WE GIVE BACK</h1>
                        <div>
                            <h3 className={styles.subHeading}>1 Garment Returned = 1 Tree Planted</h3>
                            <p  className={styles.ledgerText}>For every renewal, we plant a native tree in partnership with reforestation NGOs—creating living legacies.</p>
                        </div>
                        <div>
                            <h3 className={styles.subHeading}>The Infinite Ledger</h3>
                            <p className={styles.ledgerText}>Every member receives a personal impact statement showing:</p>
                            <div className={styles.ledger}>
                                <div>
                                    <h3 className={styles.subHeading}>90L</h3>
                                    <span>Water Saved</span>
                                </div>
                                <div>
                                    <h3 className={styles.subHeading}>90L</h3>
                                    <span>Landfill diverted</span>
                                </div>
                            </div>
                            <div className={styles.ledger}>
                                <div>
                                    <h3 className={styles.subHeading}>90L</h3>
                                    <span>CO₂ offset</span>
                                </div>
                                <div>
                                    <h3 className={styles.subHeading}>90L</h3>
                                    <span>Trees planted in your name</span>
                                </div>
                            </div>

                        </div>
                        <div>
                            <h3 className={styles.subHeading}>Community Regeneration</h3>
                            <p  className={styles.ledgerText}>A percentage of proceeds funds rural water projects and regenerative agriculture in our sourcing regions.</p>
                        </div>
                    </div>
                </div>
                <div className={styles.bottomSection}>
                    <div className={styles.bannerSection}>
                    <video
  src="/images/videosst.mp4"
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
                    <div className={styles.bottomText}>
                        <h2>Wear the future, not the past</h2>
                        <p>A Verdure Atelier garment is not just a shirt or a suit—it is 2,500 liters of water spared, 3 kg of carbon kept from the sky, and the birth of a new forest. To wear Verdure is to restore balance—walking on the earth with elegance, and leaving it better with every step</p>
                    </div>
                </div>
            </div>
        </>
    )
}