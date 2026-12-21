import React from 'react';
import styles from './online-dot.module.css';

/** Small green circle indicating online status. */
export const OnlineDot: React.FC = () => (
  <span className={styles.dot} aria-label="Online" />
);
