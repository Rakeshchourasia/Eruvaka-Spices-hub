import * as productApi from '../api/product.api';

export const productService = {
  getAllProducts: async () => {
    try {
      const response = await productApi.getAllProducts();
      return response.data.data; // unwrap { success, data: [...] }
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch products';
    }
  },

  getProductById: async (id) => {
    try {
      const response = await productApi.getProductById(id);
      return response.data.data; // unwrap { success, data: {...} }
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch product details';
    }
  },

  getProductsByCategory: async (category) => {
    try {
      const response = await productApi.getProductsByCategory(category);
      return response.data.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch products by category';
    }
  },

  filterProducts: async (params) => {
    try {
      const response = await productApi.filterProducts(params);
      return response.data.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to filter products';
    }
  }
};