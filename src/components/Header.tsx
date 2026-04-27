'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Video, ListPlus, FolderOpen } from 'lucide-react';
import styles from './Header.module.css';

const navItems = [
  { href: '/', label: 'Practice', icon: Video },
  { href: '/custom', label: 'Custom Questions', icon: ListPlus },
  { href: '/recordings', label: 'My Recordings', icon: FolderOpen },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoAccent}>Inter</span>
          <span>Prep</span>
        </Link>

        <nav className={styles.nav}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${isActive ? styles.active : ''}`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}