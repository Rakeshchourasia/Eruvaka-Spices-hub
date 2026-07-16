import React, { useEffect, useState } from "react";
import { useCheckout } from "../../hooks/useCheckout";
import { toast } from "react-hot-toast";

const DeliveryForm = () => {
  const { addresses, fetchAddresses, selectedAddress, setSelectedAddress } = useCheckout();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    addressLine1: "",
    addressLine2: "",
    country: "India",
    state: "",
    city: "",
    pincode: "",
  });

  useEffect(() => {
    fetchAddresses();
  }, [fetchAddresses]);

  useEffect(() => {
    if (addresses.length > 0 && !selectedAddress) {
      setSelectedAddress(addresses[0]);
    }
  }, [addresses, selectedAddress, setSelectedAddress]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectExisting = (e) => {
    const addressId = e.target.value;
    const addr = addresses.find(a => a._id === addressId);
    if (addr) {
      setSelectedAddress(addr);
    }
  };

  const handleAddNew = () => {
    setSelectedAddress(null);
  };

  const handleSaveNew = (e) => {
    e.preventDefault();
    // Validate
    if (!formData.fullName || !formData.mobile || !formData.addressLine1 || !formData.city || !formData.state || !formData.pincode) {
      toast.error("Please fill all required fields");
      return;
    }
    // For now we just set the form data as selected address. 
    // Creating it permanently in backend could be done here or during order placement.
    setSelectedAddress({ ...formData, isNew: true });
    toast.success("Address selected");
  };

  return (
    <div>
      <h4 className="fw-bold mb-4" style={{ color: "#2D7A42" }}>Delivery Information</h4>
      
      {addresses.length > 0 && (
        <div className="mb-4">
          <label className="form-label fw-semibold">Select Existing Address</label>
          <select className="form-select shadow-none mb-2" onChange={handleSelectExisting} value={selectedAddress?._id || ""}>
            <option value="" disabled>Select an address</option>
            {addresses.map(addr => (
              <option key={addr._id} value={addr._id}>
                {addr.fullName}, {addr.addressLine1}, {addr.city} - {addr.pincode}
              </option>
            ))}
          </select>
          <button className="btn btn-sm btn-outline-secondary" onClick={handleAddNew}>
            Or enter a new address
          </button>
        </div>
      )}

      {(!selectedAddress || selectedAddress.isNew || addresses.length === 0) && (
        <form onSubmit={handleSaveNew} className="row g-3">
          <div className="col-md-6">
            <label className="form-label fw-semibold">Full Name *</label>
            <input type="text" name="fullName" className="form-control shadow-none" placeholder="Enter your name" value={formData.fullName} onChange={handleChange} required />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">Email Address</label>
            <input type="email" name="email" className="form-control shadow-none" placeholder="example@gmail.com" value={formData.email} onChange={handleChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">Mobile Number *</label>
            <input type="tel" name="mobile" className="form-control shadow-none" placeholder="9876543210" value={formData.mobile} onChange={handleChange} required />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">Country</label>
            <select className="form-select shadow-none" name="country" value={formData.country} onChange={handleChange}>
              <option>India</option>
            </select>
          </div>
          <div className="col-12">
            <label className="form-label fw-semibold">Address Line 1 *</label>
            <input type="text" name="addressLine1" className="form-control shadow-none" placeholder="House No., Street Name" value={formData.addressLine1} onChange={handleChange} required />
          </div>
          <div className="col-12">
            <label className="form-label fw-semibold">Address Line 2</label>
            <input type="text" name="addressLine2" className="form-control shadow-none" placeholder="Apartment, Landmark (Optional)" value={formData.addressLine2} onChange={handleChange} />
          </div>
          <div className="col-md-4">
            <label className="form-label fw-semibold">State</label>
            <input type="text" name="state" className="form-control shadow-none" placeholder="State" value={formData.state} onChange={handleChange} />
          </div>
          <div className="col-md-4">
            <label className="form-label fw-semibold">City *</label>
            <input type="text" name="city" className="form-control shadow-none" placeholder="City" value={formData.city} onChange={handleChange} required />
          </div>
          <div className="col-md-4">
            <label className="form-label fw-semibold">Pincode *</label>
            <input type="text" name="pincode" className="form-control shadow-none" placeholder="Pincode" value={formData.pincode} onChange={handleChange} required />
          </div>
          <div className="col-12 mt-3">
            <button type="submit" className="btn text-white fw-semibold px-4" style={{ backgroundColor: "#2b7a3b" }}>Use this address</button>
          </div>
        </form>
      )}

      {selectedAddress && !selectedAddress.isNew && addresses.length > 0 && (
        <div className="alert alert-success mt-3">
          <strong>Selected Address:</strong><br />
          {selectedAddress.fullName}<br />
          {selectedAddress.addressLine1}, {selectedAddress.city}, {selectedAddress.state} - {selectedAddress.pincode}
        </div>
      )}
    </div>
  );
};

export default DeliveryForm;