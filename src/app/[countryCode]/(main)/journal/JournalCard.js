import React from 'react';

const JournalCard = () => {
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
    <section>
      <div className="Journals_card_section Journals_card_section_journal">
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
    </section>
  );
};

export default JournalCard;
