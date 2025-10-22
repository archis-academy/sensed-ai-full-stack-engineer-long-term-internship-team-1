import React from 'react';
import styles from './SecondaryHeader.module.scss';

import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export const SecondaryHeader: React.FC = () => {
  return (
    // 1. DIŞ SARMALAYICI (.secondaryHeader)
    <header className={styles.secondaryHeader}>
      
      {/* 2. İÇ CONTAINER (.container)*/}
      <div className={styles.container}>
        
        {/* 3. İÇERİK GRUPLARI*/}
        
        {/* Sol Grup */}
        <div className={styles.contactGroup}>
          {<FaMapMarkerAlt /> }
          <span>Rezilla, 18 Grattan St, Brooklyn</span> 
        </div>
        
        {/* Sağ Grup */}
        <div className={styles.contactGroup}>
          <a href="tel:+12062142298">
            { <FaPhone />}
            <span>+1 206-214-2298</span>
          </a>
          
          <a href="mailto:support@rezilla.com">
            {<FaEnvelope />}
            <span>support@rezilla.com</span>
          </a>
        </div>
        
      </div>
    </header>
  );
};
