import styles from '@/components/ui/Badge.module.css';
import clsx from 'clsx';

type BadgeVariant = 'green' | 'red' | 'yellow' | 'blue' | 'purple' | 'default';

type BadgeProps = {
  children: React.ReactNode;
  variant?: BadgeVariant;
};

export default function Badge({ children, variant = 'default' }: BadgeProps) {
  return (
    <span className={clsx(styles.badge, styles[variant])}>
      {children}
    </span>
  );
}
