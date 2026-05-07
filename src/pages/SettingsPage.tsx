import { useState } from 'react';
import Card from '@/components/ui/Card';
import styles from '@/pages/SettingsPage.module.css';

type TabId = 'profile' | 'security' | 'notifications' | 'billing';

const tabs: { id: TabId; label: string }[] = [
  { id: 'profile', label: 'Profile' },
  { id: 'security', label: 'Security' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'billing', label: 'Billing' },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabId>('profile');
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('john@example.com');
  const [bio, setBio] = useState('Dashboard admin and product manager.');

  return (
    <div className={styles.page}>
      <div className={styles.tabs}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.activeTab : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'profile' && (
        <div className={styles.grid}>
          <Card title="Personal Information" subtitle="Update your profile details">
            <div className={styles.form}>
              <div className={styles.avatarSection}>
                <div className={styles.bigAvatar}>JD</div>
                <div>
                  <p className={styles.avatarName}>{name}</p>
                  <button className={styles.changeBtn}>Change photo</button>
                </div>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Full Name</label>
                <input
                  className={styles.input}
                  value={name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Email Address</label>
                <input
                  className={styles.input}
                  type="email"
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Bio</label>
                <textarea
                  className={styles.textarea}
                  value={bio}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setBio(e.target.value)}
                  rows={3}
                />
              </div>
              <button className={styles.saveBtn}>Save Changes</button>
            </div>
          </Card>

          <Card title="Account Stats" subtitle="Your account overview">
            <div className={styles.statsList}>
              {[
                { label: 'Member Since', value: 'Jan 2024' },
                { label: 'Total Orders', value: '42' },
                { label: 'Subscription', value: 'Enterprise' },
                { label: 'Storage Used', value: '4.2 GB / 10 GB' },
                { label: 'Last Login', value: 'Today, 9:42 AM' },
              ].map((stat) => (
                <div key={stat.label} className={styles.statRow}>
                  <span className={styles.statLabel}>{stat.label}</span>
                  <span className={styles.statValue}>{stat.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'security' && (
        <Card title="Security Settings" subtitle="Manage your account security">
          <div className={styles.form}>
            <div className={styles.field}>
              <label className={styles.label}>Current Password</label>
              <input className={styles.input} type="password" placeholder="••••••••" />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>New Password</label>
              <input className={styles.input} type="password" placeholder="••••••••" />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Confirm New Password</label>
              <input className={styles.input} type="password" placeholder="••••••••" />
            </div>
            <button className={styles.saveBtn}>Update Password</button>
          </div>
        </Card>
      )}

      {activeTab === 'notifications' && (
        <Card title="Notification Preferences" subtitle="Choose what you hear about">
          <div className={styles.toggleList}>
            {[
              { label: 'New Orders', desc: 'Get notified when a new order is placed', on: true },
              { label: 'Customer Signups', desc: 'Alert when a new customer registers', on: true },
              { label: 'Payment Failures', desc: 'Notify on failed payment attempts', on: false },
              { label: 'Weekly Reports', desc: 'Weekly analytics digest email', on: true },
              { label: 'Security Alerts', desc: 'Login from new devices or locations', on: true },
            ].map((item) => (
              <div key={item.label} className={styles.toggleRow}>
                <div>
                  <p className={styles.toggleLabel}>{item.label}</p>
                  <p className={styles.toggleDesc}>{item.desc}</p>
                </div>
                <div className={`${styles.toggle} ${item.on ? styles.toggleOn : ''}`}>
                  <div className={styles.toggleThumb} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'billing' && (
        <Card title="Billing & Subscription" subtitle="Manage your plan and payments">
          <div className={styles.billingWrap}>
            <div className={styles.planCard}>
              <div className={styles.planBadge}>Current Plan</div>
              <h3 className={styles.planName}>Enterprise</h3>
              <p className={styles.planPrice}>$999<span>/month</span></p>
              <ul className={styles.planFeatures}>
                <li>Unlimited users</li>
                <li>Advanced analytics</li>
                <li>Priority support</li>
                <li>Custom integrations</li>
              </ul>
              <button className={styles.saveBtn}>Manage Plan</button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
