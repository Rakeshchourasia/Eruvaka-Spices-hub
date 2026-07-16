import React, { useState, useEffect } from "react";
import { getImageUrl } from '../../utils/getImageUrl';

const ProductGallery = ({ images }) => {
    const defaultImage = "https://via.placeholder.com/500";
    const imageList = images && images.length > 0 
      ? images.map(img => getImageUrl(img)) 
      : [defaultImage];

    const [mainImage, setMainImage] = useState(imageList[0]);

    useEffect(() => {
        setMainImage(imageList[0]);
    }, [images]);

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
                    onError={(e) => {
                        e.target.onerror = null; 
                        e.target.src = defaultImage;
                    }}
                />
            </div>

            {/* Thumbnails */}
            {imageList.length > 1 && (
                <div className="d-flex gap-2 flex-wrap">
                    {imageList.map((img, idx) => (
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
                                onError={(e) => {
                                    e.target.onerror = null; 
                                    e.target.src = defaultImage;
                                }}
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductGallery;