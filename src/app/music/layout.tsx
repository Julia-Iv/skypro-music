import { ReactNode } from 'react';
import styles from './layout.module.css';
import Bar from '@/app/components/Bar/Bar';
import MainSidebar from '@/app/components/MainSidebar/MainSidebar';
import MainNav from '@/app/components/MainNav/MainNav';

interface MusicLayoutProps {
  children: ReactNode;
}

export default function MusicLayout({ children }: MusicLayoutProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <main className={styles.main}>
          <MainNav />
          {children}
          <MainSidebar />
        </main>
        <Bar />
      </div>
    </div>
  );
}
