import axios from 'axios';

const api = axios.create({
  baseURL: 'https://6b0e57eb9c7de9cee4061694.mockapi.io',
  headers: {
    'Content-Type': 'application/json',
  }
});

export default api;