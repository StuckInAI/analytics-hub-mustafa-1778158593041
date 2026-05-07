import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Search, Sun } from 'lucide-react';
import styles from '@/components/layout/Header.module.css';

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/analytics': 'Analytics',
  '/customers': 'Customers',
  '/orders': 'Orders',
  '/settings': 'Settings',
};

export default function Header() {
  const location = useLocation();
  const [searchValue, setSearchValue] = useState('');

  const title = pageTitles[location.pathname] || 'Dashboard';

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>Welcome back, John 👋</p>
      </div>
      <div className={styles.right}>
        <div className={styles.searchBox}>
          <Search size={14} className={styles.searchIcon} />
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Search..."
            value={searchValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchValue(e.target.value)}
          />
        </div>
        <button className={styles.iconBtn}>
          <Sun size={16} />
        </button>
        <button className={styles.iconBtn}>
          <Bell size={16} />
          <span className={styles.badge}>3</span>
        </button>
        <div className={styles.avatar}>JD</div>
      </div>
    </header>
  );
}
