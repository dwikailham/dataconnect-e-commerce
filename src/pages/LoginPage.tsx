import React, { useState } from 'react';
import * as Antd from 'antd';
import { UserOutlined, MobileOutlined } from '@ant-design/icons';
import { motion } from 'motion/react';
import { User } from '../types';

const { Title, Text } = Antd.Typography;

interface LoginPageProps {
  onLogin: (user: User) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [loading, setLoading] = React.useState(false);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await response.json();
      if (data.success) {
        onLogin(data.user);
        Antd.message.success(`Welcome back, ${data.user.name}!`);
      } else {
        Antd.message.error(data.message || 'Login failed');
      }
    } catch (error) {
      Antd.message.error('An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      padding: '0 20px'
    }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        style={{ width: '100%', maxWidth: 440 }}
      >
        <Antd.Card 
          style={{ 
            borderRadius: 24, 
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            border: 'none',
            overflow: 'hidden'
          }}
          styles={{ body: { padding: '48px 40px' } }}
        >
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <div style={{ 
              width: 56, 
              height: 56, 
              background: 'linear-gradient(135deg, #1677ff 0%, #003eb3 100%)', 
              borderRadius: 16, 
              display: 'inline-flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              marginBottom: 24,
              boxShadow: '0 8px 16px rgba(22, 119, 255, 0.25)'
            }}>
              <MobileOutlined style={{ color: 'white', fontSize: 28 }} />
            </div>
            <Title level={2} style={{ margin: '0 0 8px', fontWeight: 800, letterSpacing: '-1px' }}>Welcome Back</Title>
            <Text type="secondary" style={{ fontSize: 16 }}>Sign in to manage your data packages</Text>
          </div>
          
          <Antd.Form layout="vertical" onFinish={onFinish} size="large">
            <Antd.Form.Item 
              label={<Text strong style={{ fontSize: 13 }}>Username</Text>}
              name="username" 
              rules={[{ required: true, message: 'Please input your username!' }]}
            >
              <Antd.Input 
                prefix={<UserOutlined style={{ color: '#94a3b8' }} />} 
                placeholder="Enter your username" 
                style={{ borderRadius: 12, height: 48 }}
              />
            </Antd.Form.Item>
            <Antd.Form.Item 
              label={<Text strong style={{ fontSize: 13 }}>Password</Text>}
              name="password" 
              rules={[{ required: true, message: 'Please input your password!' }]}
            >
              <Antd.Input.Password 
                placeholder="Enter your password" 
                style={{ borderRadius: 12, height: 48 }}
              />
            </Antd.Form.Item>
            <Antd.Form.Item style={{ marginTop: 32 }}>
              <Antd.Button 
                type="primary" 
                htmlType="submit" 
                block 
                loading={loading}
                style={{ height: 52, borderRadius: 12, fontSize: 16, fontWeight: 600 }}
              >
                Sign In
              </Antd.Button>
            </Antd.Form.Item>
          </Antd.Form>
          
          <div style={{ 
            textAlign: 'center', 
            marginTop: 24, 
            padding: '16px', 
            background: '#f8fafc', 
            borderRadius: 12,
            border: '1px solid #f1f5f9'
          }}>
            <Text type="secondary" style={{ fontSize: 13 }}>
              Demo Access:<br />
              <Text code>admin / admin123</Text> or <Text code>customer1 / password</Text>
            </Text>
          </div>
        </Antd.Card>
      </motion.div>
    </div>
  );
};
