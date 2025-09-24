'use client'
import React from 'react'
import styles from '../membership/membership.module.css'
import { useRouter } from 'next/navigation'



const ReadyApply = () => {
  const router = useRouter()
  return (
    <div>
        <section>
            <div className={styles.ready_apply_container}>
                <img className="banner-desk" src="/images/readyapply.webp" alt="Ready to apply"/>
                <img className="banner-mob" src="/images/readyapply_mobile.png" alt="Ready to apply"/>  

                <div className={styles.ready_apply_content}>

                <h2>Become the creator</h2>
                <p>ecause your presence — and your choices — will outlast fashion.</p>
                <div className={`${styles.ready_apply_content_button} MWSC_text_form`}>
                <div onClick={() => router.push('/membership')} style={{cursor: 'pointer'}} className="video_text_button_women vtbw_member vtbw_member_individual vtbw_member_intension">

                                        <button type="button">Step Into the creator Circle</button>
                                        </div>

                                    </div>
                </div>

            </div>
        </section>
    </div>
  )
}

export default ReadyApply