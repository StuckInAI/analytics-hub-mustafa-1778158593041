import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart, BarChart2 } from 'lucide-react';
import type { StatCard as StatCardType } from '@/types';
import styles from '@/components/ui/StatCard.module.css';

type StatCardProps = {
  card: StatCardType;
};

const iconMap: Record<string, React.ReactNode> = {
  dollar: <DollarSign size={20} />,
  users: <Users size={20} />,
  shopping: <ShoppingCart size={20} />,
  chart: <BarChart2 size={20} />,
};

export default function StatCard({ card }: StatCardProps) {
  const isPositive = card.change >= 0;

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <div className={styles.iconWrap} style={{ background: `${card.color}22`, color: card.color }}>
          {iconMap[card.icon]}
        </div>
        <span className={`${styles.badge} ${isPositive ? styles.positive : styles.negative}`}>
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {Math.abs(card.change)}%
        </span>
      </div>
      <div className={styles.value}>{card.value}</div>
      <div className={styles.label}>{card.title}</div>
      <div className={styles.sub}>{card.changeLabel}</div>
    </div>
  );
}
