// import Link from 'next/link'
// import React from 'react'

// const LuxuryBag = () => {
//   return (
//     <div className='luxury_bag_section'>
//         <div className='luxury_bag_section_left'>
//             <img src="/images/lbag1.png" alt="luxury bag" />
//         </div>
//         <div className='luxury_bag_section_content'>
//             <p>NEW PRODUCT</p>
//             <h4>LE BACKPACK</h4>
//             <Link className='video_text_button_women' href="/collection/bags">SHOP</Link>
//         </div>
//     </div>
//   )
// }

// export default LuxuryBag


import Link from 'next/link'
import React from 'react'
import styles from './Home.module.css';
import imgImage from "../../../../../public/images/footwear11.png";
import imgImage1 from "../../../../../public/images/footwear11mob.png";
import imgImage2 from "../../../../../public/images/black_shoe.png";
import imgImage3 from "../../../../../public/images/black_shoe.png";
import Image from 'next/image';


const LuxuryBag = () => {
  return (
    <div className='luxury_bag_section_container'>

<div className='row'>
<div className='col-lg-8'>
    <Link href="collection/bags" className={`${styles.category_section} ${styles.men_section}`}>
<div className='luxury_bag_section'>
        <div className='luxury_bag_section_left'>
            <img className='d-none d-lg-block' src="/images/lbag11.png" alt="luxury bag" />
            <img className='d-lg-none' src="/images/lbag11mob.png" alt="luxury bag" />
        </div>
        <div className={`${styles.category_label} ${styles.men_label}`}>
            <p>Bags</p>
          </div>
    </div>
    </Link>
</div>
<div className='col-lg-4'>
<div className={`${styles.fashion_categories_container} ${styles.luxury_bag_section_right} luxury_bag_section_right`}>
      
      <Link href="collection/men-footwear" className={`${styles.category_section} ${styles.men_section}`}>
        <div className={`${styles.category_section} ${styles.men_section}`}>
          <div className={styles.image_wrapper}>
            <Image
              src={imgImage3}
              alt="Fashion Men"
              fill
              style={{ objectFit: 'cover' }}
              className="d-none d-lg-block"
            />
            <Image
              src={imgImage2}
              alt="Fashion Men Mobile"
              fill
              style={{ objectFit: 'cover' }}
              className="d-lg-none"
            />
          </div>
          <div className={styles.overlay_effect}></div>
          <div className={`${styles.category_label} ${styles.men_label}`}>
            <p>men <span>footwear</span></p>
          </div>
        </div>
      </Link>

      <Link href="collection/women-footwear" className={`${styles.category_section} ${styles.women_section}`}>
        <div className={`${styles.category_section} ${styles.women_section}`}>
          <div className={styles.image_wrapper}>
            <Image
              src={imgImage}
              alt="Fashion Women"
              fill
              style={{ objectFit: 'cover' }}
              className="d-none d-lg-block"
            />
            <Image
              src={imgImage1}
              alt="Fashion Women Mobile"
              fill
              style={{ objectFit: 'cover' }}
              className="d-lg-none"
            />
          </div>
          <div className={styles.overlay_effect}></div>
          <div className={`${styles.category_label} ${styles.women_label}`}>
            <p>Women <span>Footwear</span></p>
          </div>
        </div>
      </Link>

    </div>
</div>
</div>
 





    </div>
  )
}

export default LuxuryBag