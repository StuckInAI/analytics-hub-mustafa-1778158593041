import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart3,
  Users,
  ShoppingCart,
  Settings,
  Zap,
  ChevronRight,
} from 'lucide-react';
import styles from '@/components/layout/Sidebar.module.css';

type NavItem = {
  label: string;
  path: string;
  icon: React.ReactNode;
};

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
  { label: 'Analytics', path: '/analytics', icon: <BarChart3 size={18} /> },
  { label: 'Customers', path: '/customers', icon: <Users size={18} /> },
  { label: 'Orders', path: '/orders', icon: <ShoppingCart size={18} /> },
  { label: 'Settings', path: '/settings', icon: <Settings size={18} /> },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>
          <Zap size={18} fill="currentColor" />
        </div>
        <span className={styles.logoText}>Summon</span>
      </div>

      <nav className={styles.nav}>
        <span className={styles.navLabel}>MAIN MENU</span>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={`${styles.navItem} ${
              location.pathname === item.path ? styles.active : ''
            }`}
          >
            <span className={styles.navIcon}>{item.icon}</span>
            <span className={styles.navText}>{item.label}</span>
            {location.pathname === item.path && (
              <ChevronRight size={14} className={styles.navArrow} />
            )}
          </NavLink>
        ))}
      </nav>

      <div className={styles.upgrade}>
        <div className={styles.upgradeIcon}>✦</div>
        <div>
          <p className={styles.upgradeTitle}>Upgrade to Pro</p>
          <p className={styles.upgradeText}>Unlock all features</p>
        </div>
      </div>

      <div className={styles.profile}>
        <div className={styles.avatar}>JD</div>
        <div className={styles.profileInfo}>
          <p className={styles.profileName}>John Doe</p>
          <p className={styles.profileRole}>Admin</p>
        </div>
        <div className={styles.profileStatus} />
      </div>
    </aside>
  );
}
