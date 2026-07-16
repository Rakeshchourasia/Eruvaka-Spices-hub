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
    fetchAddresses,
    placeOrder
  }), [selectedAddress, paymentMethod, loading, error, addresses, fetchAddresses, placeOrder]);

  return (
    <CheckoutContext.Provider value={value}>
      {children}
    </CheckoutContext.Provider>
  );
};