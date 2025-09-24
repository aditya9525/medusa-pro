"use client"

import React from 'react'
import { useRouter } from 'next/navigation'

const IndividualMemebership = () => {
  const router = useRouter();
  return (
    <div>
          <section>
                <div className="membership_works_section MWS_section mws_individual_Reverse">
                    <div className="row">
                      
                        <div className="col-lg-5">
                            <div className="Membership_works_section_content_text_container MWSCT_vision_container">
                                <div className="Membership_works_section_content_text mwsct_philosophy_width">
                                    <h2>The Artisan</h2>
                                        {/* <h6>Individual Membership</h6> */}
                                    <p>
                                    Your wardrobe is your evolving self-portrait —intimate, expressive, and uniquely your own. Be a part of circle owning personal journey of meaning, artistry, and intentional living. 
                                    </p>
                                    <p className='mwsct_philosophy_italic'>Begin alone, but never in isolation. Every member becomes part of our greater circle.</p>
                                    <div className="MWSC_text_form MWSC_text_form_widths">
                                        <div onClick={() => router.push('/innocent')} style={{cursor: 'pointer'}} className="video_text_button_women vtbw_member vtbw_member_individual">
                                        <button  type="button">Step inside the circle</button>
                                        </div>

                                    </div>
                                </div>

                            </div>
                        </div>
                        <div className="col-lg-7">
                            <div className="Membership_works_section_content_img">
                                <img src="/images/artisiangirl.png" className="banner-desk" alt="Mission 1" />
                                <img src="/images/artisiangirl.png" className="banner-mob" alt="Mission 1" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
    </div>
  )
}

export default IndividualMemebership