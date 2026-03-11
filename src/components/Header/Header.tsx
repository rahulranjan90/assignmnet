import React from 'react';
import styles from './Header.module.css';

interface HeaderProps {
  dayLabel: string;
  totalDays: number;
  challengeTitle: string;
}

const Header: React.FC<HeaderProps> = ({ dayLabel, totalDays, challengeTitle }) => {
  return (
    <div className={styles.header}>
      <div className={styles.left}>
        <button className={styles.backBtn}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          <span>Back</span>
        </button>
        <div className={styles.divider} />
        <span className={styles.dayLabel}>Day {dayLabel} of {totalDays}</span>
      </div>

      <div className={styles.right}>
        <span className={styles.challengeTitle}>{challengeTitle}</span>
        <button className={styles.infoBtn} aria-label="Info">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="16" x2="12" y2="12"/>
            <line x1="12" y1="8" x2="12.01" y2="8"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Header;
