/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import * as Antd from 'antd';
import {
  DashboardOutlined,
  UserOutlined,
  ShoppingOutlined,
  HistoryOutlined,
  LogoutOutlined,
  MobileOutlined,
  InfoCircleOutlined
} from '@ant-design/icons';
import { motion, AnimatePresence } from 'motion/react';

// Types
import { User } from './types';

// Pages
import { LoginPage } from './pages/LoginPage';
import { Dashboard } from './pages/Dashboard';
import { CustomersList } from './pages/CustomersList';
import { PackagesList } from './pages/PackagesList';
import { TransactionsHistory } from './pages/TransactionsHistory';

const { Header, Content, Sider } = Antd.Layout;
const { Title, Text } = Antd.Typography;

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    Antd.message.info('Logged out successfully');
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard user={user} />;
      case 'customers':
        return <CustomersList />;
      case 'packages':
        return <PackagesList user={user} />;
      case 'transactions':
        return <TransactionsHistory user={user} />;
      default:
        return <Dashboard user={user} />;
    }
  };

  const menuItems = [
    { key: 'dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
    { key: 'packages', icon: <ShoppingOutlined />, label: 'Data Packages' },
    ...(user.role === 'admin' ? [{ key: 'customers', icon: <UserOutlined />, label: 'Customers' }] : []),
    { key: 'transactions', icon: <HistoryOutlined />, label: 'Transactions' },
  ];

  return (
    <Antd.ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1677ff',
          borderRadius: 12,
          fontFamily: '"Plus Jakarta Sans", sans-serif',
        },
        components: {
          Layout: {
            headerBg: '#ffffff',
            bodyBg: '#f8fafc',
            siderBg: '#ffffff',
          },
          Menu: {
            itemBorderRadius: 8,
            itemSelectedBg: '#e6f4ff',
          },
          Button: {
            borderRadius: 8,
            controlHeight: 40,
          },
          Card: {
            borderRadiusLG: 16,
          }
        },
      }}
    >
      <Antd.Layout style={{ minHeight: '100vh' }}>
        <Sider 
          collapsible 
          collapsed={collapsed} 
          onCollapse={(value) => setCollapsed(value)}
          theme="light"
          width={260}
          style={{ 
            boxShadow: '4px 0 24px rgba(0,0,0,0.02)', 
            zIndex: 10,
            borderRight: '1px solid rgba(0,0,0,0.04)'
          }}
        >
          <div style={{ 
            height: 64, 
            margin: '16px 16px 24px', 
            display: 'flex', 
            alignItems: 'center', 
            gap: 12,
            padding: '0 8px'
          }}>
            <div style={{ 
              width: 36, 
              height: 36, 
              background: 'linear-gradient(135deg, #1677ff 0%, #003eb3 100%)', 
              borderRadius: 10, 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 4px 12px rgba(22, 119, 255, 0.3)'
            }}>
              <MobileOutlined style={{ color: 'white', fontSize: 18 }} />
            </div>
            {!collapsed && (
              <Title level={4} style={{ margin: 0, fontSize: 18, fontWeight: 700, letterSpacing: '-0.5px' }}>
                DataConnect
              </Title>
            )}
          </div>
          <Antd.Menu 
            theme="light" 
            selectedKeys={[activeTab]} 
            mode="inline" 
            items={menuItems} 
            onClick={({ key }) => setActiveTab(key)}
            style={{ borderRight: 0, padding: '0 12px' }}
          />
        </Sider>
        <Antd.Layout>
          <Header style={{ 
            padding: '0 32px', 
            background: '#fff', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            boxShadow: '0 1px 2px rgba(0,0,0,0.03)',
            zIndex: 9,
            height: 72
          }}>
            <div />
            <Antd.Space size="large">
              <Antd.Tooltip title="System Status: Operational">
                <Antd.Badge status="processing" text={<Text type="secondary" style={{ fontSize: 12 }}>System Live</Text>} />
              </Antd.Tooltip>
              <Antd.Divider type="vertical" />
              <Antd.Dropdown menu={{ 
                items: [
                  { key: 'profile', label: 'My Profile', icon: <UserOutlined /> },
                  { key: 'settings', label: 'Settings', icon: <InfoCircleOutlined /> },
                  { type: 'divider' },
                  { key: 'logout', label: 'Logout', icon: <LogoutOutlined />, danger: true, onClick: handleLogout }
                ] 
              }}>
                <Antd.Space style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: 8, transition: 'background 0.2s' }} className="hover:bg-gray-50">
                  <Antd.Avatar 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`} 
                    style={{ backgroundColor: '#f0f0f0', border: '1px solid #e2e8f0' }} 
                  />
                  <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
                    <Text strong style={{ fontSize: 14 }}>{user.name}</Text>
                    <Text type="secondary" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{user.role}</Text>
                  </div>
                </Antd.Space>
              </Antd.Dropdown>
            </Antd.Space>
          </Header>
          <Content style={{ padding: '32px', overflow: 'auto' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              >
                <div style={{ 
                  minHeight: 'calc(100vh - 160px)',
                }}>
                  {renderContent()}
                </div>
              </motion.div>
            </AnimatePresence>
          </Content>
        </Antd.Layout>
      </Antd.Layout>
    </Antd.ConfigProvider>
  );
};

export default App;
