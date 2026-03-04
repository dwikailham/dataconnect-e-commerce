import React, { useState, useEffect } from 'react';
import * as Antd from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined 
} from '@ant-design/icons';
import { User, Package } from '../types';

const { Title, Text } = Antd.Typography;

interface PackagesListProps {
  user: User;
}

export const PackagesList: React.FC<PackagesListProps> = ({ user }) => {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingPackage, setEditingPackage] = useState<Package | null>(null);
  const [purchasing, setPurchasing] = useState<number | string | null>(null);
  const [form] = Antd.Form.useForm();

  const fetchPackages = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/packages');
      const data = await response.json();
      setPackages(data);
    } catch (error) {
      Antd.message.error('Failed to fetch packages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleAdd = () => {
    setEditingPackage(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (pkg: Package) => {
    setEditingPackage(pkg);
    form.setFieldsValue(pkg);
    setIsModalVisible(true);
  };

  const handleDelete = async (id: number | string) => {
    try {
      await fetch(`/api/packages/${id}`, { method: 'DELETE' });
      Antd.message.success('Package deleted');
      fetchPackages();
    } catch (error) {
      Antd.message.error('Failed to delete package');
    }
  };

  const handlePurchase = async (pkg: Package) => {
    setPurchasing(pkg.id);
    try {
      const transaction = {
        id: Date.now().toString(),
        userId: user.id,
        packageId: pkg.id,
        amount: pkg.price,
        timestamp: new Date().toISOString(),
        package_name: pkg.name,
        data_amount: pkg.data_amount,
        user_name: user.name
      };

      await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transaction),
      });

      Antd.message.success(`Successfully purchased ${pkg.name}!`);
    } catch (error) {
      Antd.message.error('Purchase failed');
    } finally {
      setPurchasing(null);
    }
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      const url = editingPackage ? `/api/packages/${editingPackage.id}` : '/api/packages';
      const method = editingPackage ? 'PUT' : 'POST';
      
      const payload = {
        ...values,
        id: editingPackage ? editingPackage.id : Date.now().toString()
      };

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      Antd.message.success(`Package ${editingPackage ? 'updated' : 'added'}`);
      setIsModalVisible(false);
      fetchPackages();
    } catch (error) {
      Antd.message.error('Failed to save package');
    }
  };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 }}>
        <div>
          <Title level={2} style={{ margin: 0, fontWeight: 700 }}>Data Packages</Title>
          <Text type="secondary" style={{ fontSize: 16 }}>Choose the best plan for your connectivity needs.</Text>
        </div>
        {user.role === 'admin' && (
          <Antd.Button type="primary" icon={<PlusOutlined />} onClick={handleAdd} size="large" style={{ height: 48, padding: '0 24px' }}>
            Create New Package
          </Antd.Button>
        )}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 100 }}><Antd.Spin size="large" /></div>
      ) : (
        <Antd.Row gutter={[32, 32]}>
          {packages.map(pkg => (
            <Antd.Col xs={24} sm={12} lg={8} key={pkg.id}>
              <Antd.Card 
                hoverable 
                style={{ 
                  borderRadius: 20, 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  overflow: 'hidden',
                  border: '1px solid rgba(0,0,0,0.06)'
                }}
                styles={{ body: { padding: 0, flex: 1, display: 'flex', flexDirection: 'column' } }}
              >
                <div style={{ 
                  padding: '32px 24px', 
                  background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                  borderBottom: '1px solid rgba(0,0,0,0.04)',
                  textAlign: 'center'
                }}>
                  <Antd.Tag color="blue" style={{ borderRadius: 20, padding: '2px 12px', fontWeight: 600, marginBottom: 16, border: 'none' }}>
                    {pkg.validity.toUpperCase()}
                  </Antd.Tag>
                  <Title level={3} style={{ margin: '0 0 8px', fontWeight: 700 }}>{pkg.name}</Title>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 4 }}>
                    <Title level={1} style={{ color: '#1677ff', margin: 0, fontSize: 42, fontWeight: 800 }}>{pkg.data_amount.split(' ')[0]}</Title>
                    <Text strong style={{ fontSize: 18, color: '#1677ff' }}>{pkg.data_amount.split(' ')[1]}</Text>
                  </div>
                </div>
                
                <div style={{ padding: 24, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ marginBottom: 24, flex: 1 }}>
                    <Text type="secondary" style={{ fontSize: 14, lineHeight: 1.6, display: 'block', textAlign: 'center' }}>
                      {pkg.description || 'Enjoy high-speed internet access with our premium data package.'}
                    </Text>
                  </div>
                  
                  <div style={{ textAlign: 'center', marginBottom: 24 }}>
                    <Text type="secondary" style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '1px' }}>Price</Text>
                    <div style={{ fontSize: 24, fontWeight: 700, color: '#1e293b' }}>
                      Rp {pkg.price.toLocaleString()}
                    </div>
                  </div>

                  {user.role === 'admin' ? (
                    <Antd.Space style={{ width: '100%', justifyContent: 'center' }}>
                      <Antd.Button icon={<EditOutlined />} onClick={() => handleEdit(pkg)}>Edit</Antd.Button>
                      <Antd.Popconfirm title="Delete package?" onConfirm={() => handleDelete(pkg.id)}>
                        <Antd.Button danger icon={<DeleteOutlined />}>Delete</Antd.Button>
                      </Antd.Popconfirm>
                    </Antd.Space>
                  ) : (
                    <Antd.Button 
                      type="primary" 
                      block 
                      size="large"
                      style={{ height: 48, fontWeight: 600, borderRadius: 12 }} 
                      onClick={() => handlePurchase(pkg)}
                      loading={purchasing === pkg.id}
                    >
                      Purchase Plan
                    </Antd.Button>
                  )}
                </div>
              </Antd.Card>
            </Antd.Col>
          ))}
        </Antd.Row>
      )}

      <Antd.Modal
        title={editingPackage ? 'Edit Package' : 'Add New Package'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
      >
        <Antd.Form form={form} layout="vertical" style={{ marginTop: 24 }}>
          <Antd.Form.Item name="name" label="Package Name" rules={[{ required: true }]}>
            <Antd.Input />
          </Antd.Form.Item>
          <Antd.Form.Item name="data_amount" label="Data Amount (e.g. 10 GB)" rules={[{ required: true }]}>
            <Antd.Input />
          </Antd.Form.Item>
          <Antd.Form.Item name="price" label="Price (IDR)" rules={[{ required: true }]}>
            <Antd.Input type="number" />
          </Antd.Form.Item>
          <Antd.Form.Item name="validity" label="Validity (e.g. 30 Days)" rules={[{ required: true }]}>
            <Antd.Input />
          </Antd.Form.Item>
          <Antd.Form.Item name="description" label="Description">
            <Antd.Input.TextArea />
          </Antd.Form.Item>
        </Antd.Form>
      </Antd.Modal>
    </div>
  );
};
