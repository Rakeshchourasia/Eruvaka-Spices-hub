import React, { useState } from "react";
import { Star, ShoppingCart, Minus, Plus } from "lucide-react";
import { useCart } from "../../hooks/useCart";
import { toast } from "react-hot-toast";

const ProductInfo = ({ product }) => {
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);

    // Use newPrice from backend, fallback to oldPrice
    const displayPrice = product.newPrice ?? product.oldPrice ?? 0;
    const originalPrice = product.oldPrice ?? null;
    const discount = originalPrice && originalPrice > displayPrice
      ? Math.round(((originalPrice - displayPrice) / originalPrice) * 100)
      : 0;

    const handleDecrease = () => {
        if (quantity > 1) setQuantity(quantity - 1);
    };

    const handleIncrease = () => {
        setQuantity(quantity + 1);
    };

    const handleAddToCart = () => {
        addToCart(product, quantity);
        toast.success(`${product.name} added to cart`);
    };

    return (
        <div className="d-flex flex-column pe-lg-4">
            {discount > 0 && (
                <div className="mb-2">
                    <span 
                        className="badge text-white px-3 py-1 rounded-1" 
                        style={{ backgroundColor: "#ffb703", fontSize: "0.75rem", fontWeight: "600" }}
                    >
                        {discount}% Off
                    </span>
                </div>
            )}

            <h2 
                className="fw-bold text-uppercase mb-2 mt-1" 
                style={{ color: "#253D4E", fontSize: "2rem", lineHeight: "1.1" }}
            >
                {product.name}
            </h2>

            <div className="d-flex align-items-center gap-2 mb-4">
                <div className="d-flex align-items-center">
                    <Star size={16} fill="#ffb703" color="#ffb703" />
                </div>
                <span className="text-muted" style={{ fontSize: "0.9rem" }}>
                    <span className="text-dark fw-semibold">{product.rating || "4.5"}</span>
                </span>
            </div>

            <div className="d-flex align-items-baseline gap-2 mb-3">
                <span className="fw-bold" style={{ color: "#c1121f", fontSize: "1.2rem" }}>Rs.</span>
                <span className="fw-bolder" style={{ color: "#c1121f", fontSize: "3rem", lineHeight: "1" }}>
                    {displayPrice.toFixed(2)}
                </span>
                {originalPrice && originalPrice > displayPrice && (
                    <div className="d-flex flex-column ms-2">
                        <span className="text-muted text-decoration-line-through fw-semibold" style={{ fontSize: "1.2rem", lineHeight: "1" }}>
                            {originalPrice.toFixed(2)}
                        </span>
                    </div>
                )}
            </div>

            <p className="text-muted mb-4 mt-2" style={{ fontSize: "0.95rem", lineHeight: "1.6" }}>
                {product.description || "No description available for this product."}
            </p>

            {product.grams && (
                <div className="d-flex align-items-center gap-3 mb-4">
                    <span className="text-muted fw-semibold" style={{ fontSize: "0.9rem" }}>Weight:</span>
                    <span className="badge bg-light text-dark border" style={{ fontSize: "0.85rem" }}>
                        {product.grams}g
                    </span>
                </div>
            )}

            <div className="d-flex align-items-center gap-3 mb-4 pb-2">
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

                <button 
                    onClick={handleAddToCart}
                    className="btn text-white fw-semibold d-flex align-items-center justify-content-center gap-2 px-4 shadow-sm" 
                    style={{ backgroundColor: "#2b7a3b", height: "48px", borderRadius: "6px", border: "none" }}
                    disabled={product.quantity === 0}
                >
                    <ShoppingCart size={18} />
                    {product.quantity === 0 ? "Out of Stock" : "Add to cart"}
                </button>
            </div>

            <div className="row g-2 text-muted mt-2" style={{ fontSize: "0.85rem", fontWeight: "500" }}>
                <div className="col-6 d-flex gap-1">
                    <span>Category:</span> <span style={{ color: "#2b7a3b" }}>{product.category || "General"}</span>
                </div>
                {product.quantity !== undefined && (
                    <div className="col-6 d-flex gap-1">
                        <span>Stock:</span> 
                        <span style={{ color: product.quantity > 0 ? "#2b7a3b" : "#dc3545" }}>
                            {product.quantity > 0 ? `${product.quantity} Items In Stock` : "Out of Stock"}
                        </span>
                    </div>
                )}
                {product.state && (
                    <div className="col-6 d-flex gap-1">
                        <span>Origin:</span> <span style={{ color: "#2b7a3b" }}>{product.state}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductInfo;