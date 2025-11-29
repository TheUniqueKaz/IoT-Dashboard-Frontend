import React from 'react';
import { Table, Tag, Card } from 'antd';

const columns = [
  {
    title: '⏰ Thời gian',
    dataIndex: 'createdAt',
    key: 'createdAt',
    render: (t) => <b style={{color: '#888'}}>{new Date(t).toLocaleTimeString()}</b>,
    width: 120,
  },
  {
    title: '🏷️ Loại',
    key: 'category',
    width: 100,
    render: (_, r) => {
      let cat = r.payload.category || 'UNK';
      let color = 'blue';
      if (cat === 'QR_CODE') color = '#10B981';
      if (cat === 'SYSTEM_LOG' && r.payload.level === 'ERROR') color = '#EF4444';
      return <Tag color={color} style={{borderRadius: '10px', fontWeight: 'bold'}}>{cat}</Tag>;
    },
  },
  {
    title: '📝 Nội dung',
    key: 'content',
    render: (_, r) => (
      <span style={{ 
        color: r.payload.level === 'ERROR' ? '#EF4444' : '#4B5563',
        fontWeight: '600'
      }}>
        {r.payload.content || r.payload.message}
      </span>
    ),
  },
];

const LogTable = ({ data }) => {
  return (
    <Card 
      title={<span style={{color: '#10B981', fontSize: '1.2rem'}}>📮 Hộp thư đến</span>} 
      style={{ borderRadius: '25px', border: 'none', boxShadow: '0 8px 20px rgba(0,0,0,0.08)', height: '100%' }}
      className="candy-card"
    >
      <Table 
        dataSource={data} 
        columns={columns} 
        rowKey="id"
        pagination={{ pageSize: 5, size: 'small' }}
        scroll={{ x: 400 }}
        size="middle"
      />
    </Card>
  );
};

export default LogTable;