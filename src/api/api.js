import axios from 'axios';

const API = axios.create({
  baseURL: 'https://user-auth-app-e05l.onrender.com/api/v1',
  withCredentials: true,
});

export default API;