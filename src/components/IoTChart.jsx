import React from 'react';
import { Card } from 'antd';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const IoTChart = ({ data }) => {
  return (
    <Card 
      title={<span style={{color: '#EC4899', fontSize: '1.2rem'}}>📈 Biểu đồ biến thiên</span>} 
      style={{ borderRadius: '25px', border: 'none', boxShadow: '0 8px 20px rgba(0,0,0,0.08)' }}
      className='candy-card'
    >
      <div style={{ height: 350, width: '100%' }}>
        <ResponsiveContainer>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F472B6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#F472B6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
            <XAxis dataKey="time" tick={{fill: '#888', fontSize: 12}} axisLine={false} tickLine={false} />
            <YAxis tick={{fill: '#888', fontSize: 12}} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{borderRadius: '15px', border: 'none', boxShadow: '0 5px 15px rgba(0,0,0,0.1)'}} />
            <Area type="monotone" dataKey="value" stroke="#EC4899" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default IoTChart;