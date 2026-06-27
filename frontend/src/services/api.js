import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
});

export const connectDatabase = async (db_type, connection_string, read_only = True) => {
  const response = await api.post('/database/connect', { db_type, connection_string, read_only });
  return response.data;
};

export const disconnectDatabase = async (session_id) => {
  const response = await api.post(`/database/disconnect/${session_id}`);
  return response.data;
};

export const getSchema = async (session_id) => {
  const response = await api.get(`/database/schema/${session_id}`);
  return response.data;
};

export default api;
