import * as checkoutApi from '../api/checkout.api';

export const checkoutService = {
  createCheckout: async (data) => {
    try {
      const response = await checkoutApi.createCheckout(data);
      return response.data.data; // unwrap { success, data: {...} }
    } catch (error) {
      throw error.response?.data?.message || 'Failed to create checkout';
    }
  },

  getUserCheckouts: async () => {
    try {
      const response = await checkoutApi.getUserCheckouts();
      return response.data.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch checkouts';
    }
  },

  getCheckoutById: async (id) => {
    try {
      const response = await checkoutApi.getCheckoutById(id);
      return response.data.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch checkout details';
    }
  },

  updateCheckout: async (id, data) => {
    try {
      const response = await checkoutApi.updateCheckout(id, data);
      return response.data.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to update checkout';
    }
  }
};