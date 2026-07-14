import React from "react";

const QuantitySelector = ({
  quantity,
  increase,
  decrease,
}) => {
  return (
    <div
      className="d-inline-flex align-items-center border rounded-3 overflow-hidden"
      style={{
        width: "130px",
        height: "42px",
        borderColor: "#d6d6d6",
      }}
    >
      {/* Minus */}

      <button
        className="btn border-0 rounded-0 h-100 d-flex align-items-center justify-content-center"
        onClick={decrease}
        style={{
          width: "40px",
          background: "#f8f9fa",
          fontSize: "20px",
          fontWeight: "600",
          color: "#2D7A42",
        }}
      >
        -
      </button>

      {/* Quantity */}

      <div
        className="d-flex align-items-center justify-content-center fw-bold"
        style={{
          width: "50px",
          fontSize: "16px",
          background: "#fff",
        }}
      >
        {quantity}
      </div>

      {/* Plus */}

      <button
        className="btn border-0 rounded-0 h-100 d-flex align-items-center justify-content-center"
        onClick={increase}
        style={{
          width: "40px",
          background: "#2D7A42",
          color: "#fff",
          fontSize: "20px",
          fontWeight: "600",
        }}
      >
        +
      </button>
    </div>
  );
};

export default QuantitySelector;