import React, { useState, useEffect } from 'react';
import * as Antd from 'antd';
import { 
  DeleteOutlined 
} from '@ant-design/icons';
import { User, Transaction } from '../types';

const { Title } = Antd.Typography;

interface TransactionsHistoryProps {
  user: User;
}

export const TransactionsHistory: React.FC<TransactionsHistoryProps> = ({ user }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/transactions');
      const data = await response.json();
      const filteredData = user.role === 'admin' ? data : data.filter((t: any) => t.userId === user.id);
      setTransactions(filteredData.sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
    } catch (error) {
      Antd.message.error('Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [user]);

  const handleDelete = async (id: number | string) => {
    try {
      await fetch(`/api/transactions/${id}`, { method: 'DELETE' });
      Antd.message.success('Transaction record deleted');
      fetchTransactions();
    } catch (error) {
      Antd.message.error('Failed to delete transaction');
    }
  };

  const columns = [
    { title: 'Date', dataIndex: 'timestamp', key: 'timestamp', render: (t: string) => new Date(t).toLocaleString() },
    ...(user.role === 'admin' ? [{ title: 'Customer', dataIndex: 'user_name', key: 'user_name' }] : []),
    { title: 'Package', dataIndex: 'package_name', key: 'package_name' },
    { title: 'Data', dataIndex: 'data_amount', key: 'data_amount' },
    { title: 'Amount', dataIndex: 'amount', key: 'amount', render: (val: number) => `Rp ${val.toLocaleString()}` },
    ...(user.role === 'admin' ? [{
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: Transaction) => (
        <Antd.Popconfirm title="Delete record?" onConfirm={() => handleDelete(record.id)}>
          <Antd.Button type="text" danger icon={<DeleteOutlined />} />
        </Antd.Popconfirm>
      ),
    }] : []),
  ];

  return (
    <div>
      <Title level={2} style={{ marginBottom: 24 }}>Transaction History</Title>
      <Antd.Table 
        columns={columns} 
        dataSource={transactions} 
        rowKey="id" 
        loading={loading}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
};
