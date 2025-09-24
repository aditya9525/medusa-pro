import React from 'react';
import styles from './journalDetails.module.css';

const JournalDetails = () => {

  const products = [
    {
      id: 1,
      image: "/images/jd-4.jpg",
      title: "The Silence in Linen",
      description: "From soil to stitch, we honor life cycles. Our materials are sourced from biodynamic farms, our textiles from mills that think in circles.",
      link: "/journaldetails",
      date: "Jun 20, 2025"
    },
    {
      id: 2,
      image: "/images/jd-3.png", 
      title: "Regenerative by Design",
      description: "From soil to stitch, we honor life cycles. Our materials are sourced from biodynamic farms, our textiles from mills that think in circles.",
      link: "/journalregenerative",
      date: "Jul 16, 2025"
    },
    {
      id: 3,
      image: "/images/coliving.png", 
      title: "Co-Living Earth",
      description: "we are reimagining luxury as a place where science, craft, and conscience move in harmony.",
      link: "/journal-coliving",
      date: "Aug 07, 2025"
    }
   
  ];


  return (
    <div>
      <section>
        <div className={styles.journal_details_container}>
          <div className={styles.journal_details_content}>
            <div className={styles.journal_details_image}>
              <div className={styles.journal_details_image_container}>
                <img src="/images/jd-3.png" alt="journal-banner" />
              </div>
            </div>
            <div className={styles.journal_details_text}>
              <div className={styles.journal_details_text_container}>
                <div className={styles.journal_details_text_content}>
                  <h2>Regenerative  by Design</h2>
                  <p>
                    There is a kind of creation that resists the noise of trends. It listens, instead, to the deeper rhythms of the earth, of hands in craft, of stories that move quietly across generations.
                  </p>
                  <p>
                    In the world we are building, a garment is never merely sewn. It is gathered, shaped, and returned a meditation on patience and promise. Our atelier is a place where fabric remembers the seed, and every seam is an invitation to longevity.
                  </p>
                  <p>
                    We believe that what endures is not simply what is made to last, but what is made to return. Each piece, from the first cut to the last stitch, is conceived with a consciousness of cycles:  Of fields renewing, of skills inherited, of intentions carried forward.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className={styles.journal_details_container}>
          <div className={`${styles.journal_details_content} ${styles.revered}`}>
            <div className={styles.journal_details_text}>
              <div className={styles.journal_details_text_container}>
                <div className={styles.journal_details_text_content}>
                  <h2>The Quiet Return:
                    On Beauty, Time,
                    and Renewal</h2>
                  <p>
                    True elegance is neither fleeting nor static. It is alive receptive to change, gentle in transition, generous in return.To possess is not the end, but a beginning: an act of stewardship. We invite our patrons to become caretakers, to honor not just the beauty of now, but the quiet potential for renewal embedded within every thread.
                  </p>
                  <p>
                    In our house, the most significant signature is the one left by time.
                    A well-worn hem, a softened sleeve, a garment cherished and then returned—not as waste, but as a promise kept to the earth and to those who will come after.
                  </p>
                  <p>
                    The art we pursue is not that of perfection, but of graceful continuity.
                    We are guided by the conviction that each object can become an heirloom, not by preservation alone, but by regeneration—transformed with reverence, handed on with care, woven with gratitude.
                  </p>
                  <p>
                    In every new beginning, there is the echo of what was, and the quiet anticipation of what might be.
                  </p>
                </div>
              </div>
            </div>
            <div className={styles.journal_details_image}>
              <div className={styles.journal_details_image_container}>
                <img src="/images/jd-4.jpg" alt="journal-banner" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className={styles.journal_details_container}>
          <div className={styles.journal_details_content}>
            <div className={styles.journal_details_image}>
              <div className={styles.journal_details_image_container}>
                <img src="/images/jd-3.png" alt="journal-banner" />
              </div>
            </div>
            <div className={styles.journal_details_text}>
              <div className={styles.journal_details_text_container}>
                <div className={styles.journal_details_text_content}>
                  <h2>Dressing in Living Memory</h2>
                  <p>
                    What does true luxury feel like?
                  </p>
                  <p>
                    It’s not the weight of gold or the flash of trends. It’s softness that lingers, scentless, effortless. Bamboo fabric touches the skin like moonlight touches water—barely there, yet unforgettable. Our wearables do not shout. They murmur. They move with the wearer, adapting, evolving, becoming a second skin. They hold the echo of nature’s rhythm and the pulse of quiet craftsmanship.
                  </p>
                  <p>
                    Fashion, here, is a form of memory. A living journal. Not mass-produced noise—but carefully composed silence, tailored to those who choose differently. Those who believe elegance can be gentle, enduring, and kind.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =============== Journals Card Section ============== */}
      <section>
        <div className={styles.Journals_card_section_container}>
          <div className={styles.Journals_card_section_heading}>
            <h2>Related Journals</h2>
          </div>
            <div className="Journals_card_section Journals_card_section_journal jcsj_related_journals">
        {products.map((product, index) => (
          <div
            className={`Journals_card_section_content ${index === 5 ? 'jscj_margin_bottom' : ''}`}
            key={product.id}
          >
            <div className="Journals_card_section_content_img">
              <img src={product.image} alt={product.title} />
            </div>
            <div className="Journals_card_section_content_text">
              <p>{product.date}</p>
              <h2>{product.title}</h2>
              <h5>{product.description}</h5>
              <a href={product.link}>step inside the story</a>
            </div>
          </div>
        ))}
      </div>
        </div>
      </section>
    </div >
  );
};

export default JournalDetails;