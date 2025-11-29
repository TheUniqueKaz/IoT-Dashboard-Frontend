import axios from 'axios';

const API_URL = 'http://localhost:8080/api/dashboard';
const CONTROL_URL = 'http://localhost:8080/api/control/led'; 

export const fetchSensorData = async () => {
  try {
    const response = await axios.get(`${API_URL}/sensors`);
    return response.data;
  } catch (error) {
    console.error("Lỗi lấy Sensor:", error);
    return [];
  }
};

export const fetchMessages = async () => {
  try {
    const response = await axios.get(`${API_URL}/messages`);
    return response.data;
  } catch (error) {
    console.error("Lỗi lấy Message:", error);
    return [];
  }
};


// --- HÀM NÀY CẦN SỬA ---
export const sendControlCommand = async (deviceId, isTurnOn) => {

  try {
    await axios.post(CONTROL_URL, {
      deviceId: deviceId,
      status: isTurnOn  
    });
    
    console.log(`✅ Đã gửi lệnh ${isTurnOn ? "ON" : "OFF"} cho thiết bị ${deviceId}`);
  } catch (error) {
    console.error("❌ Lỗi gửi lệnh:", error);
    throw error; 
  }
};