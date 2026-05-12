import axios from 'axios';

const client = axios.create({
  baseURL: '/api', // Relative path relies on Proxy (Dev) or Nginx (Prod)
  headers: {
    'Content-Type': 'application/json',
  },
});

export const sendMessage = async (message) => {
  const response = await client.post('/chat', { message });
  return response.data;
};

export const getHistory = async () => {
  const response = await client.get('/history');
  return response.data;
};

export const clearHistory = async () => {
    const response = await client.post('/clear');
    return response.data;
}
