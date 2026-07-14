import React from "react";
import { useParams } from "react-router-dom";

import ProductGallery from "./ProductGallery";
import ProductInfo from "./ProductInfo";

const ProductDetailCard = () => {
    const { id } = useParams();

    return (
        <div className="container py-5">
            {/* Added a wrapper div with a white background, soft shadow, 
              rounded corners, and padding to create a distinct "card" look.
            */}
            <div 
                className="bg-white rounded-4 shadow-sm p-4 p-lg-5" 
                style={{ border: "1px solid #f1f1f1" }}
            >
                {/* Added g-5 for better spacing between the left and right columns */}
                <div className="row g-5 align-items-start">
                    
                    {/* Left Column: Image Gallery */}
                    <div className="col-12 col-lg-5">
                        <ProductGallery />
                    </div>

                    {/* Right Column: Product Details */}
                    <div className="col-12 col-lg-7">
                        <ProductInfo productId={id} />
                    </div>
                    
                </div>
            </div>
        </div>
    );
};

export default ProductDetailCard;