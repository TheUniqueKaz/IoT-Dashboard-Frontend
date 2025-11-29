import React, { useState } from 'react';
import { Card, Switch, message, Spin } from 'antd';
import { BulbOutlined, BulbFilled, PoweroffOutlined } from '@ant-design/icons';
import { sendControlCommand } from '../api/IoTApi'; 

const ControlPanel = () => {
  const [isLedOn, setIsLedOn] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleToggle = async (checked) => {
    setLoading(true);
    
    await sendControlCommand('esp32', checked);
    
    setTimeout(() => {
      setIsLedOn(checked);
      setLoading(false);
      if(checked) message.success('Đã BẬT đèn phòng khách! 💡');
      else message.info('Đã TẮT đèn. 🌙');
    }, 500);
  };

  return (
    <Card 
      title={<span style={{color: '#D97706', fontSize: '1.2rem'}}>🎮 Trung tâm điều khiển</span>} 
      className="candy-card" 
      style={{ marginBottom: '24px' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ 
            background: isLedOn ? '#FEF3C7' : '#F3F4F6', 
            padding: '10px', 
            borderRadius: '50%',
            transition: 'all 0.3s'
          }}>
            {isLedOn ? 
              <BulbFilled style={{ fontSize: '32px', color: '#F59E0B' }} /> : 
              <BulbOutlined style={{ fontSize: '32px', color: '#9CA3AF' }} />
            }
          </div>
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#374151' }}>Đèn LED</div>
            <div style={{ fontSize: '0.8rem', color: '#9CA3AF' }}>Phòng khách</div>
          </div>
        </div>
        
        <Switch 
          checked={isLedOn} 
          onChange={handleToggle} 
          loading={loading}
          checkedChildren={<PoweroffOutlined />}
          unCheckedChildren={<PoweroffOutlined />}
          style={{ transform: 'scale(1.2)' }} 
        />
      </div>
    </Card>
  );
};

export default ControlPanel;