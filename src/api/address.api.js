import api from './axios';

export const getAddresses = () => {
  return api.get('/user/address');
};

export const getAddressById = (id) => {
  return api.get(`/user/address/${id}`);
};

export const createAddress = (data) => {
  return api.post('/user/address', data);
};

export const updateAddress = (id, data) => {
  return api.put(`/user/address/${id}`, data);
};

export const deleteAddress = (id) => {
  return api.delete(`/user/address/${id}`);
};