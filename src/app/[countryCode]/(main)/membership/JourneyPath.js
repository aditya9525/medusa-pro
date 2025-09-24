"use client";
import React, { useState } from 'react'
import styles from './membership.module.css'
import Image from 'next/image'
import MembershipRequest from './MembershipRequest'

const JourneyPath = () => {
  const [showMembershipForm, setShowMembershipForm] = useState(false);

  const handleOpenMembershipForm = () => {
    setShowMembershipForm(true);
  };

  const handleCloseMembershipForm = () => {
    setShowMembershipForm(false);
  };

  return (
    <div>
        <section>
            <div className={styles.journey_path_container}>
                <h2>One Journey, Two Paths</h2>

                <div className={styles.journey_path_content}>
                    <div className={styles.journey_path_content_image}>
                     <img className="banner-desk" src="/images/journey.webp" alt="Journey Path" />
                    <img className="banner-mob" src="/images/journey_mobile.png" alt="Journey Path" />
                    </div>
                    <div className={styles.journey_path_content_right}>
                        <h3>This is who I am</h3>
                        <p>we believe that true style begins within. Our connoisseurship Circle are crafted  for the souls seeking meaning, artistry, and legacy in every choice.</p>
                        <button className='video_text_button_women' onClick={handleOpenMembershipForm}>Request Membership</button>
                    </div>
                </div>
            </div>
        </section>

        {/* Membership Request Modal */}
        {showMembershipForm && (
          <MembershipRequest onClose={handleCloseMembershipForm} />
        )}
    </div>
  )
}

export default JourneyPath