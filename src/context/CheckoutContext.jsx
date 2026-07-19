import React, { createContext, useState, useMemo, useCallback } from 'react';
import { checkoutService } from '../services/checkout.service';
import { addressService } from '../services/address.service';

export const CheckoutContext = createContext();

export const CheckoutProvider = ({ children }) => {
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const fetchAddresses = useCallback(async () => {
    setLoading(true);
    try {
      const data = await addressService.getAddresses();
      setAddresses(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const addAddress = useCallback(async (addressData) => {
    setLoading(true);
    try {
      const newAddress = await addressService.createAddress(addressData);
      setAddresses(prev => [...prev, newAddress]);
      return newAddress;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchOrders = useCallback(async () => {
    setLoadingOrders(true);
    try {
      const data = await checkoutService.getUserCheckouts();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  const placeOrder = useCallback(async (orderData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await checkoutService.createCheckout(orderData);
      return response;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const value = useMemo(() => ({
    selectedAddress,
    setSelectedAddress,
    paymentMethod,
    setPaymentMethod,
    loading,
    error,
    addresses,
    orders,
    loadingOrders,
    fetchAddresses,
    addAddress,
    fetchOrders,
    placeOrder
  }), [selectedAddress, paymentMethod, loading, error, addresses, orders, loadingOrders, fetchAddresses, addAddress, fetchOrders, placeOrder]);

  return (
    <CheckoutContext.Provider value={value}>
      {children}
    </CheckoutContext.Provider>
  );
};