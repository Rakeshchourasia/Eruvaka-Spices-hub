import React from "react";
import { Wallet, CreditCard, Landmark, Banknote } from "lucide-react";
import { useCheckout } from "../../hooks/useCheckout";

const PaymentSection = () => {
  const { paymentMethod, setPaymentMethod } = useCheckout();

  const methods = [
    { id: "cod", title: "Cash on Delivery", subtitle: "Pay when your order arrives", icon: <Banknote size={28} /> },
    { id: "card", title: "Credit / Debit Card", subtitle: "Visa, MasterCard, RuPay", icon: <CreditCard size={28} /> },
    { id: "upi", title: "UPI Payment", subtitle: "Google Pay, PhonePe, Paytm", icon: <Wallet size={28} /> },
    { id: "netbanking", title: "Net Banking", subtitle: "All Major Banks", icon: <Landmark size={28} /> },
  ];

  return (
    <div>
      <h4 className="fw-bold mb-4" style={{ color: "#2D7A42" }}>Payment Method</h4>
      <div className="row g-3">
        {methods.map((method) => (
          <div key={method.id} className="col-md-6">
            <div
              className={`border rounded-4 p-3 h-100 ${paymentMethod === method.id ? "border-success" : ""}`}
              style={{ cursor: "pointer", transition: ".3s", background: paymentMethod === method.id ? "#eef9f0" : "#fff" }}
              onClick={() => setPaymentMethod(method.id)}
            >
              <div className="d-flex">
                <input type="radio" className="form-check-input mt-1 me-3" checked={paymentMethod === method.id} readOnly />
                <div className="flex-grow-1">
                  <div className="d-flex align-items-center mb-2">
                    <div className="me-3" style={{ color: "#2D7A42" }}>{method.icon}</div>
                    <div>
                      <h6 className="fw-bold mb-0">{method.title}</h6>
                      <small className="text-muted">{method.subtitle}</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="alert alert-light border mt-4" style={{ borderRadius: "12px" }}>
        {paymentMethod === "cod" && <small>You will pay after receiving the order.</small>}
        {paymentMethod === "upi" && <small>After clicking Place Order, you'll be redirected to complete your UPI payment.</small>}
        {paymentMethod === "card" && <small>Secure card payment is protected with SSL encryption.</small>}
        {paymentMethod === "netbanking" && <small>Select your preferred bank after placing the order.</small>}
      </div>
    </div>
  );
};

export default PaymentSection;