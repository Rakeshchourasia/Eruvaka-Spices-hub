import React, { useState } from "react";
import { Star, ShoppingCart, Minus, Plus } from "lucide-react";

const ProductInfo = ({ productId }) => {
    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState("60g");

    const sizes = ["50g", "60g", "80g", "100g", "150g"];

    const handleDecrease = () => {
        if (quantity > 1) setQuantity(quantity - 1);
    };

    const handleIncrease = () => {
        setQuantity(quantity + 1);
    };

    return (
        <div className="d-flex flex-column pe-lg-4">
            {/* Badge */}
            <div className="mb-2">
                <span 
                    className="badge text-white px-3 py-1 rounded-1" 
                    style={{ backgroundColor: "#ffb703", fontSize: "0.75rem", fontWeight: "600" }}
                >
                    Sale Off
                </span>
            </div>

            {/* Title */}
            <h2 
                className="fw-bold text-uppercase mb-2 mt-1" 
                style={{ color: "#253D4E", fontSize: "2rem", lineHeight: "1.1" }}
            >
                Seeds of Change Organic<br />Quinoa, Brown
            </h2>

            {/* Rating */}
            <div className="d-flex align-items-center gap-2 mb-4">
                <div className="d-flex align-items-center">
                    <Star size={16} fill="#ffb703" color="#ffb703" />
                </div>
                <span className="text-muted" style={{ fontSize: "0.9rem" }}>
                    <span className="text-dark fw-semibold">4.5</span> (32 reviews)
                </span>
            </div>

            {/* Price Section */}
            <div className="d-flex align-items-baseline gap-2 mb-3">
                <span className="fw-bold" style={{ color: "#c1121f", fontSize: "1.2rem" }}>Rs.</span>
                <span className="fw-bolder" style={{ color: "#c1121f", fontSize: "3rem", lineHeight: "1" }}>249.00</span>
                <div className="d-flex flex-column ms-2">
                    <span className="fw-bold mb-1" style={{ color: "#ffb703", fontSize: "0.75rem", lineHeight: "1" }}>28% Off</span>
                    <span className="text-muted text-decoration-line-through fw-semibold" style={{ fontSize: "1.2rem", lineHeight: "1" }}>349.00</span>
                </div>
            </div>

            {/* Description */}
            <p className="text-muted mb-4 mt-2" style={{ fontSize: "0.95rem", lineHeight: "1.6" }}>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquam rem officia, corrupti reiciendis minima nisi modi, quasi, odio minus dolore impedit fuga eum eligendi.
            </p>

            {/* Size/Weight Selector */}
            <div className="d-flex align-items-center gap-3 mb-4">
                <span className="text-muted fw-semibold" style={{ fontSize: "0.9rem" }}>Size / Weight:</span>
                <div className="d-flex gap-2">
                    {sizes.map((size) => (
                        <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`btn btn-sm ${selectedSize === size ? 'text-white shadow-sm' : 'text-muted bg-white'}`}
                            style={{
                                backgroundColor: selectedSize === size ? '#2b7a3b' : 'transparent',
                                border: `1px solid ${selectedSize === size ? '#2b7a3b' : '#dee2e6'}`,
                                borderRadius: '4px',
                                padding: '4px 12px',
                                fontSize: '0.85rem',
                                fontWeight: '500'
                            }}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            {/* Add to Cart Section */}
            <div className="d-flex align-items-center gap-3 mb-4 pb-2">
                
                {/* Quantity Input */}
                <div 
                    className="d-flex align-items-center bg-white rounded" 
                    style={{ border: "2px solid #a3c9a8", width: "110px", height: "48px" }}
                >
                    <button 
                        onClick={handleDecrease} 
                        className="btn border-0 text-success fw-bold flex-grow-1 d-flex align-items-center justify-content-center h-100 p-0" 
                        style={{ boxShadow: 'none' }}
                    >
                        <Minus size={16} color="#2b7a3b" />
                    </button>
                    <span className="fw-bold d-flex align-items-center justify-content-center" style={{ width: "30px", color: '#2b7a3b' }}>
                        {quantity}
                    </span>
                    <button 
                        onClick={handleIncrease} 
                        className="btn border-0 text-success fw-bold flex-grow-1 d-flex align-items-center justify-content-center h-100 p-0" 
                        style={{ boxShadow: 'none' }}
                    >
                        <Plus size={16} color="#2b7a3b" />
                    </button>
                </div>

                {/* Add to Cart Button */}
                <button 
                    className="btn text-white fw-semibold d-flex align-items-center justify-content-center gap-2 px-4 shadow-sm" 
                    style={{ backgroundColor: "#2b7a3b", height: "48px", borderRadius: "6px", border: "none" }}
                >
                    <ShoppingCart size={18} />
                    Add to cart
                </button>
            </div>

            {/* Metadata Grid */}
            <div className="row g-2 text-muted mt-2" style={{ fontSize: "0.85rem", fontWeight: "500" }}>
                <div className="col-6 d-flex gap-1">
                    <span>Type:</span> <span style={{ color: "#2b7a3b" }}>Organic</span>
                </div>
                <div className="col-6 d-flex gap-1">
                    <span>SKU:</span> <span style={{ color: "#2b7a3b" }}>FWM15VKT</span>
                </div>
                <div className="col-6 d-flex gap-1">
                    <span>MFG:</span> <span style={{ color: "#2b7a3b" }}>Jun 4.2022</span>
                </div>
                <div className="col-6 d-flex gap-1">
                    <span>Tags:</span> <span style={{ color: "#2b7a3b" }}>Snack, Organic, Brown</span>
                </div>
                <div className="col-6 d-flex gap-1">
                    <span>LIFE:</span> <span style={{ color: "#2b7a3b" }}>70 days</span>
                </div>
                <div className="col-6 d-flex gap-1">
                    <span>Stock:</span> <span style={{ color: "#2b7a3b" }}>8 Items In Stock</span>
                </div>
            </div>
        </div>
    );
};

export default ProductInfo;