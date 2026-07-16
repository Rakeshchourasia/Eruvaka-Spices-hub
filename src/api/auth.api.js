import api from './axios';

export const login = (data) => {
  return api.post('/user/auth/login', data);
};

export const register = (data) => {
  return api.post('/user/auth/register', data);
};