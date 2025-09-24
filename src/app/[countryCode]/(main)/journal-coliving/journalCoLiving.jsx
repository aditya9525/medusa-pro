import React from 'react';
import stylesjr from './journalCoLiving.module.css';
import styles from '../journaldetails/journalDetails.module.css';
const JournalCoLiving = () => {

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
            <div className={stylesjr.journalCoLiving}>
                <div className={stylesjr.journalCoLiving_text_container}>
                <h2>Co-Living Earth: Verdure Atelier’s Innovation & Partnership Playbook for a Cruelty-Free Luxury Future</h2>
                <p>At Verdure Atelier (VA), we are reimagining luxury as a place where science, craft, and conscience move in harmony. Our innovation strategy and partnership model are built around one uncompromising vision: to create premium materials that are free from PU and PVC, engineered for landfill biodegradability, and rooted in agricultural by-products instead of animal skins. We believe true pride is not in wearing another creature’s skin, but in protecting the living planet we all share.</p>
                </div>
                <div className={stylesjr.journalCoLiving_image_container}>
                    <img src="/images/coliving.png" alt="Journal CoLiving" />
                </div>
            </div>

            <div className={styles.journal_details_container}>
          <div className={styles.journal_details_content}>
            <div className={styles.journal_details_image}>
              <div className={styles.journal_details_image_container}>
                <img src="/images/jd-3.png" alt="journal-banner" />
              </div>
            </div>
            <div className={styles.journal_details_text}>
              <div className={styles.journal_details_text_container}>
                <div className={`${styles.journal_details_text_content} ${stylesjr.journal_details_text_content}`}>
                  <h2 className={stylesjr.journal_details_text_content_h2}>The Problem We Refuse to Normalize</h2>
                  <p className={stylesjr.journal_details_text_content_p}>
                  Fashion has long depended on two destructive paths: animal skins that cause suffering, and plastic-based “vegan” substitutes that outlive their purpose by centuries. Both come at the expense of ecosystems, human health, and ethical integrity. At Verdure Atelier, we reject this false choice. Our guiding principle is clear—design products that put the planet first without compromising beauty, performance, or luxury.
                  </p>
                
                </div>
              </div>
            </div>
          </div>
        </div>


        <div className={stylesjr.journal_details_material}>
            <h2>Our Material Architecture: Designed for Circularity</h2>
            <p>Our materials are not just alternatives; they are architectures for a circular future. Today, Verdure Atelier works with a carefully developed composition that blends banana crop waste, natural additives, cotton, tomato pomace, and biopolymers, all anchored to a cotton canvas backing. This design ensures strength, tactility, and repairability while remaining free from PU and PVC and engineered to fully biodegrade at the end of its useful life.</p>
            <p>By sourcing agricultural by-products like banana pseudostems and tomato residues, we reduce reliance on virgin, animal, and petrochemical resources. A natural-dominant chemistry minimizes toxicity while preserving the handfeel and durability luxury demands. Cotton canvas provides stability and separability, while biopolymers fine-tune strength and resistance without defaulting to plastics. Every layer of this architecture is designed with end-of-life in mind.</p>
        </div>


        <div className={stylesjr.journal_details_material}>
            <h2>The Verdure Atelier Innovation Stack</h2>
            <p>Our approach to innovation extends across seven interconnected layers. We begin with materials science, transforming agricultural waste into luxury-grade surfaces and designing them for disassembly. We continue into manufacturing, where low-heat forming, water-lite finishing, and modular lamination reduce energy use, effluents, and waste.</p>
            <p>On the product side, we prioritize quiet-luxury silhouettes that celebrate material tactility over logos, while embedding repair-first thinking into every pattern. Our business model reflects the same philosophy through take-back programs, refurbishment credits, and authenticated second-life markets.</p>
            <p>Digital tools bring transparency, with material passports and life cycle dashboards that close the loop by tracking performance across use, repair, and returns. Partnerships form the backbone of this ecosystem—from farmer cooperatives and labs to dye houses and repair ateliers. Finally, our cultural innovation reframes luxury as care taken, not lives taken, and brings consumers into a narrative of stewardship 
            and responsibility.</p>
        </div>

        <section>
        <div className={styles.journal_details_container}>
          <div className={`${styles.journal_details_content} ${styles.revered}`}>
            <div className={styles.journal_details_text}>
              <div className={styles.journal_details_text_container}>
                <div className={`${styles.journal_details_text_content} ${stylesjr.journal_details_text_content}`}>
                  <h2 className={stylesjr.journal_details_text_content_h2}>Building Through 
                  Partnerships
                    </h2>
                  <p className={stylesjr.journal_details_text_content_p}>
                  No innovation stands alone. Verdure Atelier thrives through partnerships that connect regenerative farming, advanced material science, and dignified craftsmanship.
                  </p>
               
                  <p className={stylesjr.journal_details_text_content_p}>
                  Upstream, we collaborate with farmer clusters and producer organizations, guaranteeing offtake for banana pseudostems and tomato pomace while rewarding soil-health practices. Midstream, we partner with labs and composite makers to co-develop biopolymers, plant-based dyes, and cotton backings that hold true to our standards of repairability and circularity. Downstream, we work with repair ateliers, reverse logistics partners, and resale platforms to ensure our products live long, elegant lives and return gracefully at the end of their journey.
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

      <div className={stylesjr.journal_details_material}>
            <h2>Proof-of-Quality Without Cruelty</h2>
            <p>Luxury is often measured by its longevity, and our products are no exception. Every item undergoes rigorous testing for tensile and tear strength, abrasion resistance, stitch-hold, hydrolysis, UV exposure, and colorfastness. Safety benchmarks rule out heavy metals, azo dyes, and harmful residues. Biodegradation is tested under international standards to ensure our materials fragment and return to the soil 
            without toxicity.</p>
            <p>The principle is simple: our products must perform like luxury while in use and only begin to break down once they have completed their useful life and returned through our take-back system.</p>
        </div>

        <div className={stylesjr.journal_details_material}>
            <h2>Measuring What Matters</h2>
            <p>We believe sustainability is measurable. Every product is tracked against clear performance and impact goals. We measure the percentage of agri-waste in each item, the balance between natural and synthetic additives, water and energy intensity, repair rates, resale recovery, and biodegradation timelines. These metrics are not side notes—they sit at the heart of our business model and are reviewed at the board level, tying sustainability directly to lifetime value.</p>
        </div>
        <div className={stylesjr.journal_details_material}>
            <h2>Brand Ethics and Human Truth</h2>
            <p>“There’s no pride in wearing someone else’s skin and flaunting it.” This belief anchors our ethics. At Verdure Atelier, luxury means the absence of harm and the presence of mastery. We design materials that remember where they came from and know how to return there. We celebrate the human hand, the dignity of repair, and the habitats that give us life—not trophies taken from them.</p>
        </div>

        <div className={stylesjr.journal_details_material}>
            <h2>The Roadmap Ahead</h2>
            <p>Our journey unfolds in generations. In our current Gen-1 materials, we are already PU and PVC-free, with 35 percent banana waste and less than five percent synthetics. Within the next 12 to 18 months, Gen-2 will introduce bio-crosslinkers, enzymatic finishes, expanded plant-based color libraries, and scaled take-back programs. Looking further to Gen-3, we aim for fully bio-based adhesion, compost-ready variants, and design cues that make disassembly intuitive.</p>
        </div>

        <div className={stylesjr.journal_details_material}>
            <h2>Governance and Integrity</h2>
            <p>We approach claims with caution and evidence. Each assertion is tied to third-party test reports. Every SKU carries a digital passport linking back to batch data, repair options, and return pathways. Our suppliers commit to codes of conduct covering fair pay, water stewardship, and responsible chemical management. With each collection, we publish sustainability notes detailing what improved and what is next. Transparency is not an accessory—it is our foundation.</p>
        </div>

        <div className={stylesjr.journal_details_material}>
            <h2>Teaching Note for Leaders and Students</h2>
            <p>Verdure Atelier’s work offers lessons for anyone leading or learning in design, business, or sustainability. The strategic choice to reject both animal leather and fossil-based synthetics means harder science, but cleaner outcomes. Our capability build shows that true advantage lies not in green marketing but in R&D and partnership orchestration. And our operating model reframes waste as an input, repair as a revenue stream, and second-life margin as a business imperative.</p>
        </div>


        <div className={`${stylesjr.journal_details_material} ${stylesjr.jdm_item}`}>
            <h2>What Goes Into Every VA Material</h2>
            <div className={stylesjr.journal_details_material_content}>
                <div className={stylesjr.journal_details_material_content_item}>
                    <h3>35%</h3>
                    <p>Banana crop waste (face/fill)</p>
                </div>
                <div className={stylesjr.journal_details_material_content_item}>
                    <h3>60%</h3>
                    <p>Natural additives (binders/finishes)</p>
                </div>
                <div className={stylesjr.journal_details_material_content_item}>
                    <h3>5%</h3>
                    <p>Synthetic additives</p>
                </div>
                <div className={stylesjr.journal_details_material_content_item}>
                    <h3>100% Cotton Canvas</h3>
                    <p>Backing</p>
                </div>
                <div className={stylesjr.journal_details_material_content_item}>
                    <h3>100% PU/PVC free</h3>
                    <p>Plastics avoided</p>
                </div>
                <div className={stylesjr.journal_details_material_content_item}>
                    <h3>100% landfill-biodegradable</h3>
                    <p>End-of-life</p>
                </div>
                <div className={stylesjr.journal_details_material_content_item}>
                    <h3>Cotton 50%, Tomato 30%, Biopolymer 20%</h3>
                    <p>End-of-life</p>
                </div>
            </div>
        </div>


        <div className={stylesjr.journalCoLiving}>
            <div className={stylesjr.journalCoLiving_text_container}>
                <h2>Co-Living Earth</h2>
                <p>No innovation stands alone. Verdure Atelier thrives through partnerships that connect regenerative farming, advanced material science, and dignified craftsmanship.</p>
                <p>Upstream, we collaborate with farmer clusters and producer organizations, guaranteeing offtake for banana pseudostems and tomato pomace while rewarding soil-health practices. Midstream, we partner with labs and composite makers to co-develop biopolymers, plant-based dyes, and cotton backings that hold true to our standards of repairability and circularity. Downstream, we work with repair ateliers, reverse logistics partners, and resale platforms to ensure our products live long, elegant lives and return gracefully at the end of their journey.</p>
                </div>
                <div className={stylesjr.journalCoLiving_image_container}>
                <img src="/images/livingreel.png" alt="Journal CoLiving" />
                </div>
            </div>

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
           
        </div>
    );
};

export default JournalCoLiving;