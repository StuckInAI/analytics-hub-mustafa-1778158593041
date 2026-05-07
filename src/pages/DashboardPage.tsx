import StatCard from '@/components/ui/StatCard';
import Card from '@/components/ui/Card';
import BarChart from '@/components/ui/BarChart';
import LineChart from '@/components/ui/LineChart';
import DonutChart from '@/components/ui/DonutChart';
import Badge from '@/components/ui/Badge';
import { statCards, revenueData, trafficData, categoryData, orders } from '@/data/mockData';
import type { Order } from '@/types';
import styles from '@/pages/DashboardPage.module.css';

function getStatusVariant(status: Order['status']) {
  switch (status) {
    case 'completed': return 'green';
    case 'pending': return 'yellow';
    case 'cancelled': return 'red';
    case 'processing': return 'blue';
    default: return 'default';
  }
}

export default function DashboardPage() {
  return (
    <div className={styles.page}>
      {/* Stat Cards */}
      <div className={styles.statsGrid}>
        {statCards.map((card) => (
          <StatCard key={card.id} card={card} />
        ))}
      </div>

      {/* Charts row */}
      <div className={styles.chartsRow}>
        <Card title="Revenue Overview" subtitle="Monthly revenue vs last year" className={styles.chartWide}>
          <BarChart data={revenueData} height={180} color="var(--color-accent)" showSecondary />
        </Card>
        <Card title="User Traffic" subtitle="Daily active users this week" className={styles.chartNarrow}>
          <LineChart data={trafficData} height={180} color="var(--color-cyan)" />
        </Card>
      </div>

      {/* Bottom row */}
      <div className={styles.bottomRow}>
        {/* Recent orders */}
        <Card title="Recent Orders" subtitle="Latest 5 transactions" className={styles.ordersCard}>
          <div className={styles.table}>
            <div className={styles.thead}>
              <span>Order ID</span>
              <span>Customer</span>
              <span>Product</span>
              <span>Amount</span>
              <span>Status</span>
            </div>
            {orders.slice(0, 5).map((order) => (
              <div key={order.id} className={styles.trow}>
                <span className={styles.orderId}>{order.id}</span>
                <span className={styles.cell}>{order.customer}</span>
                <span className={styles.cell}>{order.product}</span>
                <span className={styles.amount}>${order.amount}</span>
                <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Donut chart */}
        <Card title="Revenue by Plan" subtitle="Breakdown by subscription type" className={styles.donutCard}>
          <DonutChart data={categoryData} />
        </Card>
      </div>
    </div>
  );
}
