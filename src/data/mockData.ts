import type { Customer, Order, ChartPoint, StatCard } from '@/types';

export const statCards: StatCard[] = [
  {
    id: '1',
    title: 'Total Revenue',
    value: '$84,245',
    change: 12.5,
    changeLabel: 'vs last month',
    icon: 'dollar',
    color: 'var(--color-accent)',
  },
  {
    id: '2',
    title: 'Active Users',
    value: '12,489',
    change: 8.2,
    changeLabel: 'vs last month',
    icon: 'users',
    color: 'var(--color-cyan)',
  },
  {
    id: '3',
    title: 'New Orders',
    value: '3,842',
    change: -3.1,
    changeLabel: 'vs last month',
    icon: 'shopping',
    color: 'var(--color-green)',
  },
  {
    id: '4',
    title: 'Conversion Rate',
    value: '4.73%',
    change: 1.8,
    changeLabel: 'vs last month',
    icon: 'chart',
    color: 'var(--color-yellow)',
  },
];

export const revenueData: ChartPoint[] = [
  { label: 'Jan', value: 42000, secondary: 31000 },
  { label: 'Feb', value: 58000, secondary: 44000 },
  { label: 'Mar', value: 51000, secondary: 39000 },
  { label: 'Apr', value: 65000, secondary: 52000 },
  { label: 'May', value: 72000, secondary: 61000 },
  { label: 'Jun', value: 63000, secondary: 55000 },
  { label: 'Jul', value: 78000, secondary: 64000 },
  { label: 'Aug', value: 84000, secondary: 70000 },
  { label: 'Sep', value: 69000, secondary: 58000 },
  { label: 'Oct', value: 91000, secondary: 74000 },
  { label: 'Nov', value: 88000, secondary: 72000 },
  { label: 'Dec', value: 96000, secondary: 80000 },
];

export const trafficData: ChartPoint[] = [
  { label: 'Mon', value: 4200 },
  { label: 'Tue', value: 5800 },
  { label: 'Wed', value: 5100 },
  { label: 'Thu', value: 6500 },
  { label: 'Fri', value: 7200 },
  { label: 'Sat', value: 4800 },
  { label: 'Sun', value: 3900 },
];

export const customers: Customer[] = [
  { id: 'c1', name: 'Alice Johnson', email: 'alice@example.com', avatar: 'AJ', status: 'active', spent: 4820, joined: '2024-01-15' },
  { id: 'c2', name: 'Bob Martinez', email: 'bob@example.com', avatar: 'BM', status: 'active', spent: 3210, joined: '2024-02-20' },
  { id: 'c3', name: 'Carol Williams', email: 'carol@example.com', avatar: 'CW', status: 'inactive', spent: 1540, joined: '2023-11-10' },
  { id: 'c4', name: 'David Lee', email: 'david@example.com', avatar: 'DL', status: 'pending', spent: 890, joined: '2024-03-05' },
  { id: 'c5', name: 'Eva Chen', email: 'eva@example.com', avatar: 'EC', status: 'active', spent: 6720, joined: '2023-09-22' },
  { id: 'c6', name: 'Frank Brown', email: 'frank@example.com', avatar: 'FB', status: 'active', spent: 2340, joined: '2024-01-30' },
  { id: 'c7', name: 'Grace Kim', email: 'grace@example.com', avatar: 'GK', status: 'inactive', spent: 1120, joined: '2023-12-18' },
  { id: 'c8', name: 'Henry Davis', email: 'henry@example.com', avatar: 'HD', status: 'active', spent: 5490, joined: '2023-08-14' },
];

export const orders: Order[] = [
  { id: '#ORD-001', customer: 'Alice Johnson', product: 'Pro Plan', amount: 299, status: 'completed', date: '2024-12-01' },
  { id: '#ORD-002', customer: 'Bob Martinez', product: 'Basic Plan', amount: 99, status: 'pending', date: '2024-12-02' },
  { id: '#ORD-003', customer: 'Carol Williams', product: 'Enterprise', amount: 999, status: 'cancelled', date: '2024-12-03' },
  { id: '#ORD-004', customer: 'David Lee', product: 'Pro Plan', amount: 299, status: 'processing', date: '2024-12-04' },
  { id: '#ORD-005', customer: 'Eva Chen', product: 'Enterprise', amount: 999, status: 'completed', date: '2024-12-05' },
  { id: '#ORD-006', customer: 'Frank Brown', product: 'Basic Plan', amount: 99, status: 'completed', date: '2024-12-06' },
  { id: '#ORD-007', customer: 'Grace Kim', product: 'Pro Plan', amount: 299, status: 'pending', date: '2024-12-07' },
  { id: '#ORD-008', customer: 'Henry Davis', product: 'Enterprise', amount: 999, status: 'processing', date: '2024-12-08' },
];

export const categoryData: ChartPoint[] = [
  { label: 'Enterprise', value: 38 },
  { label: 'Pro Plan', value: 31 },
  { label: 'Basic Plan', value: 21 },
  { label: 'Free Tier', value: 10 },
];
