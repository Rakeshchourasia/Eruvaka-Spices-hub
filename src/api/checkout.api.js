import api from './axios';

export const createCheckout = (data) => {
  return api.post('/user/checkout', data);
};

export const getUserCheckouts = () => {
  return api.get('/user/checkout');
};

export const getCheckoutById = (id) => {
  return api.get(`/user/checkout/${id}`);
};

export const updateCheckout = (id, data) => {
  return api.put(`/user/checkout/${id}`, data);
};