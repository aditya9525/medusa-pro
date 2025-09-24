"use client";
import React, { useState } from 'react'
import styles from './membership.module.css'
import MembershipRequest from './MembershipRequest'

const ReadyApply = () => {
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
            <div className={styles.ready_apply_container}>
            <video
  src="/images/videomr.mp4"
  autoPlay
  muted
  loop
  playsInline
  preload="auto"
>
  <source src="/images/video2.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

                <div className={styles.ready_apply_content}>

                <h2>Ready to apply?</h2>
                <p>Our circle is open — but not infinite. Select your path, then choose your tier. We'll guide you from there — quietly, beautifully, and with purpose.</p>
                <div className={`${styles.ready_apply_content_button} MWSC_text_form`}>
                                    <div onClick={handleOpenMembershipForm} style={{cursor: 'pointer'}} className="video_text_button_women vtbw_member vtbw_member_individual vtbw_member_ready">
                                        <button type="button" >REQUEST Membership</button>
                                        </div>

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

export default ReadyApply