import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

export const requestPrediction = async (data) => {
  const response = await api.post('/predict', data);
  return response.data;
};

export const fetchHistory = async () => {
  const response = await api.get('/predictions');
  return response.data;
};

export const exportHistoryCSV = () => {
  window.open(`${api.defaults.baseURL}/export`, '_blank');
};

export default api;
