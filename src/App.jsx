import React, { useState, useEffect } from 'react';
import { Row, Col } from 'antd';

import { fetchSensorData, fetchMessages } from './api/IoTApi';

import StatCard from './components/StatCard';
import IoTChart from './components/IoTChart';
import LogTable from './components/LogTable';
import ControlPanel from './components/ControlPanel';

import './App.css';

const App = () => {
  const [messages, setMessages] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [latestTemp, setLatestTemp] = useState(0);
  const [latestHumi, setLatestHumi] = useState(0);

  const loadData = async () => {
    try {
      const sensors = await fetchSensorData();
      
      const temps = sensors.filter(d => d.payload.name === 'temperature');
      const humis = sensors.filter(d => d.payload.name === 'humidity');

      if (temps.length > 0) setLatestTemp(temps[0].payload.value);
      if (humis.length > 0) setLatestHumi(humis[0].payload.value);

      const history = temps.slice(0, 15).reverse().map(item => ({
        time: new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        value: item.payload.value
      }));
      setChartData(history);

      const msgs = await fetchMessages();
      setMessages(msgs);

    } catch (error) {
      console.error("Lỗi tải dữ liệu:", error);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 2000); 
    return () => clearInterval(interval); 
  }, []);

  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        
        <div className="header-card">
          <h1 className="header-title">🚀 TRẠM VŨ TRỤ IOT</h1>
          <p className="header-subtitle">Hệ thống giám sát & điều khiển thông minh</p>
        </div>

        <Row gutter={[24, 24]} style={{ marginBottom: '30px' }}>
          <Col xs={24} sm={12} md={8}>
            <StatCard 
              title="NHIỆT ĐỘ" 
              value={`${latestTemp}°C`} 
              icon="🔥" 
              type="temp" 
            />
          </Col>
          <Col xs={24} sm={12} md={8}>
            <StatCard 
              title="ĐỘ ẨM" 
              value={`${latestHumi}%`} 
              icon="💧" 
              type="humi" 
            />
          </Col>
          <Col xs={24} sm={24} md={8}>
            <StatCard 
              title="TIN NHẮN" 
              value={messages.length} 
              icon="📡" 
              type="msg" 
            />
          </Col>
        </Row>

        <Row gutter={[24, 24]}>
          
          <Col xs={24} lg={14}>
            <IoTChart data={chartData} />
          </Col>

          <Col xs={24} lg={10}>
            
            <ControlPanel />

            <div style={{ marginTop: '24px' }}> 
               <LogTable data={messages} />
            </div>

          </Col>
        </Row>

        <div className="footer-text">
        </div>

      </div>
    </div>
  );
};

export default App;