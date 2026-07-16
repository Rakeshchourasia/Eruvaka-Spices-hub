import React from "react";
import { ChevronRight } from "lucide-react";

import DeliveryForm from "./DeliveryForm";
import PaymentSection from "./PaymentSection";
import OrderSummary from "./OrderSummary";

const CheckoutContainer = () => {
  return (
    <div className="container py-5">

      {/* Breadcrumb */}

      <div className="d-flex align-items-center mb-4">

        <span className="text-muted">
          Home
        </span>

        <ChevronRight
          size={18}
          className="mx-2 text-secondary"
        />

        <span className="text-muted">
          Cart
        </span>

        <ChevronRight
          size={18}
          className="mx-2 text-secondary"
        />

        <span
          className="fw-semibold"
          style={{ color: "#2D7A42" }}
        >
          Checkout
        </span>

      </div>

      {/* Page Heading */}

      <div className="mb-4">

        <h2
          className="fw-bold"
          style={{ color: "#2D7A42" }}
        >
          Checkout
        </h2>

        <p className="text-muted">
          Complete your shipping and payment details to place your order.
        </p>

      </div>

      {/* Layout */}

      <div className="row g-4">

        {/* Left Section */}

        <div className="col-lg-8">

          {/* Delivery Information */}

          <div
            className="bg-white rounded-4 shadow-sm p-4 mb-4"
          >
            <DeliveryForm />
          </div>

          {/* Payment */}

          <div
            className="bg-white rounded-4 shadow-sm p-4"
          >
            <PaymentSection />
          </div>

        </div>

        {/* Right Section */}

        <div className="col-lg-4">

          <OrderSummary />

        </div>

      </div>

    </div>
  );
};

export default CheckoutContainer;