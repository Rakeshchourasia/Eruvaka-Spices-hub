import React, { useEffect, useState } from "react";
import { useCheckout } from "../../hooks/useCheckout";
import { toast } from "react-hot-toast";

const DeliveryForm = () => {
  const { addresses, fetchAddresses, selectedAddress, setSelectedAddress, addAddress } = useCheckout();
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    addressLine1: "",
    addressLine2: "",
    country: "India",
    state: "",
    city: "",
    pincode: "",
  });
  const [isAdding, setIsAdding] = useState(false);
  const [showNewForm, setShowNewForm] = useState(false);

  useEffect(() => {
    fetchAddresses();
  }, [fetchAddresses]);

  useEffect(() => {
    if (addresses.length > 0 && !selectedAddress && !showNewForm) {
      setSelectedAddress(addresses[0]);
    }
  }, [addresses, selectedAddress, setSelectedAddress, showNewForm]);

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
      setShowNewForm(false);
    }
  };

  const handleAddNew = () => {
    setSelectedAddress(null);
    setShowNewForm(true);
  };

  const handleSaveNew = async (e) => {
    e.preventDefault();
    // Validate
    if (!formData.fullName || !formData.mobile || !formData.addressLine1 || !formData.city || !formData.state || !formData.pincode) {
      toast.error("Please fill all required fields");
      return;
    }
    
    // Build payload with only non-empty fields to avoid Joi validation issues
    const payload = {
      fullName: formData.fullName.trim(),
      mobile: formData.mobile.trim(),
      addressLine1: formData.addressLine1.trim(),
      city: formData.city.trim(),
      state: formData.state.trim(),
      pincode: formData.pincode.trim(),
      country: formData.country || "India",
    };
    // Only include addressLine2 if user typed something
    if (formData.addressLine2 && formData.addressLine2.trim()) {
      payload.addressLine2 = formData.addressLine2.trim();
    }

    console.log("Address payload being sent:", payload);

    setIsAdding(true);
    try {
      const newAddr = await addAddress(payload);
      setSelectedAddress(newAddr);
      setShowNewForm(false);
      toast.success("Address added successfully");
      
      // Reset form
      setFormData({
        fullName: "", mobile: "", addressLine1: "", addressLine2: "", country: "India", state: "", city: "", pincode: ""
      });
    } catch (error) {
      const errorMessage = typeof error === 'string' ? error : (error.message || "Failed to add address");
      console.error("Address creation error:", error);
      toast.error(errorMessage);
    } finally {
      setIsAdding(false);
    }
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
          {!showNewForm && (
            <button className="btn btn-sm btn-outline-secondary" onClick={handleAddNew}>
              Or enter a new address
            </button>
          )}
        </div>
      )}

      {(showNewForm || addresses.length === 0) && (
        <form onSubmit={handleSaveNew} className="row g-3">
          <div className="col-md-6">
            <label className="form-label fw-semibold">Full Name *</label>
            <input type="text" name="fullName" className="form-control shadow-none" placeholder="Enter your name" value={formData.fullName} onChange={handleChange} required />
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
          <div className="col-md-6">
            <label className="form-label fw-semibold">State *</label>
            <input type="text" name="state" className="form-control shadow-none" placeholder="State" value={formData.state} onChange={handleChange} required />
          </div>
          <div className="col-12">
            <label className="form-label fw-semibold">Address Line 1 *</label>
            <input type="text" name="addressLine1" className="form-control shadow-none" placeholder="House No., Street Name" value={formData.addressLine1} onChange={handleChange} required />
          </div>
          <div className="col-12">
            <label className="form-label fw-semibold">Address Line 2</label>
            <input type="text" name="addressLine2" className="form-control shadow-none" placeholder="Apartment, Landmark (Optional)" value={formData.addressLine2} onChange={handleChange} />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">City *</label>
            <input type="text" name="city" className="form-control shadow-none" placeholder="City" value={formData.city} onChange={handleChange} required />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">Pincode *</label>
            <input type="text" name="pincode" className="form-control shadow-none" placeholder="Pincode" value={formData.pincode} onChange={handleChange} required />
          </div>
          <div className="col-12 mt-3 d-flex gap-2">
            <button type="submit" className="btn text-white fw-semibold px-4" style={{ backgroundColor: "#2b7a3b" }} disabled={isAdding}>
              {isAdding ? "Saving..." : "Save and Use this address"}
            </button>
            {addresses.length > 0 && (
              <button type="button" className="btn btn-light fw-semibold px-4 border" onClick={() => { setShowNewForm(false); setSelectedAddress(addresses[0]); }}>
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      {selectedAddress && !showNewForm && addresses.length > 0 && (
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