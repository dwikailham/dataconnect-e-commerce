import React, { useState, useEffect } from 'react';
import * as Antd from 'antd';
import { 
  HistoryOutlined, 
  UserOutlined, 
  ShoppingOutlined, 
  CheckCircleOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  WalletOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';
import { User } from '../types';

const { Title, Text } = Antd.Typography;

interface DashboardProps {
  user: User;
}

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [stats, setStats] = useState({ transactions: 0, customers: 0, totalSpent: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [transRes, usersRes] = await Promise.all([
          fetch('/api/transactions'),
          fetch('/api/users?role=customer')
        ]);
        const trans = await transRes.json();
        const users = await usersRes.json();
        
        const userTrans = user.role === 'admin' ? trans : trans.filter((t: any) => t.userId === user.id);
        const totalSpent = userTrans.reduce((sum: number, t: any) => sum + t.amount, 0);

        setStats({
          transactions: userTrans.length,
          customers: users.length,
          totalSpent
        });
      } catch (error) {
        Antd.message.error('Failed to fetch statistics');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user]);

  const StatCard = ({ title, value, icon, color, trend, suffix = '' }: any) => (
    <Antd.Card variant="borderless" className="h-full">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <Text type="secondary" style={{ fontSize: 13, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            {title}
          </Text>
          <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <Title level={2} style={{ margin: 0, fontWeight: 700 }}>{value}</Title>
            {suffix && <Text type="secondary" style={{ fontSize: 14 }}>{suffix}</Text>}
          </div>
          {trend && (
            <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
              <Text type={trend > 0 ? 'success' : 'danger'} style={{ fontSize: 12, fontWeight: 600 }}>
                {trend > 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />} {Math.abs(trend)}%
              </Text>
              <Text type="secondary" style={{ fontSize: 12 }}>vs last month</Text>
            </div>
          )}
        </div>
        <div style={{ 
          width: 48, 
          height: 48, 
          borderRadius: 12, 
          background: `${color}15`, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          color: color,
          fontSize: 20
        }}>
          {icon}
        </div>
      </div>
    </Antd.Card>
  );

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 40 }}>
        <Title level={2} style={{ margin: 0, fontWeight: 700 }}>Dashboard Overview</Title>
        <Text type="secondary" style={{ fontSize: 16 }}>
          Welcome back, <Text strong color="primary">{user.name}</Text>. Here's your account summary.
        </Text>
      </div>

      <Antd.Row gutter={[24, 24]}>
        <Antd.Col xs={24} sm={12} lg={8}>
          <StatCard 
            title="Total Transactions" 
            value={stats.transactions} 
            icon={<HistoryOutlined />} 
            color="#1677ff"
            trend={12}
            suffix="Records"
          />
        </Antd.Col>
        {user.role === 'admin' ? (
          <Antd.Col xs={24} sm={12} lg={8}>
            <StatCard 
              title="Active Customers" 
              value={stats.customers} 
              icon={<UserOutlined />} 
              color="#52c41a"
              trend={5}
              suffix="Users"
            />
          </Antd.Col>
        ) : (
          <Antd.Col xs={24} sm={12} lg={8}>
            <StatCard 
              title="Total Spending" 
              value={`Rp ${stats.totalSpent.toLocaleString()}`} 
              icon={<WalletOutlined />} 
              color="#52c41a"
              trend={-2}
            />
          </Antd.Col>
        )}
        <Antd.Col xs={24} sm={12} lg={8}>
          <StatCard 
            title="System Status" 
            value="Optimal" 
            icon={<ThunderboltOutlined />} 
            color="#faad14"
          />
        </Antd.Col>
      </Antd.Row>

      <Antd.Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Antd.Col xs={24} lg={16}>
          <Antd.Card title={<Text strong>Recent Activity</Text>} variant="borderless" extra={<Antd.Button type="link">View All</Antd.Button>}>
            <Antd.Empty description="No recent activity to show" style={{ padding: '40px 0' }} />
          </Antd.Card>
        </Antd.Col>
        <Antd.Col xs={24} lg={8}>
          <Antd.Card title={<Text strong>Quick Actions</Text>} variant="borderless">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Antd.Button block icon={<ShoppingOutlined />}>Browse Packages</Antd.Button>
              <Antd.Button block icon={<HistoryOutlined />}>View History</Antd.Button>
              <Antd.Button block icon={<UserOutlined />}>Update Profile</Antd.Button>
            </div>
          </Antd.Card>
        </Antd.Col>
      </Antd.Row>
    </div>
  );
};
