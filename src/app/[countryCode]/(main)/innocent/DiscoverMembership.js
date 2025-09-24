import React from 'react'
import Link from 'next/link'
import styles from '../membership/membership.module.css'
const DiscoverMembership = () => {
    return (
        <div>
            <section>
                <div className={`${styles.discover_membership_container} discover_membership_container`}>
                    <h2>Discover your archetype</h2>
                    <div className="row">
                        {/* <div className="col-lg-4 col-md-4">
                            <div className={styles.discover_membership_content}>
                                <img src="/images/discover1.webp" alt="Discover Membership" />
                                <div className={styles.discover_membership_content_text}>
                                    <h3>The Artisan</h3>
                                    <h4>For the Soulful Minimalist</h4>
                                    <p>Find beauty in simplicity and power in intention. And cherish ritual, favouring “less but better.” </p>
                                    <p className={styles.discover_membership_content_text_p}>Simplicity is not less—it’s essence</p>
                                    <Link href="">join the circle</Link>
                                </div>
                            </div>
                        </div> */}
                        <div className="col-lg-6 col-md-6">
                            <Link href="/sage">
                            <div className={styles.discover_membership_content}>
                                <img src="/images/alc1.png" alt="Discover Membership" />
                                <div className={styles.discover_membership_content_text}>
                                    <h3>The Alchemist</h3>
                                    <h4>For the Informed Aesthete</h4>
                                    <p>You are drawn to what lies beneath — the stories behind stitches, the philosophies within fibers.  </p>
                                    <p className={styles.discover_membership_content_text_p}>Learn, share, & transform the ordinary into the extraordinary.</p>
                                    {/* <Link href="">join the circle</Link> */}
                                </div>
                            </div>
                            </Link>
                        </div>
                        <div className="col-lg-6 col-md-6">
                            <Link href="/creater">
                            <div className={styles.discover_membership_content}>
                                <img src="/images/crt1.png" alt="Discover Membership" />
                                <div className={styles.discover_membership_content_text}>
                                <h3>The Legacy</h3>
                                <h4>For the Visionary Collector</h4>
                                <p>You don’t dress for trends — you dress for time. Each garment you choose is a chapter in a greater story. </p>
                                <p className={styles.discover_membership_content_text_p}>True style isn’t followed—it’s forged.</p>
                                {/* <Link href="">join the circle</Link> */}
                                </div>
                            </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default DiscoverMembership