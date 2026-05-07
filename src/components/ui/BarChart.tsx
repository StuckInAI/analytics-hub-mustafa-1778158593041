import type { ChartPoint } from '@/types';
import styles from '@/components/ui/BarChart.module.css';

type BarChartProps = {
  data: ChartPoint[];
  height?: number;
  color?: string;
  showSecondary?: boolean;
};

export default function BarChart({ data, height = 160, color = 'var(--color-accent)', showSecondary = false }: BarChartProps) {
  const max = Math.max(...data.map((d) => d.value));

  return (
    <div className={styles.chart} style={{ height }}>
      <div className={styles.bars}>
        {data.map((point, i) => {
          const pct = (point.value / max) * 100;
          const secPct = point.secondary ? (point.secondary / max) * 100 : 0;
          return (
            <div key={i} className={styles.group}>
              {showSecondary && point.secondary !== undefined && (
                <div
                  className={styles.bar}
                  style={{
                    height: `${secPct}%`,
                    background: 'var(--color-border)',
                    borderRadius: '4px 4px 0 0',
                  }}
                />
              )}
              <div
                className={styles.bar}
                style={{
                  height: `${pct}%`,
                  background: color,
                  borderRadius: '4px 4px 0 0',
                }}
              />
              <span className={styles.barLabel}>{point.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
