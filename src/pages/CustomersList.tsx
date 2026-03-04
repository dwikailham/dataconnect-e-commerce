import React, { useState, useEffect } from 'react';
import * as Antd from 'antd';
import { 
  UserAddOutlined, 
  EditOutlined, 
  DeleteOutlined 
} from '@ant-design/icons';
import { User } from '../types';

const { Title } = Antd.Typography;

export const CustomersList: React.FC = () => {
  const [customers, setCustomers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<User | null>(null);
  const [form] = Antd.Form.useForm();

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/customers');
      const data = await response.json();
      setCustomers(data);
    } catch (error) {
      Antd.message.error('Failed to fetch customers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleAdd = () => {
    setEditingCustomer(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (customer: User) => {
    setEditingCustomer(customer);
    form.setFieldsValue(customer);
    setIsModalVisible(true);
  };

  const handleDelete = async (id: number | string) => {
    try {
      await fetch(`/api/users/${id}`, { method: 'DELETE' });
      Antd.message.success('Customer deleted successfully');
      fetchCustomers();
    } catch (error) {
      Antd.message.error('Failed to delete customer');
    }
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      const url = editingCustomer ? `/api/users/${editingCustomer.id}` : '/api/users';
      const method = editingCustomer ? 'PUT' : 'POST';
      
      const payload = {
        ...values,
        role: 'customer',
        id: editingCustomer ? editingCustomer.id : Date.now().toString()
      };

      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      Antd.message.success(`Customer ${editingCustomer ? 'updated' : 'added'} successfully`);
      setIsModalVisible(false);
      fetchCustomers();
    } catch (error) {
      Antd.message.error('Failed to save customer');
    }
  };

  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Username', dataIndex: 'username', key: 'username' },
    { title: 'Role', dataIndex: 'role', key: 'role', render: (role: string) => <Antd.Tag color="blue">{role}</Antd.Tag> },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: User) => (
        <Antd.Space>
          <Antd.Button type="text" icon={<EditOutlined />} onClick={() => handleEdit(record)} />
          <Antd.Popconfirm title="Delete customer?" onConfirm={() => handleDelete(record.id)}>
            <Antd.Button type="text" danger icon={<DeleteOutlined />} />
          </Antd.Popconfirm>
        </Antd.Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={2}>Customers Management</Title>
        <Antd.Button type="primary" icon={<UserAddOutlined />} onClick={handleAdd}>
          Add Customer
        </Antd.Button>
      </div>

      <Antd.Table 
        columns={columns} 
        dataSource={customers} 
        rowKey="id" 
        loading={loading}
        pagination={{ pageSize: 8 }}
      />

      <Antd.Modal
        title={editingCustomer ? 'Edit Customer' : 'Add New Customer'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
      >
        <Antd.Form form={form} layout="vertical" style={{ marginTop: 24 }}>
          <Antd.Form.Item name="name" label="Full Name" rules={[{ required: true }]}>
            <Antd.Input />
          </Antd.Form.Item>
          <Antd.Form.Item name="username" label="Username" rules={[{ required: true }]}>
            <Antd.Input />
          </Antd.Form.Item>
          {!editingCustomer && (
            <Antd.Form.Item name="password" label="Password" rules={[{ required: true }]}>
              <Antd.Input.Password />
            </Antd.Form.Item>
          )}
        </Antd.Form>
      </Antd.Modal>
    </div>
  );
};
