import React, { type ReactNode } from 'react';
import styles from './MainLayout.module.css';

interface MainLayoutProps {
  sidebar: ReactNode;
  header: ReactNode;
  topbar: ReactNode;
  children: ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ sidebar, header, topbar, children }) => {
  return (
    <div className={styles.root}>
      {topbar}
      {header}
      <div className={styles.body}>
        <div className={styles.sidebar}>{sidebar}</div>
        <main className={styles.main}>{children}</main>
      </div>
    </div>
  );
};

export default MainLayout;
