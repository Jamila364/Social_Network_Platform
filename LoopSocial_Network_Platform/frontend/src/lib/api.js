import axios from 'axios';
export const API_URL=import.meta.env.VITE_API_URL||'http://localhost:5000/api';
export const SOCKET_URL=import.meta.env.VITE_SOCKET_URL||'http://localhost:5000';
const api=axios.create({baseURL:API_URL});
api.interceptors.request.use(config=>{const token=localStorage.getItem('loopsocial_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config;});
export const mediaUrl=path=>!path?'':/^https?:\/\//i.test(path)?path:`${SOCKET_URL}${path}`;
export default api;
