import { useState } from 'react';
import { Search } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { customers } from '@/data/mockData';
import type { Customer } from '@/types';
import styles from '@/pages/CustomersPage.module.css';

function getStatusVariant(status: Customer['status']): 'green' | 'red' | 'yellow' {
  switch (status) {
    case 'active': return 'green';
    case 'inactive': return 'red';
    case 'pending': return 'yellow';
  }
}

export default function CustomersPage() {
  const [search, setSearch] = useState('');

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <div className={styles.searchBox}>
          <Search size={14} className={styles.searchIcon} />
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Search customers..."
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
          />
        </div>
        <div className={styles.summary}>
          <span>{filtered.length} customers</span>
        </div>
      </div>

      <Card title="All Customers" subtitle="Manage your customer base">
        <div className={styles.table}>
          <div className={styles.thead}>
            <span>Customer</span>
            <span>Email</span>
            <span>Status</span>
            <span>Total Spent</span>
            <span>Joined</span>
          </div>
          {filtered.map((customer) => (
            <div key={customer.id} className={styles.trow}>
              <div className={styles.customerCell}>
                <div className={styles.avatar}>{customer.avatar}</div>
                <span className={styles.name}>{customer.name}</span>
              </div>
              <span className={styles.email}>{customer.email}</span>
              <Badge variant={getStatusVariant(customer.status)}>{customer.status}</Badge>
              <span className={styles.spent}>${customer.spent.toLocaleString()}</span>
              <span className={styles.date}>{customer.joined}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
