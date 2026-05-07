import Card from '@/components/ui/Card';
import LineChart from '@/components/ui/LineChart';
import BarChart from '@/components/ui/BarChart';
import { revenueData, trafficData, categoryData } from '@/data/mockData';
import styles from '@/pages/AnalyticsPage.module.css';

const metrics = [
  { label: 'Page Views', value: '248,391', change: '+14.2%', color: 'var(--color-accent)' },
  { label: 'Bounce Rate', value: '36.4%', change: '-2.1%', color: 'var(--color-cyan)' },
  { label: 'Avg Session', value: '3m 42s', change: '+8.7%', color: 'var(--color-green)' },
  { label: 'New Visitors', value: '18,540', change: '+5.3%', color: 'var(--color-yellow)' },
];

export default function AnalyticsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.metricsRow}>
        {metrics.map((m) => (
          <div key={m.label} className={styles.metricCard}>
            <span className={styles.metricLabel}>{m.label}</span>
            <span className={styles.metricValue}>{m.value}</span>
            <span
              className={styles.metricChange}
              style={{ color: m.change.startsWith('+') ? 'var(--color-green)' : 'var(--color-red)' }}
            >
              {m.change}
            </span>
          </div>
        ))}
      </div>

      <div className={styles.charts}>
        <Card title="Revenue Trend" subtitle="Monthly revenue over the year" className={styles.wide}>
          <LineChart data={revenueData} height={200} color="var(--color-accent)" />
        </Card>
        <Card title="Weekly Traffic" subtitle="Daily user sessions" className={styles.narrow}>
          <BarChart data={trafficData} height={200} color="var(--color-cyan)" />
        </Card>
      </div>

      <Card title="Revenue Distribution" subtitle="By subscription tier">
        <div className={styles.barListWrap}>
          {categoryData.map((item) => (
            <div key={item.label} className={styles.barListItem}>
              <span className={styles.barListLabel}>{item.label}</span>
              <div className={styles.barListTrack}>
                <div
                  className={styles.barListFill}
                  style={{ width: `${item.value}%`, background: 'var(--color-accent)' }}
                />
              </div>
              <span className={styles.barListPct}>{item.value}%</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
