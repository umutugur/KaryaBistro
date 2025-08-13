import axios from 'axios';
import { ENV } from '../utils/env';
export const api = axios.create({
  baseURL: ENV.BASE_URL,
  timeout: 10000,
  headers: { 'Accept':'application/json' }
});
