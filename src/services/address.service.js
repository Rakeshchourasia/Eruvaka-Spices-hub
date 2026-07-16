import * as addressApi from '../api/address.api';

export const addressService = {
  getAddresses: async () => {
    try {
      const response = await addressApi.getAddresses();
      return response.data.data; // unwrap { success, data: [...] }
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch addresses';
    }
  },

  getAddressById: async (id) => {
    try {
      const response = await addressApi.getAddressById(id);
      return response.data.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch address details';
    }
  },

  createAddress: async (data) => {
    try {
      const response = await addressApi.createAddress(data);
      return response.data.data; // unwrap to get the address object directly
    } catch (error) {
      throw error.response?.data?.message || 'Failed to create address';
    }
  },

  updateAddress: async (id, data) => {
    try {
      const response = await addressApi.updateAddress(id, data);
      return response.data.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to update address';
    }
  },

  deleteAddress: async (id) => {
    try {
      const response = await addressApi.deleteAddress(id);
      return response.data.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to delete address';
    }
  }
};