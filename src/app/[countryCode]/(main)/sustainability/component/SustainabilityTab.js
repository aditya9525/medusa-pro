"use client"
import { useState } from 'react';
import styles from '../page.module.css';
import VerdureAtelier from './VerdureAtelier';
import SustainableDesign from './SustainableDesign';
import ShopRenew from './ShopRenew';
import WasteNoMore from './WasteNoMore';

// Placeholder components for each tab


const tabs = [
  { label: 'Verdure Atelier', component: <VerdureAtelier/> },
  { label: 'Sustainable Design', component: <SustainableDesign /> },
  { label: 'Shop Renew', component: <ShopRenew /> },
  { label: 'Waste No More', component: <WasteNoMore /> },
];

export default function SustainabilityTab() {
  const [selected, setSelected] = useState(0);

  return (
    <>
      <div className={styles.sustainabilityTabContainer}>
        {tabs.map((tab, idx) => (
          <button
            key={tab.label}
            className={
              idx === selected
                ? `${styles.tabButton} ${styles.activeTab}`
                : styles.tabButton
            }
            onClick={() => setSelected(idx)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className={styles.tabContent}>{tabs[selected].component}</div>
    </>
  );
}