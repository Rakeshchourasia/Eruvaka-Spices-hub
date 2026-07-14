import React, { useState } from "react";

const ProductGallery = () => {
    // Demo images based on the reference thumbnail layout
    const images = [
        "https://picsum.photos/500?random=1",
        "https://picsum.photos/500?random=2",
        "https://picsum.photos/500?random=3",
        "https://picsum.photos/500?random=4"
    ];
    const [mainImage, setMainImage] = useState(images[0]);

    return (
        <div className="d-flex flex-column gap-3">
            {/* Main Image Container */}
            <div
                className="border rounded-3 d-flex justify-content-center align-items-center p-4 bg-white"
                style={{ height: 450 }}
            >
                <img
                    src={mainImage}
                    className="img-fluid"
                    alt="Main Product"
                    style={{ maxHeight: "100%", objectFit: "contain" }}
                />
            </div>

            {/* Thumbnails */}
            <div className="d-flex gap-2">
                {images.map((img, idx) => (
                    <div
                        key={idx}
                        onClick={() => setMainImage(img)}
                        className={`rounded-3 d-flex justify-content-center align-items-center p-1 bg-white`}
                        style={{ 
                            width: "80px", 
                            height: "80px", 
                            cursor: "pointer", 
                            border: `2px solid ${mainImage === img ? '#2b7a3b' : '#f1f1f1'}` 
                        }}
                    >
                        <img
                            src={img}
                            className="img-fluid rounded"
                            alt={`Thumbnail ${idx + 1}`}
                            style={{ maxHeight: "100%", objectFit: "contain" }}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductGallery;