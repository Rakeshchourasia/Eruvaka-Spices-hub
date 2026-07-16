import React, { createContext, useState, useCallback, useMemo } from 'react';
import { productService } from '../services/product.service';

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await productService.getAllProducts();
      setProducts(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const getProductById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const data = await productService.getProductById(id);
      return data;
    } catch (err) {
      setError(err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);
  
  const fetchProductsByCategory = useCallback(async (category) => {
    setLoading(true);
    setError(null);
    try {
      const data = await productService.getProductsByCategory(category);
      setProducts(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const value = useMemo(() => ({
    products,
    loading,
    error,
    fetchProducts,
    getProductById,
    fetchProductsByCategory
  }), [products, loading, error, fetchProducts, getProductById, fetchProductsByCategory]);

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};