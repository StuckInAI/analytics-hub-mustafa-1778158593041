import type { ChartPoint } from '@/types';
import styles from '@/components/ui/DonutChart.module.css';

type DonutChartProps = {
  data: ChartPoint[];
  colors?: string[];
  size?: number;
};

const defaultColors = [
  'var(--color-accent)',
  'var(--color-cyan)',
  'var(--color-green)',
  'var(--color-yellow)',
];

export default function DonutChart({ data, colors = defaultColors, size = 140 }: DonutChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const radius = 50;
  const cx = 60;
  const cy = 60;
  const strokeW = 18;
  const circumference = 2 * Math.PI * radius;

  let cumulativeAngle = -90;

  const segments = data.map((d, i) => {
    const pct = d.value / total;
    const dashLen = pct * circumference;
    const rotation = cumulativeAngle;
    cumulativeAngle += pct * 360;
    return { ...d, dashLen, rotation, color: colors[i % colors.length] };
  });

  return (
    <div className={styles.wrap}>
      <svg width={size} height={size} viewBox="0 0 120 120">
        {segments.map((seg, i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth={strokeW}
            strokeDasharray={`${seg.dashLen} ${circumference - seg.dashLen}`}
            strokeDashoffset={0}
            transform={`rotate(${seg.rotation} ${cx} ${cy})`}
            strokeLinecap="butt"
          />
        ))}
        <circle cx={cx} cy={cy} r={radius - strokeW / 2 - 2} fill="var(--color-surface)" />
      </svg>
      <div className={styles.legend}>
        {data.map((d, i) => (
          <div key={i} className={styles.legendItem}>
            <span className={styles.dot} style={{ background: colors[i % colors.length] }} />
            <span className={styles.legendLabel}>{d.label}</span>
            <span className={styles.legendValue}>{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
