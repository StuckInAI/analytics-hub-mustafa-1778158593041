import { useState } from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { orders } from '@/data/mockData';
import type { Order } from '@/types';
import styles from '@/pages/OrdersPage.module.css';

type FilterStatus = 'all' | Order['status'];

function getStatusVariant(status: Order['status']): 'green' | 'yellow' | 'red' | 'blue' {
  switch (status) {
    case 'completed': return 'green';
    case 'pending': return 'yellow';
    case 'cancelled': return 'red';
    case 'processing': return 'blue';
  }
}

export default function OrdersPage() {
  const [filter, setFilter] = useState<FilterStatus>('all');

  const filtered = filter === 'all' ? orders : orders.filter((o) => o.status === filter);

  const filters: FilterStatus[] = ['all', 'completed', 'pending', 'processing', 'cancelled'];

  return (
    <div className={styles.page}>
      <div className={styles.filters}>
        {filters.map((f) => (
          <button
            key={f}
            className={`${styles.filterBtn} ${filter === f ? styles.active : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'All Orders' : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <Card title="Orders" subtitle={`Showing ${filtered.length} orders`}>
        <div className={styles.table}>
          <div className={styles.thead}>
            <span>Order ID</span>
            <span>Customer</span>
            <span>Product</span>
            <span>Amount</span>
            <span>Date</span>
            <span>Status</span>
          </div>
          {filtered.map((order) => (
            <div key={order.id} className={styles.trow}>
              <span className={styles.orderId}>{order.id}</span>
              <span className={styles.cell}>{order.customer}</span>
              <span className={styles.cell}>{order.product}</span>
              <span className={styles.amount}>${order.amount}</span>
              <span className={styles.date}>{order.date}</span>
              <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
